import {ChangeDetectionStrategy, Component, computed, effect, signal} from '@angular/core';
import {FormControl} from '@angular/forms';
import {form} from '@angular/forms/signals';
import {MatCardModule} from '@angular/material/card';
import {MatChipsModule} from '@angular/material/chips';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatIconModule} from '@angular/material/icon';
import {MatSelectModule} from '@angular/material/select';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import {MatTabsModule} from '@angular/material/tabs';
import {MOBILE_PHONE_CASES, type MobilePhoneCase} from '@formpulse/cases';
import {FpLocale, fpMobilePhone, type FpMobilePhoneOptions, type FpMobilePhoneRule, FpPhonePrefix, FpPhoneRequirement, FpPhoneSeparator} from 'ngx-formpulse';
import {fpMobilePhoneAll, fpMobilePhoneUa} from 'ngx-formpulse/mobile-phones';
import {fpMobilePhone as fpSignalMobilePhone} from 'ngx-formpulse/signals';
import {isNumber, isString} from '../../utilities/core.utility';
import {CasesTable, type ValidatorCaseRow} from '../../validator-page/cases-table';
import {CodeExample} from '../../validator-page/code-example';
import {LocaleSwitcher} from '../../validator-page/locale-switcher';
import {ReactiveLiveField} from '../../validator-page/reactive-live-field';
import {SignalLiveField} from '../../validator-page/signal-live-field';
import {SourceNote} from '../../validator-page/source-note';
import {MobilePhoneApi} from './mobile-phone-api';
import {MOBILE_PHONE_ERROR_EXAMPLE, MOBILE_PHONE_IMPORT_REACTIVE, MOBILE_PHONE_IMPORT_SIGNALS} from './mobile-phone-documentation';

interface CountryOption {
  readonly rule: FpMobilePhoneRule;
  readonly name: string;
}

interface ChoiceOption<TValue> {
  readonly value: TValue;
  readonly label: string;
  readonly member: string;
}

const REGION_NAMES = new Intl.DisplayNames(['en'], {type: 'region'});

const REQUIREMENT_OPTIONS: readonly ChoiceOption<FpPhoneRequirement>[] = [
  {value: FpPhoneRequirement.Required, label: 'Required', member: 'FpPhoneRequirement.Required'},
  {value: FpPhoneRequirement.Optional, label: 'Optional', member: 'FpPhoneRequirement.Optional'},
  {value: FpPhoneRequirement.Forbidden, label: 'Forbidden', member: 'FpPhoneRequirement.Forbidden'}
];

const PREFIX_OPTIONS: readonly ChoiceOption<FpPhonePrefix>[] = [
  {value: FpPhonePrefix.Plus, label: '+ (+380…)', member: 'FpPhonePrefix.Plus'},
  {value: FpPhonePrefix.DoubleZero, label: '00 (00380…)', member: 'FpPhonePrefix.DoubleZero'},
  {value: FpPhonePrefix.None, label: 'Nothing (380…)', member: 'FpPhonePrefix.None'}
];

const SEPARATOR_OPTIONS: readonly ChoiceOption<FpPhoneSeparator>[] = [
  {value: FpPhoneSeparator.Space, label: 'Spaces', member: 'FpPhoneSeparator.Space'},
  {value: FpPhoneSeparator.Hyphen, label: 'Hyphens', member: 'FpPhoneSeparator.Hyphen'},
  {value: FpPhoneSeparator.Dot, label: 'Dots', member: 'FpPhoneSeparator.Dot'}
];

const ALL_PREFIXES = PREFIX_OPTIONS.map((prefix_option) => prefix_option.value);
const ALL_SEPARATORS = SEPARATOR_OPTIONS.map((separator_option) => separator_option.value);

function toRuleName(mobile_rule: FpMobilePhoneRule): string {
  return `fpMobilePhone${mobile_rule.country.charAt(0)}${mobile_rule.country.slice(1).toLowerCase()}`;
}

function isRuleList(rules: FpMobilePhoneRule | readonly FpMobilePhoneRule[]): rules is readonly FpMobilePhoneRule[] {
  return Array.isArray(rules);
}

function toRuleList(rules: FpMobilePhoneRule | readonly FpMobilePhoneRule[]): readonly FpMobilePhoneRule[] {
  return isRuleList(rules) ? rules : [rules];
}

function describeRules(rule_list: readonly FpMobilePhoneRule[], is_all: boolean): string {
  if (is_all) {
    return 'fpMobilePhoneAll';
  }
  const [singleRule] = rule_list;
  return rule_list.length === 1 && singleRule !== undefined ? toRuleName(singleRule) : `[${rule_list.map((mobile_rule) => toRuleName(mobile_rule)).join(', ')}]`;
}

