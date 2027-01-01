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
import {IBAN_CASES, IBAN_RULES, type IbanCase} from '@formpulse/cases';
import {FpCountry, type FpIbanCountries, type FpIbanOptions, FpLocale, fpIban} from 'ngx-formpulse';
import {fpIban as fpSignalIban} from 'ngx-formpulse/signals';
import {isNumber, isString} from '../../utilities/core.utility';
import {CasesTable, type ValidatorCaseRow} from '../../validator-page/cases-table';
import {CodeExample} from '../../validator-page/code-example';
import {LocaleSwitcher} from '../../validator-page/locale-switcher';
import {ReactiveLiveField} from '../../validator-page/reactive-live-field';
import {SignalLiveField} from '../../validator-page/signal-live-field';
import {SourceNote} from '../../validator-page/source-note';
import {IbanApi} from './iban-api';
import {IBAN_DISCRIMINATION_NOTE, IBAN_ERROR_EXAMPLE, IBAN_IMPORT_REACTIVE, IBAN_IMPORT_SIGNALS} from './iban-documentation';

interface CountryOption {
  readonly value: FpCountry;
  readonly name: string;
}

const REGION_NAMES = new Intl.DisplayNames(['en'], {type: 'region'});
const COUNTRIES_BY_VALUE = new Map<string, FpCountry>(Object.values(FpCountry).map((country) => [country, country]));
const NO_COUNTRIES: readonly FpCountry[] = [];

function toCountryList(countries: FpIbanCountries): readonly FpCountry[] {
  if (countries === null) {
    return NO_COUNTRIES;
  }
  return isString(countries) ? [countries] : countries;
}

function describeCountries(country_list: readonly FpCountry[]): string {
  if (country_list.length === 0) {
    return '';
  }
  const [singleCountry] = country_list;
  return country_list.length === 1 && singleCountry !== undefined
    ? `FpCountry.${singleCountry}`
    : `[${country_list.map((country) => `FpCountry.${country}`).join(', ')}]`;
}

function describeOptions(validator_options: FpIbanOptions): string {
  const optionParts = [
    ...(validator_options.sepa === true ? ['sepa: true'] : []),
    ...(validator_options.strict === true ? ['strict: true'] : []),
    ...(validator_options.locale === undefined || validator_options.locale === FpLocale.En
      ? []
      : [`locale: FpLocale.${validator_options.locale.charAt(0).toUpperCase()}${validator_options.locale.slice(1)}`])
  ];
  return optionParts.length > 0 ? `{${optionParts.join(', ')}}` : '';
}

function describeArguments(country_list: readonly FpCountry[], validator_options: FpIbanOptions): string {
  return [describeCountries(country_list), describeOptions(validator_options)].filter((part) => part !== '').join(', ');
}

function toCaseRow(iban_case: IbanCase): ValidatorCaseRow {
  const countryList = toCountryList(iban_case.countries);
  const optionParts = [
    countryList.length === 0 ? 'any country' : countryList.join(', '),
    ...(iban_case.sepa ? ['SEPA'] : []),
    ...(iban_case.strict ? ['strict'] : [])
  ];
  return {
    description: iban_case.reason === null ? iban_case.description : `${iban_case.description} (${iban_case.reason})`,
    value: JSON.stringify(iban_case.value),
    options: optionParts.join(', '),
    isValid: iban_case.reason === null,
    isTextValue: !isNumber(iban_case.value)
  };
}

@Component({
  selector: 'fp-iban-page',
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
    IbanApi
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: '../../validator-page/validator-page.scss',
  templateUrl: './iban-page.html'
})
export class IbanPage {
  protected readonly importReactive = IBAN_IMPORT_REACTIVE;
  protected readonly importSignals = IBAN_IMPORT_SIGNALS;
  protected readonly errorExample = IBAN_ERROR_EXAMPLE;
  protected readonly discriminationNote = IBAN_DISCRIMINATION_NOTE;
  protected readonly caseRows = IBAN_CASES.map((iban_case) => toCaseRow(iban_case));

  protected readonly countryOptions: readonly CountryOption[] = Object.keys(IBAN_RULES)
    .flatMap((country_code) => {
      const country = COUNTRIES_BY_VALUE.get(country_code);
      return country === undefined ? [] : [{value: country, name: `${REGION_NAMES.of(country) ?? country} (${country})`}];
    })
    .sort((first_option, second_option) => first_option.name.localeCompare(second_option.name));

  protected readonly reactiveControl = new FormControl('', {nonNullable: true});
  protected readonly signalModel = signal({iban: ''});

  protected readonly countries = signal<readonly FpCountry[]>(NO_COUNTRIES);
  protected readonly isSepa = signal(false);
  protected readonly isStrict = signal(false);
  protected readonly locale = signal<FpLocale>(FpLocale.En);

  protected readonly validatorOptions = computed<FpIbanOptions>(() => ({sepa: this.isSepa(), strict: this.isStrict(), locale: this.locale()}));

  protected readonly signalForm = form(this.signalModel, (schema_path) => {
    fpSignalIban(schema_path.iban, () => this.countries(), () => this.validatorOptions());
  });

  protected readonly reactiveCode = computed(() => [
    'import {FormControl} from \'@angular/forms\';',
    'import {FpCountry, FpLocale, fpIban} from \'ngx-formpulse\';',
    '',
    `const iban = new FormControl('', [fpIban(${describeArguments(this.countries(), this.validatorOptions())})]);`
  ].join('\n'));

  protected readonly signalCode = computed(() => {
    const argumentsText = describeArguments(this.countries(), this.validatorOptions());
    return [
      'import {form} from \'@angular/forms/signals\';',
      'import {FpCountry, FpLocale} from \'ngx-formpulse\';',
      'import {fpIban} from \'ngx-formpulse/signals\';',
      '',
      'const paymentForm = form(model, (path) => {',
      `  fpIban(${argumentsText === '' ? 'path.iban' : `path.iban, ${argumentsText}`});`,
      '});'
    ].join('\n');
  });

  constructor() {
    effect(() => {
      this.reactiveControl.setValidators(fpIban(this.countries(), this.validatorOptions()));
      this.reactiveControl.updateValueAndValidity();
    });
  }

  protected applyCase(case_index: number): void {
    const ibanCase = IBAN_CASES[case_index];
    if (ibanCase === undefined) {
      return;
    }
    const caseValue = isString(ibanCase.value) ? ibanCase.value : String(ibanCase.value ?? '');
    this.countries.set(toCountryList(ibanCase.countries));
    this.isSepa.set(ibanCase.sepa);
    this.isStrict.set(ibanCase.strict);
    this.reactiveControl.setValue(caseValue);
    this.reactiveControl.markAsDirty();
    this.signalModel.set({iban: caseValue});
    this.signalForm.iban().markAsDirty();
  }
}
