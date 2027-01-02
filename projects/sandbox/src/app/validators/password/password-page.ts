import {ChangeDetectionStrategy, Component, computed, effect, signal, type WritableSignal} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {FormControl} from '@angular/forms';
import {form} from '@angular/forms/signals';
import {MatCardModule} from '@angular/material/card';
import {MatChipsModule} from '@angular/material/chips';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatIconModule} from '@angular/material/icon';
import {MatInputModule} from '@angular/material/input';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import {MatTabsModule} from '@angular/material/tabs';
import {PASSWORD_CASES, type PasswordCase} from '@formpulse/cases';
import {FpLocale, type FpPasswordErrorReason, type FpPasswordOptions, fpPassword} from 'ngx-formpulse';
import {fpCommonPasswords} from 'ngx-formpulse/common-passwords';
import {fpPassword as fpSignalPassword} from 'ngx-formpulse/signals';
import {map, startWith} from 'rxjs';
import {isNumber, isObject, isString} from '../../utilities/core.utility';
import {CasesTable, type ValidatorCaseRow} from '../../validator-page/cases-table';
import {CodeExample} from '../../validator-page/code-example';
import {LocaleSwitcher} from '../../validator-page/locale-switcher';
import {ReactiveLiveField} from '../../validator-page/reactive-live-field';
import {SignalLiveField} from '../../validator-page/signal-live-field';
import {PasswordApi} from './password-api';
import {PasswordChecklist} from './password-checklist';
import {PASSWORD_ERROR_EXAMPLE, PASSWORD_IMPORT_REACTIVE, PASSWORD_IMPORT_SIGNALS, PASSWORD_STANDARDS} from './password-documentation';

const DEFAULT_MIN_LENGTH = 8;
const DEFAULT_MAX_LENGTH = 64;
const NOT_LIMITED = 0;
const MAX_SHOWN_VALUE_LENGTH = 40;
const SHORTENED_VALUE_LENGTH = 20;
const NO_FORBIDDEN_PASSWORDS: readonly string[] = [];

function readReasons(validation_error: unknown): readonly FpPasswordErrorReason[] {
  if (!isObject(validation_error) || !('reasons' in validation_error) || !Array.isArray(validation_error.reasons)) {
    return [];
  }
  return validation_error.reasons.filter((reason): reason is FpPasswordErrorReason => isString(reason));
}

function describeForbiddenPasswords(forbidden_passwords: readonly string[]): string {
  return forbidden_passwords === fpCommonPasswords ? 'fpCommonPasswords' : `[${forbidden_passwords.map((password) => JSON.stringify(password)).join(', ')}]`;
}

function describeOptions(validator_options: FpPasswordOptions): string {
  const optionParts = [
    ...(validator_options.minLength === DEFAULT_MIN_LENGTH ? [] : [`minLength: ${String(validator_options.minLength)}`]),
    ...(validator_options.maxLength === DEFAULT_MAX_LENGTH ? [] : [`maxLength: ${String(validator_options.maxLength)}`]),
    ...(validator_options.minLowercase === NOT_LIMITED ? [] : [`minLowercase: ${String(validator_options.minLowercase)}`]),
    ...(validator_options.minUppercase === NOT_LIMITED ? [] : [`minUppercase: ${String(validator_options.minUppercase)}`]),
    ...(validator_options.minDigits === NOT_LIMITED ? [] : [`minDigits: ${String(validator_options.minDigits)}`]),
    ...(validator_options.minSymbols === NOT_LIMITED ? [] : [`minSymbols: ${String(validator_options.minSymbols)}`]),
    ...(validator_options.allowWhitespace === false ? ['allowWhitespace: false'] : []),
    ...(validator_options.allowUnicode === false ? ['allowUnicode: false'] : []),
    ...(validator_options.maxRepeatedCharacters === undefined ? [] : [`maxRepeatedCharacters: ${String(validator_options.maxRepeatedCharacters)}`]),
    ...((validator_options.forbiddenPasswords ?? NO_FORBIDDEN_PASSWORDS).length === 0 ? [] : [`forbiddenPasswords: ${describeForbiddenPasswords(validator_options.forbiddenPasswords ?? NO_FORBIDDEN_PASSWORDS)}`]),
    ...(validator_options.locale === undefined || validator_options.locale === FpLocale.En
      ? []
      : [`locale: FpLocale.${validator_options.locale.charAt(0).toUpperCase()}${validator_options.locale.slice(1)}`])
  ];
  return optionParts.length > 0 ? `{${optionParts.join(', ')}}` : '';
}

