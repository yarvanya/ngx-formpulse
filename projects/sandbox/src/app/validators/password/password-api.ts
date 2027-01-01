import {DOCUMENT} from '@angular/common';
import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {FormControl, type ValidationErrors} from '@angular/forms';
import {MatCardModule} from '@angular/material/card';
import {FpLocale, type FpPasswordOptions, fpPassword} from 'ngx-formpulse';
import {isObject, isString} from '../../utilities/core.utility';
import {ApiTable} from '../../validator-page/api-table';
import {CodeExample} from '../../validator-page/code-example';
import {FORM_PULSE_CONFIG_ROWS, MESSAGE_PRIORITY, PROVIDE_FORM_PULSE_EXAMPLE, PROVIDE_FORM_PULSE_SIGNATURE, RELATED_TYPE_ROWS} from '../../validator-page/form-pulse-documentation';
import {type ReferenceColumn, type ReferenceRow, ReferenceTable} from '../../validator-page/reference-table';
import {
  COMPARISON_COLUMNS,
  COMPARISON_ROWS,
  PASSWORD_CHECKLIST_EXAMPLE,
  PASSWORD_ERROR_EXAMPLE,
  PASSWORD_ERROR_ROWS,
  PASSWORD_IMPORT_ROWS,
  PASSWORD_MESSAGE_FORMS,
  PASSWORD_OPTION_ROWS,
  PASSWORD_PARAMETER_ROWS,
  PASSWORD_REACTIVE_SIGNATURE,
  PASSWORD_REASON_ROWS,
  PASSWORD_REQUIREMENT_ROWS,
  PASSWORD_RULES,
  PASSWORD_SIGNAL_SIGNATURE
} from './password-documentation';

const LANGUAGE_NAMES = new Intl.DisplayNames(['en'], {type: 'language'});
const SAMPLE_MIN_LENGTH = 12;
const SAMPLE_CLASS_COUNT = 2;
const SAMPLE_MAX_LENGTH = 10;
const SAMPLE_MAX_REPEATS = 3;

const REASON_SAMPLES: readonly {readonly key: string; readonly value: string; readonly options: FpPasswordOptions}[] = [
  {key: 'needs', value: 'a', options: {minLength: SAMPLE_MIN_LENGTH, minUppercase: 1, minDigits: SAMPLE_CLASS_COUNT, minSymbols: 1}},
  {key: 'maxLength', value: 'abcdefghijk', options: {maxLength: SAMPLE_MAX_LENGTH}},
  {key: 'whitespace', value: 'abc defgh', options: {allowWhitespace: false}},
  {key: 'unicode', value: 'пароль12', options: {allowUnicode: false}},
  {key: 'repeated', value: 'aaaabcde', options: {maxRepeatedCharacters: SAMPLE_MAX_REPEATS}},
  {key: 'common', value: 'password', options: {forbiddenPasswords: ['password']}},
  {key: 'format', value: '   ', options: {}}
];

const MESSAGE_COLUMNS: readonly ReferenceColumn[] = [
  {key: 'language', header: 'Language', isCode: false},
  ...REASON_SAMPLES.map((reason_sample) => ({key: reason_sample.key, header: reason_sample.key, isCode: false}))
];

const CONTENTS_LINKS: readonly {readonly label: string; readonly sectionId: string}[] = [
  {label: 'Imports', sectionId: 'api-imports'},
  {label: 'Signatures', sectionId: 'api-signatures'},
  {label: 'Rules', sectionId: 'api-rules'},
  {label: 'Reasons', sectionId: 'api-reasons'},
  {label: 'Checklist', sectionId: 'api-checklist'},
  {label: 'Comparison', sectionId: 'api-comparison'},
  {label: 'Messages', sectionId: 'api-messages'},
  {label: 'Configuration', sectionId: 'api-configuration'},
  {label: 'Types', sectionId: 'api-types'}
];

function readPasswordMessage(validation_errors: ValidationErrors | null): string {
  const passwordError: unknown = validation_errors?.['fpPassword'];
  if (!isObject(passwordError) || !('message' in passwordError)) {
    return '';
  }
  return isString(passwordError.message) ? passwordError.message : '';
}

function toMessageRow(locale: FpLocale): ReferenceRow {
  const messages = Object.fromEntries(REASON_SAMPLES.map((reason_sample) => [
    reason_sample.key,
    readPasswordMessage(fpPassword({...reason_sample.options, locale})(new FormControl(reason_sample.value)))
  ]));
  return {language: LANGUAGE_NAMES.of(locale) ?? locale, ...messages};
}

@Component({
  selector: 'fp-password-api',
  imports: [MatCardModule, ApiTable, CodeExample, ReferenceTable],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: '../../validator-page/validator-page.scss',
  templateUrl: './password-api.html'
})
export class PasswordApi {
  private readonly hostDocument = inject(DOCUMENT);

  protected readonly contentsLinks = CONTENTS_LINKS;
  protected readonly importRows = PASSWORD_IMPORT_ROWS;
  protected readonly reactiveSignature = PASSWORD_REACTIVE_SIGNATURE;
  protected readonly signalSignature = PASSWORD_SIGNAL_SIGNATURE;
  protected readonly parameterRows = PASSWORD_PARAMETER_ROWS;
  protected readonly optionRows = PASSWORD_OPTION_ROWS;
  protected readonly errorRows = PASSWORD_ERROR_ROWS;
  protected readonly requirementRows = PASSWORD_REQUIREMENT_ROWS;
  protected readonly errorExample = PASSWORD_ERROR_EXAMPLE;
  protected readonly checklistExample = PASSWORD_CHECKLIST_EXAMPLE;
  protected readonly reasonRows = PASSWORD_REASON_ROWS;
  protected readonly rules = PASSWORD_RULES;
  protected readonly comparisonColumns = COMPARISON_COLUMNS;
  protected readonly comparisonRows = COMPARISON_ROWS;
  protected readonly messagePriority = MESSAGE_PRIORITY;
  protected readonly messageForms = PASSWORD_MESSAGE_FORMS;
  protected readonly messageColumns = MESSAGE_COLUMNS;
  protected readonly messageRows = Object.values(FpLocale).map((locale) => toMessageRow(locale));
  protected readonly provideSignature = PROVIDE_FORM_PULSE_SIGNATURE;
  protected readonly provideExample = PROVIDE_FORM_PULSE_EXAMPLE;
  protected readonly configRows = FORM_PULSE_CONFIG_ROWS;
  protected readonly relatedTypeRows = RELATED_TYPE_ROWS;

  protected scrollToSection(section_id: string): void {
    this.hostDocument.getElementById(section_id)?.scrollIntoView({behavior: 'smooth', block: 'start'});
  }
}