function describeRuleImport(rule_list: readonly FpMobilePhoneRule[], is_all: boolean): string {
  const ruleNames = is_all ? ['fpMobilePhoneAll'] : rule_list.map((mobile_rule) => toRuleName(mobile_rule));
  return `import {${ruleNames.join(', ')}} from 'ngx-formpulse/mobile-phones';`;
}

function describeMembers<TValue>(values: readonly TValue[], choice_options: readonly ChoiceOption<TValue>[]): string {
  return choice_options.filter((choice_option) => values.includes(choice_option.value)).map((choice_option) => choice_option.member).join(', ');
}

function describeRequirement(requirement: FpPhoneRequirement): string {
  return REQUIREMENT_OPTIONS.find((requirement_option) => requirement_option.value === requirement)?.member ?? '';
}

function describeOptions(validator_options: FpMobilePhoneOptions): string {
  const optionParts = [
    ...(validator_options.callingCode === FpPhoneRequirement.Optional || validator_options.callingCode === undefined ? [] : [`callingCode: ${describeRequirement(validator_options.callingCode)}`]),
    ...(validator_options.internationalPrefixes === undefined || validator_options.internationalPrefixes.length === ALL_PREFIXES.length ? [] : [`internationalPrefixes: [${describeMembers(validator_options.internationalPrefixes, PREFIX_OPTIONS)}]`]),
    ...(validator_options.separators === undefined || validator_options.separators.length === ALL_SEPARATORS.length ? [] : [`separators: [${describeMembers(validator_options.separators, SEPARATOR_OPTIONS)}]`]),
    ...(validator_options.parentheses === false ? ['parentheses: false'] : []),
    ...(validator_options.nationalPrefix === FpPhoneRequirement.Optional || validator_options.nationalPrefix === undefined ? [] : [`nationalPrefix: ${describeRequirement(validator_options.nationalPrefix)}`]),
    ...(validator_options.locale === undefined || validator_options.locale === FpLocale.En ? [] : [`locale: FpLocale.${validator_options.locale.charAt(0).toUpperCase()}${validator_options.locale.slice(1)}`])
  ];
  return optionParts.length > 0 ? `, {${optionParts.join(', ')}}` : '';
}

function toCaseRow(phone_case: MobilePhoneCase): ValidatorCaseRow {
  return {
    description: phone_case.reason === null ? phone_case.description : `${phone_case.description} (${phone_case.reason})`,
    value: JSON.stringify(phone_case.value),
    options: `${phone_case.rulesLabel}, ${phone_case.optionsLabel}`,
    isValid: phone_case.reason === null,
    isTextValue: !isNumber(phone_case.value)
  };
}

function toggleValue<TValue>(values: readonly TValue[], value: TValue, is_allowed: boolean, all_values: readonly TValue[]): readonly TValue[] {
  return is_allowed ? all_values.filter((option) => option === value || values.includes(option)) : values.filter((option) => option !== value);
}

