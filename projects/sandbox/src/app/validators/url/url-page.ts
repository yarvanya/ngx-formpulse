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
import {URL_CASES, type UrlCase} from '@formpulse/cases';
import {FpLocale, FpUrlProtocol, type FpUrlOptions, fpUrl} from 'ngx-formpulse';
import {fpUrl as fpSignalUrl} from 'ngx-formpulse/signals';
import {isNumber, isString} from '../../utilities/core.utility';
import {CasesTable, type ValidatorCaseRow} from '../../validator-page/cases-table';
import {CodeExample} from '../../validator-page/code-example';
import {LocaleSwitcher} from '../../validator-page/locale-switcher';
import {ReactiveLiveField} from '../../validator-page/reactive-live-field';
import {SignalLiveField} from '../../validator-page/signal-live-field';
import {UrlApi} from './url-api';
import {URL_ERROR_EXAMPLE, URL_IMPORT_REACTIVE, URL_IMPORT_SIGNALS, URL_STANDARDS} from './url-documentation';

interface ProtocolOption {
  readonly value: FpUrlProtocol;
  readonly memberName: string;
}

const PROTOCOL_OPTIONS: readonly ProtocolOption[] = Object.entries(FpUrlProtocol).map(([member_name, protocol]) => ({value: protocol, memberName: member_name}));
const DEFAULT_PROTOCOLS: readonly FpUrlProtocol[] = [FpUrlProtocol.Https, FpUrlProtocol.Http];
const MAX_SHOWN_VALUE_LENGTH = 80;
const SHORTENED_VALUE_LENGTH = 40;

function toMemberName(protocol: FpUrlProtocol): string {
  return PROTOCOL_OPTIONS.find((protocol_option) => protocol_option.value === protocol)?.memberName ?? protocol;
}

function isDefaultProtocolList(protocols: readonly FpUrlProtocol[]): boolean {
  return protocols.join() === DEFAULT_PROTOCOLS.join();
}

function describeOptions(validator_options: FpUrlOptions): string {
  const protocols = validator_options.protocols ?? DEFAULT_PROTOCOLS;
  const optionParts = [
    ...(isDefaultProtocolList(protocols) ? [] : [`protocols: [${protocols.map((protocol) => `FpUrlProtocol.${toMemberName(protocol)}`).join(', ')}]`]),
    ...(validator_options.requireProtocol === false ? ['requireProtocol: false'] : []),
    ...(validator_options.allowLocalhost === true ? ['allowLocalhost: true'] : []),
    ...(validator_options.allowIpAddress === true ? ['allowIpAddress: true'] : []),
    ...(validator_options.strict === true ? ['strict: true'] : []),
    ...(validator_options.locale === undefined || validator_options.locale === FpLocale.En
      ? []
      : [`locale: FpLocale.${validator_options.locale.charAt(0).toUpperCase()}${validator_options.locale.slice(1)}`])
  ];
  return optionParts.length > 0 ? `{${optionParts.join(', ')}}` : '';
}

function describeValue(case_value: UrlCase['value']): string {
  if (isString(case_value) && case_value.length > MAX_SHOWN_VALUE_LENGTH) {
    return `${JSON.stringify(`${case_value.slice(0, SHORTENED_VALUE_LENGTH)}…`)} (${String(case_value.length)} characters)`;
  }
  return JSON.stringify(case_value);
}

function describeCaseOptions(url_case: UrlCase): string {
  const caseOptions = url_case.options;
  return [
    ...(caseOptions.protocols === undefined ? [] : [`protocols: ${caseOptions.protocols.join(', ')}`]),
    ...(caseOptions.requireProtocol === false ? ['scheme optional'] : []),
    ...(caseOptions.allowLocalhost === true ? ['localhost allowed'] : []),
    ...(caseOptions.allowIpAddress === true ? ['IP addresses allowed'] : []),
    ...(caseOptions.strict === true ? ['strict'] : [])
  ].join(', ');
}

