import type {ApiRow} from '../../validator-page/api-table';
import type {ReferenceColumn, ReferenceRow} from '../../validator-page/reference-table';

export const IBAN_IMPORT_REACTIVE = [
  'import {FormControl} from \'@angular/forms\';',
  'import {FpCountry, fpIban} from \'ngx-formpulse\';',
  '',
  'const iban = new FormControl(\'\', [fpIban()]);',
  'const ukrainianIban = new FormControl(\'\', [fpIban(FpCountry.UA)]);',
  'const payoutIban = new FormControl(\'\', [fpIban({sepa: true})]);'
].join('\n');

export const IBAN_IMPORT_SIGNALS = [
  'import {form} from \'@angular/forms/signals\';',
  'import {FpCountry} from \'ngx-formpulse\';',
  'import {fpIban} from \'ngx-formpulse/signals\';',
  '',
  'const paymentForm = form(model, (path) => {',
  '  fpIban(path.iban, [FpCountry.PL, FpCountry.DE]);',
  '  fpIban(path.payoutIban, () => model().payoutCountries);',
  '});'
].join('\n');

export const IBAN_ERROR_EXAMPLE = [
  'control.errors?.fpIban',
  '',
  '{',
  '  reason: \'length\',',
  '  country: FpCountry.UA,',
  '  length: 29,',
  '  message: \'This IBAN must have 29 characters.\'',
  '}'
].join('\n');

export const IBAN_REACTIVE_SIGNATURES = [
  'fpIban(validator_options?: FpIbanOptions): ValidatorFn',
  'fpIban(countries: FpIbanCountries, validator_options?: FpIbanOptions): ValidatorFn'
].join('\n');

export const IBAN_SIGNAL_SIGNATURES = [
  'fpIban(schema_path: SchemaPath<string | null | undefined>, validator_options?: FpIbanOptions | (() => FpIbanOptions)): void',
  'fpIban(',
  '  schema_path: SchemaPath<string | null | undefined>,',
  '  countries: FpIbanCountries | (() => FpIbanCountries),',
  '  validator_options?: FpIbanOptions | (() => FpIbanOptions)',
  '): void'
].join('\n');

export const IBAN_PARAMETER_ROWS: readonly ApiRow[] = [
  {name: 'schema_path', type: 'SchemaPath', required: 'Signal Forms only', defaultValue: '—', description: 'Field to validate.'},
  {name: 'countries', type: 'FpCountry | readonly FpCountry[] | null', required: 'No', defaultValue: 'any registry country', description: 'One country, a list of countries, or null (or an empty list) for any IBAN Registry country. In Signal Forms it can also be a function, read on every validation.'},
  {name: 'validator_options', type: 'FpIbanOptions', required: 'No', defaultValue: '{}', description: 'Locale, custom message, strict matching and the SEPA restriction. In Signal Forms it can also be a function returning them.'}
];

export const IBAN_OPTION_ROWS: readonly ApiRow[] = [
  {name: 'locale', type: 'FpLocale', required: 'No', defaultValue: 'global locale', description: 'Message language for this validator only.'},
  {name: 'message', type: 'FpMessage<FpIbanError>', required: 'No', defaultValue: 'built-in', description: 'Custom message: text or a function of the error, for example of its reason.'},
  {name: 'strict', type: 'boolean', required: 'No', defaultValue: 'false', description: 'Accept only the electronic notation: upper case, no spaces.'},
  {name: 'sepa', type: 'boolean', required: 'No', defaultValue: 'false', description: 'Accept only IBANs of the SEPA zone (41 countries and Gibraltar); combined with countries, both must hold.'}
];

export const IBAN_ERROR_ROWS: readonly ApiRow[] = [
  {name: 'reason', type: 'FpIbanErrorReason', required: 'Always', defaultValue: '—', description: 'The first check the value failed.'},
  {name: 'country', type: 'FpCountry | null', required: 'Always', defaultValue: '—', description: 'Country of the value when its code is an FpCountry member, otherwise null.'},
  {name: 'length', type: 'number | null', required: 'Always', defaultValue: '—', description: 'IBAN length of that country, otherwise null.'},
  {name: 'message', type: 'string', required: 'Always', defaultValue: '—', description: 'Resolved, localized message for the reason.'}
];

export const IBAN_REASON_ROWS: readonly ApiRow[] = [
  {name: '\'characters\'', type: 'checked first', required: 'Always', defaultValue: '—', description: 'A character other than letters, digits and spaces (strict: capital letters and digits), or a blank value.'},
  {name: '\'notation\'', type: 'then', required: 'With strict', defaultValue: '—', description: 'Spaces or lower-case letters in an otherwise well-formed IBAN: strict mode needs the electronic notation.'},
  {name: '\'country\'', type: 'then', required: 'Always', defaultValue: '—', description: 'The first two letters are not a country of the IBAN Registry.'},
  {name: '\'countryNotAllowed\'', type: 'then', required: 'With countries or sepa', defaultValue: '—', description: 'The country is outside the requested country, list or SEPA zone.'},
  {name: '\'length\'', type: 'then', required: 'Always', defaultValue: '—', description: 'The length differs from the country\'s IBAN length.'},
  {name: '\'structure\'', type: 'then', required: 'Always', defaultValue: '—', description: 'Letters and digits are not where the country\'s format expects them.'},
  {name: '\'checksum\'', type: 'checked last', required: 'Always', defaultValue: '—', description: 'The mod 97 or national check digits do not match: usually a typo.'}
];

