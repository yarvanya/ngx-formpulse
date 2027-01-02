import type {ApiRow} from '../../validator-page/api-table';
import type {ReferenceColumn, ReferenceRow} from '../../validator-page/reference-table';

export const MATCH_IMPORT_REACTIVE = [
  'import {FormControl, FormGroup} from \'@angular/forms\';',
  'import {FpMatchSubject, fpMatch, fpPassword} from \'ngx-formpulse\';',
  '',
  'const signUpForm = new FormGroup({',
  '  password: new FormControl(\'\', [fpPassword()]),',
  '  passwordConfirmation: new FormControl(\'\', [fpMatch(\'password\', {subject: FpMatchSubject.Password})])',
  '});'
].join('\n');

export const MATCH_IMPORT_SIGNALS = [
  'import {form} from \'@angular/forms/signals\';',
  'import {FpMatchSubject} from \'ngx-formpulse\';',
  'import {fpMatch} from \'ngx-formpulse/signals\';',
  '',
  'const signUpForm = form(model, (path) => {',
  '  fpMatch(path.passwordConfirmation, path.password, {subject: FpMatchSubject.Password});',
  '  fpMatch(path.emailConfirmation, path.email, {subject: FpMatchSubject.Email, ignoreCase: true});',
  '});'
].join('\n');

export const MATCH_ERROR_EXAMPLE = [
  'signUpForm.controls.passwordConfirmation.errors?.fpMatch',
  '',
  '{',
  '  subject: \'password\',',
  '  message: \'The passwords do not match.\'',
  '}'
].join('\n');

export const MATCH_REACTIVE_SIGNATURE = 'fpMatch(other_field: string | AbstractControl, validator_options?: FpMatchOptions): ValidatorFn';

export const MATCH_SIGNAL_SIGNATURE = [
  'fpMatch(',
  '  schema_path: SchemaPath<TValue>,',
  '  other_path: SchemaPath<TOtherValue>,',
  '  validator_options?: FpMatchOptions | (() => FpMatchOptions)',
  '): void'
].join('\n');

export const MATCH_PARAMETER_ROWS: readonly ApiRow[] = [
  {name: 'other_field', type: 'string | AbstractControl', required: 'Reactive Forms', defaultValue: '—', description: 'Name or path of the original control in the same form group, or the original control itself.'},
  {name: 'schema_path', type: 'SchemaPath', required: 'Signal Forms', defaultValue: '—', description: 'Repeat field to validate.'},
  {name: 'other_path', type: 'SchemaPath', required: 'Signal Forms', defaultValue: '—', description: 'Original field to compare with.'},
  {name: 'validator_options', type: 'FpMatchOptions', required: 'No', defaultValue: '{}', description: 'Kind of field for the message, case and whitespace comparison, locale and custom message. In Signal Forms it can also be a function returning them, read on every validation.'}
];

export const MATCH_OPTION_ROWS: readonly ApiRow[] = [
  {name: 'subject', type: 'FpMatchSubject', required: 'No', defaultValue: 'Value', description: 'Kind of field; selects the message: passwords, email addresses or values.'},
  {name: 'ignoreCase', type: 'boolean', required: 'No', defaultValue: 'false', description: 'Compare without letter case, for example for email addresses.'},
  {name: 'ignoreWhitespace', type: 'boolean', required: 'No', defaultValue: 'false', description: 'Remove every whitespace character from both values before comparing, for example for codes typed in groups.'},
  {name: 'locale', type: 'FpLocale', required: 'No', defaultValue: 'global locale', description: 'Message language for this validator only.'},
  {name: 'message', type: 'FpMessage<FpMatchError>', required: 'No', defaultValue: 'built-in', description: 'Custom message: text with {subject} or a function of the error.'}
];

export const MATCH_ERROR_ROWS: readonly ApiRow[] = [
  {name: 'subject', type: 'FpMatchSubject', required: 'Always', defaultValue: '—', description: 'The kind of field from the options.'},
  {name: 'message', type: 'string', required: 'Always', defaultValue: '—', description: 'Resolved, localized message for the subject.'}
];

export const MATCH_SUBJECT_ROWS: readonly ApiRow[] = [
  {name: 'FpMatchSubject.Password', type: '\'password\'', required: 'Optional', defaultValue: '—', description: 'Repeat password: "The passwords do not match."'},
  {name: 'FpMatchSubject.Email', type: '\'email\'', required: 'Optional', defaultValue: '—', description: 'Repeat email: "The email addresses do not match."'},
  {name: 'FpMatchSubject.Value', type: '\'value\'', required: 'Default', defaultValue: '—', description: 'Any other field: "The values do not match."'}
];