function toCaseRow(url_case: UrlCase): ValidatorCaseRow {
  return {
    description: url_case.reason === null ? url_case.description : `${url_case.description} (${url_case.reason})`,
    value: describeValue(url_case.value),
    options: describeCaseOptions(url_case),
    isValid: url_case.reason === null,
    isTextValue: !isNumber(url_case.value)
  };
}

@Component({
  selector: 'fp-url-page',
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
    UrlApi
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: '../../validator-page/validator-page.scss',
  templateUrl: './url-page.html'
})
export class UrlPage {
  protected readonly importReactive = URL_IMPORT_REACTIVE;
  protected readonly importSignals = URL_IMPORT_SIGNALS;
  protected readonly errorExample = URL_ERROR_EXAMPLE;
  protected readonly standards = URL_STANDARDS;
  protected readonly protocolOptions = PROTOCOL_OPTIONS;
  protected readonly caseRows = URL_CASES.map((url_case) => toCaseRow(url_case));

  protected readonly reactiveControl = new FormControl('', {nonNullable: true});
  protected readonly signalModel = signal({website: ''});

  protected readonly protocols = signal<readonly FpUrlProtocol[]>(DEFAULT_PROTOCOLS);
  protected readonly requireProtocol = signal(true);
  protected readonly allowLocalhost = signal(false);
  protected readonly allowIpAddress = signal(false);
  protected readonly isStrict = signal(false);
  protected readonly locale = signal<FpLocale>(FpLocale.En);

  protected readonly validatorOptions = computed<FpUrlOptions>(() => ({
    protocols: this.protocols(),
    requireProtocol: this.requireProtocol(),
    allowLocalhost: this.allowLocalhost(),
    allowIpAddress: this.allowIpAddress(),
    strict: this.isStrict(),
    locale: this.locale()
  }));

  protected readonly signalForm = form(this.signalModel, (schema_path) => {
    fpSignalUrl(schema_path.website, () => this.validatorOptions());
  });

  protected readonly reactiveCode = computed(() => [
    'import {FormControl} from \'@angular/forms\';',
    'import {FpLocale, FpUrlProtocol, fpUrl} from \'ngx-formpulse\';',
    '',
    `const website = new FormControl('', [fpUrl(${describeOptions(this.validatorOptions())})]);`
  ].join('\n'));

  protected readonly signalCode = computed(() => {
    const optionsText = describeOptions(this.validatorOptions());
    return [
      'import {form} from \'@angular/forms/signals\';',
      'import {FpLocale, FpUrlProtocol} from \'ngx-formpulse\';',
      'import {fpUrl} from \'ngx-formpulse/signals\';',
      '',
      'const profileForm = form(model, (path) => {',
      `  fpUrl(${optionsText === '' ? 'path.website' : `path.website, ${optionsText}`});`,
      '});'
    ].join('\n');
  });

  constructor() {
    effect(() => {
      this.reactiveControl.setValidators(fpUrl(this.validatorOptions()));
      this.reactiveControl.updateValueAndValidity();
    });
  }

  protected applyCase(case_index: number): void {
    const urlCase = URL_CASES[case_index];
    if (urlCase === undefined) {
      return;
    }
    const caseValue = isString(urlCase.value) ? urlCase.value : String(urlCase.value ?? '');
    this.protocols.set(urlCase.options.protocols ?? DEFAULT_PROTOCOLS);
    this.requireProtocol.set(urlCase.options.requireProtocol ?? true);
    this.allowLocalhost.set(urlCase.options.allowLocalhost ?? false);
    this.allowIpAddress.set(urlCase.options.allowIpAddress ?? false);
    this.isStrict.set(urlCase.options.strict ?? false);
    this.reactiveControl.setValue(caseValue);
    this.reactiveControl.markAsDirty();
    this.signalModel.set({website: caseValue});
    this.signalForm.website().markAsDirty();
  }
}
