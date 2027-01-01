import type {ApiRow} from '../../validator-page/api-table';

export const POST_CODE_IMPORT_REACTIVE = [
  'import {FormControl} from \'@angular/forms\';',
  'import {FpCountry, fpPostCode} from \'ngx-formpulse\';',
  '',
  'const postCode = new FormControl(\'\', [fpPostCode(FpCountry.UA)]);'
].join('\n');

export const POST_CODE_IMPORT_SIGNALS = [
  'import {form} from \'@angular/forms/signals\';',
  'import {FpCountry} from \'ngx-formpulse\';',
  'import {fpPostCode} from \'ngx-formpulse/signals\';',
  '',
  'const addressForm = form(model, (path) => {',
  '  fpPostCode(path.postCode, FpCountry.UA);',
  '});'
].join('\n');

export const POST_CODE_ERROR_EXAMPLE = [
  'control.errors?.fpPostCode',
  '',
  '{',
  '  country: FpCountry.UA,',
  '  examples: [\'15432\', \'01055\', \'01001\'],',
  '  message: \'Enter a valid postal code, e.g. 15432.\'',
  '}'
].join('\n');

export const POST_CODE_REACTIVE_SIGNATURES = [
  'fpPostCode(validator_options?: FpPostCodeOptions): ValidatorFn',
  'fpPostCode(country: FpCountry | null, validator_options?: FpPostCodeOptions): ValidatorFn'
].join('\n');

export const POST_CODE_SIGNAL_SIGNATURES = [
  'fpPostCode(schema_path: SchemaPath<string | null | undefined>, validator_options?: FpPostCodeOptions | (() => FpPostCodeOptions)): void',
  'fpPostCode(',
  '  schema_path: SchemaPath<string | null | undefined>,',
  '  country: FpCountry | null | (() => FpCountry | null),',
  '  validator_options?: FpPostCodeOptions | (() => FpPostCodeOptions)',
  '): void'
].join('\n');

export const POST_CODE_PARAMETER_ROWS: readonly ApiRow[] = [
  {name: 'schema_path', type: 'SchemaPath', required: 'Signal Forms only', defaultValue: '—', description: 'Field to validate.'},
  {name: 'country', type: 'FpCountry | null', required: 'No', defaultValue: 'any country', description: 'Country whose format the value must match; null or no country means any supported country. In Signal Forms it can also be a function such as () => model().country, read on every validation.'},
  {name: 'validator_options', type: 'FpPostCodeOptions', required: 'No', defaultValue: '{}', description: 'Locale, custom message and strict matching. In Signal Forms it can also be a function returning them.'}
];

export const POST_CODE_OPTION_ROWS: readonly ApiRow[] = [
  {name: 'locale', type: 'FpLocale', required: 'No', defaultValue: 'global locale', description: 'Message language for this validator only.'},
  {name: 'message', type: 'FpMessage<FpPostCodeError>', required: 'No', defaultValue: 'built-in', description: 'Custom message: text, a {parameterName} template or a function of the error.'},
  {name: 'strict', type: 'boolean', required: 'No', defaultValue: 'false', description: 'Match exactly as entered; by default surrounding spaces and letter case are ignored.'}
];

export const POST_CODE_ERROR_ROWS: readonly ApiRow[] = [
  {name: 'country', type: 'FpCountry | null', required: 'Always', defaultValue: '—', description: 'Country the value was checked against; null in any-country mode.'},
  {name: 'examples', type: 'readonly string[]', required: 'Always', defaultValue: '—', description: 'Example postal codes of that country; empty in any-country mode.'},
  {name: 'message', type: 'string', required: 'Always', defaultValue: '—', description: 'Resolved, localized message.'}
];

export const POST_CODE_IMPORT_ROWS: readonly ApiRow[] = [
  {name: 'fpPostCode', type: 'ngx-formpulse', required: 'Reactive Forms', defaultValue: '—', description: 'Validator factory returning a ValidatorFn.'},
  {name: 'fpPostCode', type: 'ngx-formpulse/signals', required: 'Signal Forms', defaultValue: '—', description: 'Schema rule applied with validate() inside form().'},
  {name: 'FpCountry', type: 'ngx-formpulse', required: 'Both', defaultValue: '—', description: 'ISO 3166-1 alpha-2 country codes and XK (Kosovo).'},
  {name: 'FpLocale', type: 'ngx-formpulse', required: 'Both', defaultValue: '—', description: 'Message languages.'},
  {name: 'FpPostCodeOptions', type: 'ngx-formpulse', required: 'Both', defaultValue: '—', description: 'Options type.'},
  {name: 'FpPostCodeError', type: 'ngx-formpulse', required: 'Both', defaultValue: '—', description: 'Error type.'},
  {name: 'provideFormPulse', type: 'ngx-formpulse', required: 'Optional', defaultValue: '—', description: 'Application-wide locale, locale packs and message overrides.'},
  {name: 'fpLocaleUk … fpLocaleFr', type: 'ngx-formpulse/locales/<code>', required: 'Optional', defaultValue: '—', description: 'Locale packs; only imported packs reach the bundle.'}
];

export const POST_CODE_BEHAVIOUR = [
  'Empty values (\'\', null, undefined) are valid.',
  'A string that is blank after trimming (spaces, non-breaking spaces) is invalid for every country and in any-country mode.',
  'A value that is not a string is invalid.',
  'Tolerant by default: surrounding spaces are trimmed and ASCII letters are upper-cased before matching; strict: true matches exactly as entered.',
  'With a country, the value must match that country\'s pattern; a country without postal codes accepts any other value.',
  'Without a country (or with null), the value must match the pattern of at least one supported country.',
  'In Signal Forms the country and the options can be functions, read on every validation, so the rule follows another field of the form.',
  'The control value is never modified, and the validator never throws.'
];

export const POST_CODE_MESSAGE_FORMS = [
  'import {FpCountry, type FpPostCodeError, fpPostCode} from \'ngx-formpulse\';',
  '',
  'fpPostCode(FpCountry.UA, {message: \'Check the postal code.\'});',
  'fpPostCode(FpCountry.UA, {message: \'Expected something like {examples}.\'});',
  'fpPostCode(FpCountry.UA, {',
  '  message: (error_parameters) => `Use ${error_parameters.examples[0] ?? \'a valid code\'} format.`',
  '});'
].join('\n');
