import type {ApiRow} from '../../validator-page/api-table';
import type {ReferenceColumn, ReferenceRow} from '../../validator-page/reference-table';

export const MOBILE_PHONE_IMPORT_REACTIVE = [
  'import {FormControl} from \'@angular/forms\';',
  'import {fpMobilePhone} from \'ngx-formpulse\';',
  'import {fpMobilePhonePl, fpMobilePhoneUa} from \'ngx-formpulse/mobile-phones\';',
  '',
  'const phone = new FormControl(\'\', [fpMobilePhone(fpMobilePhoneUa)]);',
  'const deliveryPhone = new FormControl(\'\', [fpMobilePhone([fpMobilePhoneUa, fpMobilePhonePl])]);'
].join('\n');

export const MOBILE_PHONE_IMPORT_SIGNALS = [
  'import {form} from \'@angular/forms/signals\';',
  'import {FpPhonePrefix, FpPhoneRequirement} from \'ngx-formpulse\';',
  'import {fpMobilePhoneUa} from \'ngx-formpulse/mobile-phones\';',
  'import {fpMobilePhone} from \'ngx-formpulse/signals\';',
  '',
  'const signUpForm = form(model, (path) => {',
  '  fpMobilePhone(path.phone, fpMobilePhoneUa, {',
  '    callingCode: FpPhoneRequirement.Required,',
  '    internationalPrefixes: [FpPhonePrefix.Plus]',
  '  });',
  '});'
].join('\n');

export const MOBILE_PHONE_ERROR_EXAMPLE = [
  'control.errors?.fpMobilePhone',
  '',
  '{',
  '  reason: \'notMobile\',',
  '  country: FpCountry.UA,',
  '  example: \'+380501234567\',',
  '  message: \'This is not a mobile number.\'',
  '}'
].join('\n');

export const MOBILE_PHONE_REACTIVE_SIGNATURE = 'fpMobilePhone(rules: FpMobilePhoneRules, validator_options?: FpMobilePhoneOptions): ValidatorFn';

export const MOBILE_PHONE_SIGNAL_SIGNATURE = [
  'fpMobilePhone(',
  '  schema_path: SchemaPath<string | null | undefined>,',
  '  rules: FpMobilePhoneRules | (() => FpMobilePhoneRules),',
  '  validator_options?: FpMobilePhoneOptions | (() => FpMobilePhoneOptions)',
  '): void'
].join('\n');

export const MOBILE_PHONE_PARAMETER_ROWS: readonly ApiRow[] = [
  {name: 'schema_path', type: 'SchemaPath', required: 'Signal Forms only', defaultValue: '—', description: 'Field to validate.'},
  {name: 'rules', type: 'FpMobilePhoneRule | readonly FpMobilePhoneRule[]', required: 'Yes', defaultValue: '—', description: 'Rules of the countries you serve, from ngx-formpulse/mobile-phones (or fpMobilePhoneAll). In Signal Forms it can also be a function, read on every validation.'},
  {name: 'validator_options', type: 'FpMobilePhoneOptions', required: 'No', defaultValue: '{}', description: 'Locale, custom message and how the number may be written. In Signal Forms it can also be a function returning them.'}
];

export const MOBILE_PHONE_OPTION_ROWS: readonly ApiRow[] = [
  {name: 'locale', type: 'FpLocale', required: 'No', defaultValue: 'global locale', description: 'Message language for this validator only.'},
  {name: 'message', type: 'FpMessage<FpMobilePhoneError>', required: 'No', defaultValue: 'built-in', description: 'Custom message: text or a function of the error, for example of its reason.'},
  {name: 'callingCode', type: 'FpPhoneRequirement', required: 'No', defaultValue: 'Optional', description: 'The country calling code (+380): Required, Optional or Forbidden. Without it, exactly one country rule must be passed.'},
  {name: 'internationalPrefixes', type: 'readonly FpPhonePrefix[]', required: 'No', defaultValue: 'Plus, DoubleZero, None', description: 'How the calling code may start: Plus (+380), DoubleZero (00380), None (380).'},
  {name: 'separators', type: 'readonly FpPhoneSeparator[]', required: 'No', defaultValue: 'Space, Hyphen, Dot', description: 'Separators allowed between digits; [] allows digits only.'},
  {name: 'parentheses', type: 'boolean', required: 'No', defaultValue: 'true', description: 'Whether parentheses such as (050) are allowed.'},
  {name: 'nationalPrefix', type: 'FpPhoneRequirement', required: 'No', defaultValue: 'Optional', description: 'The national prefix of a number without the calling code (0 in 050 …): Required, Optional or Forbidden.'}
];

export const MOBILE_PHONE_ERROR_ROWS: readonly ApiRow[] = [
  {name: 'reason', type: 'FpMobilePhoneErrorReason', required: 'Always', defaultValue: '—', description: 'The first check the value failed.'},
  {name: 'country', type: 'FpCountry | null', required: 'Always', defaultValue: '—', description: 'Country of the value when the passed rules identify one, otherwise null.'},
  {name: 'example', type: 'string | null', required: 'Always', defaultValue: '—', description: 'Example mobile number of that country written the way the options allow, otherwise null.'},
  {name: 'message', type: 'string', required: 'Always', defaultValue: '—', description: 'Resolved, localized message for the reason.'}
];