@Component({
  selector: 'fp-mobile-phone-page',
  imports: [
    MatCardModule,
    MatChipsModule,
    MatFormFieldModule,
    MatIconModule,
    MatSelectModule,
    MatSlideToggleModule,
    MatTabsModule,
    CasesTable,
    CodeExample,
    LocaleSwitcher,
    ReactiveLiveField,
    SignalLiveField,
    SourceNote,
    MobilePhoneApi
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: '../../validator-page/validator-page.scss',
  templateUrl: './mobile-phone-page.html'
})
export class MobilePhonePage {
  protected readonly importReactive = MOBILE_PHONE_IMPORT_REACTIVE;
  protected readonly importSignals = MOBILE_PHONE_IMPORT_SIGNALS;
  protected readonly errorExample = MOBILE_PHONE_ERROR_EXAMPLE;
  protected readonly requirementOptions = REQUIREMENT_OPTIONS;
  protected readonly prefixOptions = PREFIX_OPTIONS;
  protected readonly separatorOptions = SEPARATOR_OPTIONS;
  protected readonly caseRows = MOBILE_PHONE_CASES.map((phone_case) => toCaseRow(phone_case));

  protected readonly countryOptions: readonly CountryOption[] = fpMobilePhoneAll
    .map((mobile_rule) => ({rule: mobile_rule, name: `${REGION_NAMES.of(mobile_rule.country) ?? mobile_rule.country} (+${mobile_rule.callingCode})`}))
    .sort((first_option, second_option) => first_option.name.localeCompare(second_option.name));

  protected readonly reactiveControl = new FormControl('', {nonNullable: true});
  protected readonly signalModel = signal({phone: ''});

  protected readonly selectedRules = signal<readonly FpMobilePhoneRule[]>([fpMobilePhoneUa]);
  protected readonly isAllCountries = signal(false);
  protected readonly callingCode = signal<FpPhoneRequirement>(FpPhoneRequirement.Optional);
  protected readonly internationalPrefixes = signal<readonly FpPhonePrefix[]>(ALL_PREFIXES);
  protected readonly separators = signal<readonly FpPhoneSeparator[]>(ALL_SEPARATORS);
  protected readonly isParenthesesAllowed = signal(true);
  protected readonly nationalPrefix = signal<FpPhoneRequirement>(FpPhoneRequirement.Optional);
  protected readonly locale = signal<FpLocale>(FpLocale.En);

  protected readonly rules = computed<readonly FpMobilePhoneRule[]>(() => (this.isAllCountries() ? fpMobilePhoneAll : this.selectedRules()));
  protected readonly validatorOptions = computed<FpMobilePhoneOptions>(() => ({
    callingCode: this.callingCode(),
    internationalPrefixes: this.internationalPrefixes(),
    separators: this.separators(),
    parentheses: this.isParenthesesAllowed(),
    nationalPrefix: this.nationalPrefix(),
    locale: this.locale()
  }));

  protected readonly signalForm = form(this.signalModel, (schema_path) => {
    fpSignalMobilePhone(schema_path.phone, () => this.rules(), () => this.validatorOptions());
  });

  protected readonly reactiveCode = computed(() => [
    'import {FormControl} from \'@angular/forms\';',
    'import {FpLocale, fpMobilePhone, FpPhonePrefix, FpPhoneRequirement, FpPhoneSeparator} from \'ngx-formpulse\';',
    describeRuleImport(this.rules(), this.isAllCountries()),
    '',
    `const phone = new FormControl('', [fpMobilePhone(${describeRules(this.rules(), this.isAllCountries())}${describeOptions(this.validatorOptions())})]);`
  ].join('\n'));

  protected readonly signalCode = computed(() => [
    'import {form} from \'@angular/forms/signals\';',
    'import {FpLocale, FpPhonePrefix, FpPhoneRequirement, FpPhoneSeparator} from \'ngx-formpulse\';',
    describeRuleImport(this.rules(), this.isAllCountries()),
    'import {fpMobilePhone} from \'ngx-formpulse/signals\';',
    '',
    'const signUpForm = form(model, (path) => {',
    `  fpMobilePhone(path.phone, ${describeRules(this.rules(), this.isAllCountries())}${describeOptions(this.validatorOptions())});`,
    '});'
  ].join('\n'));

  constructor() {
    effect(() => {
      this.reactiveControl.setValidators(fpMobilePhone(this.rules(), this.validatorOptions()));
      this.reactiveControl.updateValueAndValidity();
    });
  }

  protected togglePrefix(prefix: FpPhonePrefix, is_allowed: boolean): void {
    this.internationalPrefixes.update((prefixes) => toggleValue(prefixes, prefix, is_allowed, ALL_PREFIXES));
  }

  protected toggleSeparator(separator: FpPhoneSeparator, is_allowed: boolean): void {
    this.separators.update((separators) => toggleValue(separators, separator, is_allowed, ALL_SEPARATORS));
  }

  protected applyCase(case_index: number): void {
    const phoneCase = MOBILE_PHONE_CASES[case_index];
    if (phoneCase === undefined) {
      return;
    }
    const caseValue = isString(phoneCase.value) ? phoneCase.value : String(phoneCase.value ?? '');
    const isAll = phoneCase.rules === fpMobilePhoneAll;
    this.isAllCountries.set(isAll);
    if (!isAll) {
      this.selectedRules.set(toRuleList(phoneCase.rules));
    }
    this.callingCode.set(phoneCase.options.callingCode ?? FpPhoneRequirement.Optional);
    this.internationalPrefixes.set(phoneCase.options.internationalPrefixes ?? ALL_PREFIXES);
    this.separators.set(phoneCase.options.separators ?? ALL_SEPARATORS);
    this.isParenthesesAllowed.set(phoneCase.options.parentheses ?? true);
    this.nationalPrefix.set(phoneCase.options.nationalPrefix ?? FpPhoneRequirement.Optional);
    this.reactiveControl.setValue(caseValue);
    this.reactiveControl.markAsDirty();
    this.signalModel.set({phone: caseValue});
    this.signalForm.phone().markAsDirty();
  }
}
