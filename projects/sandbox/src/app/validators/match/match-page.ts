import {ChangeDetectionStrategy, Component, computed, effect, signal} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {form} from '@angular/forms/signals';
import {MatCardModule} from '@angular/material/card';
import {MatChipsModule} from '@angular/material/chips';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatIconModule} from '@angular/material/icon';
import {MatSelectModule} from '@angular/material/select';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import {MatTabsModule} from '@angular/material/tabs';
import {MATCH_CASES, type MatchCase} from '@formpulse/cases';
import {FpLocale, FpMatchSubject, type FpMatchOptions, fpMatch} from 'ngx-formpulse';
import {fpMatch as fpSignalMatch} from 'ngx-formpulse/signals';
import {isString} from '../../utilities/core.utility';
import {CasesTable, type ValidatorCaseRow} from '../../validator-page/cases-table';
import {CodeExample} from '../../validator-page/code-example';
import {LocaleSwitcher} from '../../validator-page/locale-switcher';
import {ReactiveLiveField} from '../../validator-page/reactive-live-field';
import {SignalLiveField} from '../../validator-page/signal-live-field';
import {MatchApi} from './match-api';
import {MATCH_ERROR_EXAMPLE, MATCH_IMPORT_REACTIVE, MATCH_IMPORT_SIGNALS} from './match-documentation';

interface SubjectOption {
  readonly value: FpMatchSubject;
  readonly memberName: string;
}

const SUBJECT_OPTIONS: readonly SubjectOption[] = Object.entries(FpMatchSubject).map(([member_name, subject]) => ({value: subject, memberName: member_name}));

function toMemberName(subject: FpMatchSubject): string {
  return SUBJECT_OPTIONS.find((subject_option) => subject_option.value === subject)?.memberName ?? subject;
}

function describeOptions(validator_options: FpMatchOptions): string {
  const optionParts = [
    ...(validator_options.subject === undefined || validator_options.subject === FpMatchSubject.Value ? [] : [`subject: FpMatchSubject.${toMemberName(validator_options.subject)}`]),
    ...(validator_options.ignoreCase === true ? ['ignoreCase: true'] : []),
    ...(validator_options.ignoreWhitespace === true ? ['ignoreWhitespace: true'] : []),
    ...(validator_options.locale === undefined || validator_options.locale === FpLocale.En
      ? []
      : [`locale: FpLocale.${validator_options.locale.charAt(0).toUpperCase()}${validator_options.locale.slice(1)}`])
  ];
  return optionParts.length > 0 ? `{${optionParts.join(', ')}}` : '';
}

function describeCaseOptions(match_case: MatchCase): string {
  return [
    ...(match_case.options.ignoreCase === true ? ['ignore case'] : []),
    ...(match_case.options.ignoreWhitespace === true ? ['ignore whitespace'] : [])
  ].join(', ');
}

function toText(case_value: MatchCase['value']): string {
  return isString(case_value) ? case_value : '';
}

function toCaseRow(match_case: MatchCase): ValidatorCaseRow {
  return {
    description: match_case.description,
    value: `${JSON.stringify(match_case.value)} repeats ${JSON.stringify(match_case.otherValue)}`,
    options: describeCaseOptions(match_case),
    isValid: match_case.isValid,
    isTextValue: !Number.isFinite(match_case.value) && !Number.isFinite(match_case.otherValue)
  };
}

@Component({
  selector: 'fp-match-page',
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
    MatchApi,
    ReactiveLiveField,
    SignalLiveField
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: '../../validator-page/validator-page.scss',
  templateUrl: './match-page.html'
})
export class MatchPage {
  protected readonly importReactive = MATCH_IMPORT_REACTIVE;
  protected readonly importSignals = MATCH_IMPORT_SIGNALS;
  protected readonly errorExample = MATCH_ERROR_EXAMPLE;
  protected readonly subjectOptions = SUBJECT_OPTIONS;
  protected readonly caseRows = MATCH_CASES.map((match_case) => toCaseRow(match_case));

  protected readonly reactiveForm = new FormGroup({
    password: new FormControl('', {nonNullable: true}),
    passwordConfirmation: new FormControl('', {nonNullable: true})
  });

  protected readonly signalModel = signal({password: '', passwordConfirmation: ''});

  protected readonly subject = signal<FpMatchSubject>(FpMatchSubject.Password);
  protected readonly ignoreCase = signal(false);
  protected readonly ignoreWhitespace = signal(false);
  protected readonly locale = signal<FpLocale>(FpLocale.En);

  protected readonly validatorOptions = computed<FpMatchOptions>(() => ({
    subject: this.subject(),
    ignoreCase: this.ignoreCase(),
    ignoreWhitespace: this.ignoreWhitespace(),
    locale: this.locale()
  }));

  protected readonly signalForm = form(this.signalModel, (schema_path) => {
    fpSignalMatch(schema_path.passwordConfirmation, schema_path.password, () => this.validatorOptions());
  });

  protected readonly reactiveCode = computed(() => {
    const optionsText = describeOptions(this.validatorOptions());
    return [
      'import {FormControl, FormGroup} from \'@angular/forms\';',
      'import {FpLocale, FpMatchSubject, fpMatch} from \'ngx-formpulse\';',
      '',
      'const signUpForm = new FormGroup({',
      '  password: new FormControl(\'\'),',
      `  passwordConfirmation: new FormControl('', [fpMatch(${optionsText === '' ? '\'password\'' : `'password', ${optionsText}`})])`,
      '});'
    ].join('\n');
  });

  protected readonly signalCode = computed(() => {
    const optionsText = describeOptions(this.validatorOptions());
    return [
      'import {form} from \'@angular/forms/signals\';',
      'import {FpLocale, FpMatchSubject} from \'ngx-formpulse\';',
      'import {fpMatch} from \'ngx-formpulse/signals\';',
      '',
      'const signUpForm = form(model, (path) => {',
      `  fpMatch(path.passwordConfirmation, path.password${optionsText === '' ? '' : `, ${optionsText}`});`,
      '});'
    ].join('\n');
  });

  constructor() {
    effect(() => {
      const confirmationControl = this.reactiveForm.controls.passwordConfirmation;
      confirmationControl.setValidators(fpMatch('password', this.validatorOptions()));
      confirmationControl.updateValueAndValidity();
    });
  }

  protected applyCase(case_index: number): void {
    const matchCase = MATCH_CASES[case_index];
    if (matchCase === undefined) {
      return;
    }
    const password = toText(matchCase.otherValue);
    const passwordConfirmation = toText(matchCase.value);
    this.ignoreCase.set(matchCase.options.ignoreCase ?? false);
    this.ignoreWhitespace.set(matchCase.options.ignoreWhitespace ?? false);
    this.reactiveForm.setValue({password, passwordConfirmation});
    this.reactiveForm.markAllAsDirty();
    this.signalModel.set({password, passwordConfirmation});
    this.signalForm.password().markAsDirty();
    this.signalForm.passwordConfirmation().markAsDirty();
  }
}