export const MOBILE_PHONE_REASON_ROWS: readonly ApiRow[] = [
  {name: '\'characters\'', type: 'checked first', required: 'Always', defaultValue: '—', description: 'A character other than digits, a leading +, spaces, hyphens, dots and parentheses, or a blank value.'},
  {name: '\'separator\'', type: 'then', required: 'With separators', defaultValue: '—', description: 'A space, hyphen or dot that separators does not allow.'},
  {name: '\'parentheses\'', type: 'then', required: 'With parentheses: false', defaultValue: '—', description: 'Parentheses while they are not allowed.'},
  {name: '\'callingCode\'', type: 'then', required: 'Always', defaultValue: '—', description: 'The calling code is missing although required (or several countries are passed), or present although forbidden.'},
  {name: '\'internationalPrefix\'', type: 'then', required: 'With internationalPrefixes', defaultValue: '—', description: 'The calling code starts with +, 00 or nothing, which internationalPrefixes does not allow.'},
  {name: '\'nationalPrefix\'', type: 'then', required: 'With nationalPrefix', defaultValue: '—', description: 'The national prefix is missing although required, or present although forbidden.'},
  {name: '\'country\'', type: 'then', required: 'Always', defaultValue: '—', description: 'The calling code belongs to none of the passed countries.'},
  {name: '\'length\'', type: 'then', required: 'Always', defaultValue: '—', description: 'A wrong number of digits for the country.'},
  {name: '\'notMobile\'', type: 'checked last', required: 'Always', defaultValue: '—', description: 'The right number of digits, but not a mobile range (for example a landline).'}
];

export const MOBILE_PHONE_FORMAT_COLUMNS: readonly ReferenceColumn[] = [
  {key: 'goal', header: 'Goal', isCode: false},
  {key: 'options', header: 'Options', isCode: true},
  {key: 'accepted', header: 'Accepted', isCode: true}
];

export const MOBILE_PHONE_FORMAT_ROWS: readonly ReferenceRow[] = [
  {goal: 'Any way of writing (default)', options: '{}', accepted: '+380 50 123 45 67, +38 (050) 123-45-67, 00380…, 050 123 45 67'},
  {goal: 'E.164 only', options: '{callingCode: Required, internationalPrefixes: [Plus], separators: [], parentheses: false}', accepted: '+380501234567'},
  {goal: 'With + and spaces, no dots', options: '{internationalPrefixes: [Plus], separators: [Space]}', accepted: '+380 50 123 45 67, 050 123 45 67'},
  {goal: 'Domestic numbers only', options: '{callingCode: Forbidden}', accepted: '050 123 45 67, 050-123-45-67'},
  {goal: 'Domestic, with the leading 0', options: '{callingCode: Forbidden, nationalPrefix: Required}', accepted: '050 123 45 67'}
];

export const MOBILE_PHONE_RULES_TEXT = [
  'Empty values (\'\', null, undefined) are valid. A value of spaces only and a value that is not a string are invalid.',
  'Only mobile numbers of the passed countries are valid; landlines are invalid.',
  'Where a country does not separate mobile from landline numbers (North American Numbering Plan: US, CA and others), any valid number of the shared range is accepted.',
  'Every way of writing the number is allowed by default; callingCode, internationalPrefixes, separators, parentheses and nationalPrefix narrow it.',
  'The error example is written the way the options allow, so the hint always shows a format that passes.',
  'The rules come from Google libphonenumber, one export per country, so only the countries you pass reach your bundle.',
  'Format, not existence: no SMS and no carrier lookup. The control value is never modified.'
];

export const MOBILE_PHONE_SIZE_TEXT = [
  'Each country rule lists the mobile ranges of that country: most rules are a few dozen characters, while Argentina, Uzbekistan, India and the United States list hundreds of operator or area codes.',
  'Pass only the countries you serve: core, fpMobilePhone and the Ukrainian rule are about 3 KB gzip; fpMobilePhoneAll (every country) adds about 11 KB.',
  'For comparison, libphonenumber-js with its mobile metadata is about 43 KB gzip.'
];

export const MOBILE_PHONE_MESSAGE_FORMS = [
  'import {fpMobilePhone} from \'ngx-formpulse\';',
  '',
  'fpMobilePhone(fpMobilePhoneUa, {message: \'Enter your mobile number.\'});',
  'fpMobilePhone(fpMobilePhoneUa, {',
  '  message: ({reason, example}) => reason === \'notMobile\' ? \'Use a mobile, not a landline.\' : `Use ${example ?? \'a mobile number\'}.`',
  '});'
].join('\n');

export const COMPARISON_COLUMNS: readonly ReferenceColumn[] = [
  {key: 'library', header: 'Library', isCode: false},
  {key: 'data', header: 'Rules', isCode: false},
  {key: 'landlines', header: 'Landlines', isCode: false},
  {key: 'size', header: 'Bundle (gzip)', isCode: false},
  {key: 'reason', header: 'Reason of failure', isCode: false}
];

export const COMPARISON_ROWS: readonly ReferenceRow[] = [
  {library: 'validator.js isMobilePhone', data: 'Hand-written regex per locale', landlines: 'Sometimes accepted', size: 'All locales', reason: 'No'},
  {library: 'libphonenumber-js (mobile)', data: 'Google, full mobile', landlines: 'Rejected', size: 'About 43 KB', reason: 'Parse errors'},
  {library: 'fpMobilePhone', data: 'Google, mobile, per country', landlines: 'Rejected', size: 'About 3 KB for one country', reason: 'reason and message'}
];