function describeValue(case_value: PasswordCase['value']): string {
  if (isString(case_value) && case_value.length > MAX_SHOWN_VALUE_LENGTH) {
    return `${JSON.stringify(`${case_value.slice(0, SHORTENED_VALUE_LENGTH)}…`)} (${String(case_value.length)} characters)`;
  }
  return JSON.stringify(case_value);
}

function describeCaseOptions(password_case: PasswordCase): string {
  const caseOptions = password_case.options;
  return [
    ...(caseOptions.minLength === undefined ? [] : [`min length ${String(caseOptions.minLength)}`]),
    ...(caseOptions.maxLength === undefined ? [] : [`max length ${String(caseOptions.maxLength)}`]),
    ...(caseOptions.minLowercase === undefined ? [] : [`lowercase ${String(caseOptions.minLowercase)}`]),
    ...(caseOptions.minUppercase === undefined ? [] : [`uppercase ${String(caseOptions.minUppercase)}`]),
    ...(caseOptions.minDigits === undefined ? [] : [`digits ${String(caseOptions.minDigits)}`]),
    ...(caseOptions.minSymbols === undefined ? [] : [`symbols ${String(caseOptions.minSymbols)}`]),
    ...(caseOptions.allowWhitespace === false ? ['no whitespace'] : []),
    ...(caseOptions.allowUnicode === false ? ['ASCII only'] : []),
    ...(caseOptions.maxRepeatedCharacters === undefined ? [] : [`repeats ${String(caseOptions.maxRepeatedCharacters)}`]),
    ...(caseOptions.forbiddenPasswords === undefined ? [] : [`forbidden: ${caseOptions.forbiddenPasswords.join(', ')}`])
  ].join(', ');
}

function toCaseRow(password_case: PasswordCase): ValidatorCaseRow {
  return {
    description: password_case.reasons.length === 0 ? password_case.description : `${password_case.description} (${password_case.reasons.join(', ')})`,
    value: describeValue(password_case.value),
    options: describeCaseOptions(password_case),
    isValid: password_case.reasons.length === 0,
    isTextValue: !isNumber(password_case.value)
  };
}

function readCount(input_event: Event): number {
  const inputElement = input_event.target;
  if (!(inputElement instanceof HTMLInputElement) || Number.isNaN(inputElement.valueAsNumber)) {
    return NOT_LIMITED;
  }
  return Math.max(NOT_LIMITED, Math.trunc(inputElement.valueAsNumber));
}