export const IBAN_IMPORT_ROWS: readonly ApiRow[] = [
  {name: 'fpIban', type: 'ngx-formpulse', required: 'Reactive Forms', defaultValue: '—', description: 'Validator factory returning a ValidatorFn.'},
  {name: 'fpIban', type: 'ngx-formpulse/signals', required: 'Signal Forms', defaultValue: '—', description: 'Schema rule applied with validate() inside form().'},
  {name: 'FpCountry', type: 'ngx-formpulse', required: 'Optional', defaultValue: '—', description: 'ISO 3166-1 alpha-2 country codes and XK (Kosovo).'},
  {name: 'FpIbanOptions', type: 'ngx-formpulse', required: 'Both', defaultValue: '—', description: 'Options type.'},
  {name: 'FpIbanCountries', type: 'ngx-formpulse', required: 'Both', defaultValue: '—', description: 'Country, list of countries or null.'},
  {name: 'FpIbanError', type: 'ngx-formpulse', required: 'Both', defaultValue: '—', description: 'Error type.'},
  {name: 'FpIbanErrorReason', type: 'ngx-formpulse', required: 'Both', defaultValue: '—', description: 'Union of the failure reasons.'}
];

export const IBAN_RULES_TEXT = [
  'Empty values (\'\', null, undefined) are valid. A value of spaces only and a value that is not a string are invalid.',
  'Tolerant by default: whitespace (spaces, non-breaking spaces, tabs) is removed and ASCII letters are upper-cased, so the print notation and lower case pass. strict: true accepts only the electronic notation.',
  'Hyphens, dots and any other character are always invalid: they are not part of either notation.',
  'The first two letters name a country of the official IBAN Registry (89 countries); unofficial formats such as GF, RE or AX (their accounts use FR and FI IBANs) are invalid.',
  'The length equals the country\'s IBAN length, and the national part (BBAN) has the country\'s structure of letters and digits.',
  'The check digits satisfy ISO 7064 mod 97-10; for 17 countries the national check digits inside the BBAN are checked too.',
  'countries limits the value to one country or a list; sepa: true limits it to the SEPA zone.',
  'Format, not existence: the bank and the account are not looked up. The control value is never modified.'
];

export const IBAN_NOTATION_ROWS: readonly ReferenceRow[] = [
  {notation: 'Electronic', example: 'UA213223130000026007233566001', use: 'Transmission between systems', accepted: 'Always'},
  {notation: 'Print', example: 'UA21 3223 1300 0002 6007 2335 6600 1', use: 'Banking apps, statements, invoices', accepted: 'Unless strict: true'},
  {notation: 'Lower case', example: 'ua213223130000026007233566001', use: 'Typed by hand', accepted: 'Unless strict: true'},
  {notation: 'With hyphens', example: 'UA21-3223-1300-…', use: 'Not part of the standard', accepted: 'Never'}
];

export const IBAN_NOTATION_COLUMNS: readonly ReferenceColumn[] = [
  {key: 'notation', header: 'Notation', isCode: false},
  {key: 'example', header: 'Example', isCode: true},
  {key: 'use', header: 'Where it appears', isCode: false},
  {key: 'accepted', header: 'fpIban accepts it', isCode: false}
];

export const IBAN_MESSAGE_FORMS = [
  'import {fpIban} from \'ngx-formpulse\';',
  '',
  'fpIban({message: \'Check the IBAN.\'});',
  'fpIban({',
  '  message: ({reason, length}) => reason === \'length\' ? `Use ${String(length)} characters.` : \'Check the IBAN.\'',
  '});'
].join('\n');

export const COMPARISON_COLUMNS: readonly ReferenceColumn[] = [
  {key: 'library', header: 'Library', isCode: false},
  {key: 'spaces', header: 'Spaces', isCode: false},
  {key: 'lowerCase', header: 'Lower case', isCode: false},
  {key: 'countries', header: 'Countries', isCode: false},
  {key: 'nationalCheck', header: 'National check digits', isCode: false},
  {key: 'reason', header: 'Reason of failure', isCode: false}
];

export const COMPARISON_ROWS: readonly ReferenceRow[] = [
  {library: 'validator.js isIBAN', spaces: 'Stripped (also hyphens)', lowerCase: 'Accepted', countries: 'Own table; allow / deny lists', nationalCheck: 'No', reason: 'No'},
  {library: 'Symfony Iban', spaces: 'Accepted (also NBSP)', lowerCase: 'Accepted', countries: 'Registry', nationalCheck: 'No', reason: 'Several codes'},
  {library: 'iban.js', spaces: 'Stripped (any non-alphanumeric)', lowerCase: 'Accepted', countries: 'Registry and extra', nationalCheck: 'No', reason: 'No'},
  {library: 'ibantools', spaces: 'Electronic only', lowerCase: 'No', countries: '97 registry and 29 unofficial', nationalCheck: '17 countries', reason: 'Error codes'},
  {library: 'fpIban', spaces: 'Accepted; strict = electronic', lowerCase: 'Accepted; strict = upper only', countries: '89 registry; country, list or SEPA', nationalCheck: '17 countries', reason: 'reason and message'}
];

export const IBAN_DISCRIMINATION_NOTE = [
  'In the EU, a payer or payee must accept euro credit transfers and direct debits from accounts in any SEPA country',
  '(SEPA Regulation 260/2012, Article 9). Limiting euro payments to the IBANs of one country can be unlawful;',
  'use sepa: true or a list of countries where your service operates.'
].join(' ');