export const MATCH_IMPORT_ROWS: readonly ApiRow[] = [
  {name: 'fpMatch', type: 'ngx-formpulse', required: 'Reactive Forms', defaultValue: '—', description: 'Validator factory returning a ValidatorFn for the repeat control.'},
  {name: 'fpMatch', type: 'ngx-formpulse/signals', required: 'Signal Forms', defaultValue: '—', description: 'Schema rule applied with validate() inside form().'},
  {name: 'FpMatchSubject', type: 'ngx-formpulse', required: 'Optional', defaultValue: '—', description: 'Value set of the kinds of field.'},
  {name: 'FpMatchOptions', type: 'ngx-formpulse', required: 'Both', defaultValue: '—', description: 'Options type.'},
  {name: 'FpMatchError', type: 'ngx-formpulse', required: 'Both', defaultValue: '—', description: 'Error type.'}
];

export const MATCH_RULES = [
  'The validator sits on the repeat field and reports the error there, so it shows under that field without a custom error state matcher. The original field stays free of this error.',
  'Empty values of the repeat field (\'\', null, undefined) are valid; use fpRequired to require them. A filled repeat of an empty original field is invalid.',
  'Strings are compared exactly: letter case, spaces and the Unicode form matter. The values are never trimmed or changed.',
  'ignoreCase: true compares without letter case (after Unicode NFC normalization, so STRASSE matches straße; the Turkish dotted İ stays distinct). ignoreWhitespace: true removes every Unicode whitespace character from both values first; zero-width characters are not whitespace and stay.',
  'Values that are not both strings match only when they are the same value, e.g. the number 42 and the number 42, but not the text "42".',
  'Reactive Forms: the original control is found by name or path in the form group of the repeat control, or passed directly. The repeat control is validated again when the original control changes or is replaced with setControl or addControl. After changes with emitEvent: false, call updateValueAndValidity() on the repeat control.',
  'Removing the validator or removing the repeat control from its group stops watching the original control, so nothing leaks.',
  'A name that does not resolve to a control, or that resolves to the repeat control itself, warns once in development mode, and the value is valid.',
  'Signal Forms: the original value is read with valueOf, so the error follows the original field as it changes.'
];

export const MATCH_MESSAGE_FORMS = [
  'import {FpMatchSubject, fpMatch} from \'ngx-formpulse\';',
  '',
  'fpMatch(\'password\', {message: \'Repeat the same password.\'});',
  'fpMatch(\'email\', {subject: FpMatchSubject.Email, message: \'Check the {subject}.\'});'
].join('\n');

export const COMPARISON_COLUMNS: readonly ReferenceColumn[] = [
  {key: 'rule', header: 'Rule', isCode: false},
  {key: 'angular', header: 'Angular docs', isCode: false},
  {key: 'zod', header: 'Zod refine()', isCode: false},
  {key: 'yup', header: 'Yup oneOf([ref()])', isCode: false},
  {key: 'validatorJs', header: 'validator.js equals', isCode: false},
  {key: 'formPulse', header: 'fpMatch', isCode: false}
];

export const COMPARISON_ROWS: readonly ReferenceRow[] = [
  {rule: 'Where it is declared', angular: 'Group validator', zod: 'On the object', yup: 'On the field', validatorJs: 'Function call', formPulse: 'On the repeat field'},
  {rule: 'Error under the repeat field', angular: 'Needs an error state matcher', zod: 'With path', yup: 'Yes', validatorJs: '—', formPulse: 'Yes'},
  {rule: 'Checked again when the original changes', angular: 'Yes, the group runs', zod: 'On the next parse', yup: 'On form validation', validatorJs: '—', formPulse: 'Yes, automatically'},
  {rule: 'Empty repeat', angular: 'Up to you', zod: 'Up to you', yup: 'Valid', validatorJs: '—', formPulse: 'Valid; fpRequired for required'},
  {rule: 'Ignore letter case or spaces', angular: 'No', zod: 'Manual', yup: 'No', validatorJs: 'No', formPulse: 'ignoreCase, ignoreWhitespace'},
  {rule: 'Message by kind of field', angular: 'No', zod: 'Custom', yup: 'Custom', validatorJs: '—', formPulse: 'Passwords, emails, values; 7 languages'}
];

export const MATCH_SOURCES: readonly {readonly name: string; readonly url: string; readonly topic: string}[] = [
  {name: 'Angular: cross-field validation', url: 'https://angular.dev/guide/forms/form-validation#cross-field-validation', topic: 'group validators in Reactive Forms'},
  {name: 'Angular: Signal Forms validation', url: 'https://angular.dev/guide/forms/signals/validation', topic: 'valueOf in validate()'},
  {name: 'Zod: refine', url: 'https://zod.dev/api#refinements', topic: 'password confirmation with path'},
  {name: 'Yup: ref', url: 'https://github.com/jquense/yup#refpath-string-options--contextprefix-string--ref', topic: 'oneOf with a reference'}
];