@Component({
  selector: 'fp-password-page',
  imports: [
    MatCardModule,
    MatChipsModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatSlideToggleModule,
    MatTabsModule,
    CasesTable,
    CodeExample,
    LocaleSwitcher,
    PasswordApi,
    PasswordChecklist,
    ReactiveLiveField,
    SignalLiveField
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: '../../validator-page/validator-page.scss',
  templateUrl: './password-page.html'
})
export class PasswordPage {
  protected readonly importReactive = PASSWORD_IMPORT_REACTIVE;
  protected readonly importSignals = PASSWORD_IMPORT_SIGNALS;
  protected readonly errorExample = PASSWORD_ERROR_EXAMPLE;
  protected readonly standards = PASSWORD_STANDARDS;
  protected readonly caseRows = PASSWORD_CASES.map((password_case) => toCaseRow(password_case));

  protected readonly reactiveControl = new FormControl('', {nonNullable: true});
  protected readonly signalModel = signal({password: ''});

  protected readonly minLength = signal(DEFAULT_MIN_LENGTH);
  protected readonly maxLength = signal(DEFAULT_MAX_LENGTH);
  protected readonly minLowercase = signal(NOT_LIMITED);
  protected readonly minUppercase = signal(NOT_LIMITED);
  protected readonly minDigits = signal(NOT_LIMITED);
  protected readonly minSymbols = signal(NOT_LIMITED);
  protected readonly maxRepeatedCharacters = signal(NOT_LIMITED);
  protected readonly allowWhitespace = signal(true);
  protected readonly allowUnicode = signal(true);
  protected readonly forbiddenPasswords = signal<readonly string[]>(NO_FORBIDDEN_PASSWORDS);
  protected readonly locale = signal<FpLocale>(FpLocale.En);

  protected readonly rejectsCommonPasswords = computed(() => this.forbiddenPasswords().length > 0);

  protected readonly validatorOptions = computed<FpPasswordOptions>(() => ({
    minLength: this.minLength(),
    maxLength: this.maxLength(),
    minLowercase: this.minLowercase(),
    minUppercase: this.minUppercase(),
    minDigits: this.minDigits(),
    minSymbols: this.minSymbols(),
    allowWhitespace: this.allowWhitespace(),
    allowUnicode: this.allowUnicode(),
    ...(this.maxRepeatedCharacters() === NOT_LIMITED ? {} : {maxRepeatedCharacters: this.maxRepeatedCharacters()}),
    forbiddenPasswords: this.forbiddenPasswords(),
    locale: this.locale()
  }));

  protected readonly signalForm = form(this.signalModel, (schema_path) => {
    fpSignalPassword(schema_path.password, () => this.validatorOptions());
  });

  protected readonly reactiveValue = toSignal(this.reactiveControl.valueChanges, {initialValue: ''});
  protected readonly reactiveReasons = toSignal(
    this.reactiveControl.events.pipe(
      startWith(null),
      map(() => readReasons(this.reactiveControl.errors?.['fpPassword']))
    ),
    {initialValue: []}
  );

  protected readonly signalReasons = computed(() => readReasons(this.signalForm.password().errors().find((signal_error) => signal_error.kind === 'fpPassword')));

  protected readonly reactiveCode = computed(() => {
    const optionsText = describeOptions(this.validatorOptions());
    return [
      'import {FormControl} from \'@angular/forms\';',
      'import {FpLocale, fpPassword} from \'ngx-formpulse\';',
      ...(this.rejectsCommonPasswords() ? ['import {fpCommonPasswords} from \'ngx-formpulse/common-passwords\';'] : []),
      '',
      `const password = new FormControl('', [fpPassword(${optionsText})]);`
    ].join('\n');
  });

  protected readonly signalCode = computed(() => {
    const optionsText = describeOptions(this.validatorOptions());
    return [
      'import {form} from \'@angular/forms/signals\';',
      'import {FpLocale} from \'ngx-formpulse\';',
      ...(this.rejectsCommonPasswords() ? ['import {fpCommonPasswords} from \'ngx-formpulse/common-passwords\';'] : []),
      'import {fpPassword} from \'ngx-formpulse/signals\';',
      '',
      'const signUpForm = form(model, (path) => {',
      `  fpPassword(${optionsText === '' ? 'path.password' : `path.password, ${optionsText}`});`,
      '});'
    ].join('\n');
  });

  constructor() {
    effect(() => {
      this.reactiveControl.setValidators(fpPassword(this.validatorOptions()));
      this.reactiveControl.updateValueAndValidity();
    });
  }

  protected updateCount(count_signal: WritableSignal<number>, input_event: Event): void {
    count_signal.set(readCount(input_event));
  }

  protected toggleCommonPasswords(is_checked: boolean): void {
    this.forbiddenPasswords.set(is_checked ? fpCommonPasswords : NO_FORBIDDEN_PASSWORDS);
  }

  protected applyCase(case_index: number): void {
    const passwordCase = PASSWORD_CASES[case_index];
    if (passwordCase === undefined) {
      return;
    }
    const caseOptions = passwordCase.options;
    const caseValue = isString(passwordCase.value) ? passwordCase.value : String(passwordCase.value ?? '');
    this.minLength.set(caseOptions.minLength ?? DEFAULT_MIN_LENGTH);
    this.maxLength.set(caseOptions.maxLength ?? DEFAULT_MAX_LENGTH);
    this.minLowercase.set(caseOptions.minLowercase ?? NOT_LIMITED);
    this.minUppercase.set(caseOptions.minUppercase ?? NOT_LIMITED);
    this.minDigits.set(caseOptions.minDigits ?? NOT_LIMITED);
    this.minSymbols.set(caseOptions.minSymbols ?? NOT_LIMITED);
    this.maxRepeatedCharacters.set(caseOptions.maxRepeatedCharacters ?? NOT_LIMITED);
    this.allowWhitespace.set(caseOptions.allowWhitespace ?? true);
    this.allowUnicode.set(caseOptions.allowUnicode ?? true);
    this.forbiddenPasswords.set(caseOptions.forbiddenPasswords ?? NO_FORBIDDEN_PASSWORDS);
    this.reactiveControl.setValue(caseValue);
    this.reactiveControl.markAsDirty();
    this.signalModel.set({password: caseValue});
    this.signalForm.password().markAsDirty();
  }
}
