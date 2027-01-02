import type {ApiRow} from '../../validator-page/api-table';
import type {ReferenceColumn, ReferenceRow} from '../../validator-page/reference-table';

export interface StandardLink {
  readonly name: string;
  readonly url: string;
  readonly topic: string;
}

export const PASSWORD_IMPORT_REACTIVE = [
  'import {FormControl} from \'@angular/forms\';',
  'import {fpPassword} from \'ngx-formpulse\';',
  'import {fpCommonPasswords} from \'ngx-formpulse/common-passwords\';',
  '',
  'const password = new FormControl(\'\', [fpPassword()]);',
  'const strictPassword = new FormControl(\'\', [fpPassword({minLength: 12, minDigits: 1, minSymbols: 1})]);',
  'const safePassword = new FormControl(\'\', [fpPassword({forbiddenPasswords: fpCommonPasswords})]);'
].join('\n');

export const PASSWORD_IMPORT_SIGNALS = [
  'import {form} from \'@angular/forms/signals\';',
  'import {fpCommonPasswords} from \'ngx-formpulse/common-passwords\';',
  'import {fpPassword} from \'ngx-formpulse/signals\';',
  '',
  'const signUpForm = form(model, (path) => {',
  '  fpPassword(path.password, {forbiddenPasswords: fpCommonPasswords});',
  '});'
].join('\n');

export const PASSWORD_ERROR_EXAMPLE = [
  'control.errors?.fpPassword',
  '',
  '{',
  '  reasons: [\'minLength\', \'digit\', \'common\'],',
  '  requirements: {minLength: 8, maxLength: 64, minLowercase: 0, minUppercase: 0, minDigits: 1, minSymbols: 0, maxRepeatedCharacters: null},',
  '  message: \'Use at least 8 characters and 1 digit. This password is too common. Choose another one.\'',
  '}'
].join('\n');

export const PASSWORD_CHECKLIST_EXAMPLE = [
  'const passwordError = control.errors?.[\'fpPassword\'] as FpPasswordError | undefined;',
  'const isLongEnough = !passwordError?.reasons.includes(\'minLength\');',
  'const hasDigit = !passwordError?.reasons.includes(\'digit\');'
].join('\n');

export const PASSWORD_REACTIVE_SIGNATURE = 'fpPassword(validator_options?: FpPasswordOptions): ValidatorFn';

export const PASSWORD_SIGNAL_SIGNATURE = [
  'fpPassword(',
  '  schema_path: SchemaPath<string | null | undefined>,',
  '  validator_options?: FpPasswordOptions | (() => FpPasswordOptions)',
  '): void'
].join('\n');

export const PASSWORD_PARAMETER_ROWS: readonly ApiRow[] = [
  {name: 'schema_path', type: 'SchemaPath', required: 'Signal Forms only', defaultValue: '—', description: 'Field to validate.'},
  {name: 'validator_options', type: 'FpPasswordOptions', required: 'No', defaultValue: '{}', description: 'Length, character classes, allowed characters, repetition, forbidden passwords, locale and custom message. In Signal Forms it can also be a function returning them, read on every validation.'}
];

export const PASSWORD_OPTION_ROWS: readonly ApiRow[] = [
  {name: 'minLength', type: 'number', required: 'No', defaultValue: '8', description: 'The fewest characters, counted in Unicode code points. NIST asks for 15 when the password is the only factor.'},
  {name: 'maxLength', type: 'number', required: 'No', defaultValue: '64', description: 'The most characters. A minLength above maxLength warns in development.'},
  {name: 'minLowercase', type: 'number', required: 'No', defaultValue: '0', description: 'The fewest lowercase letters of any script.'},
  {name: 'minUppercase', type: 'number', required: 'No', defaultValue: '0', description: 'The fewest uppercase letters of any script.'},
  {name: 'minDigits', type: 'number', required: 'No', defaultValue: '0', description: 'The fewest digits.'},
  {name: 'minSymbols', type: 'number', required: 'No', defaultValue: '0', description: 'The fewest symbols: characters that are not letters, digits, whitespace or invisible characters.'},
  {name: 'allowWhitespace', type: 'boolean', required: 'No', defaultValue: 'true', description: 'Accept spaces and other whitespace, as passphrases need.'},
  {name: 'allowUnicode', type: 'boolean', required: 'No', defaultValue: 'true', description: 'Accept characters outside printable ASCII, such as Cyrillic letters and emoji.'},
  {name: 'maxRepeatedCharacters', type: 'number', required: 'No', defaultValue: 'not limited', description: 'The longest run of one character, a whole number of 1 or more (3 accepts aaa).'},
  {name: 'forbiddenPasswords', type: 'readonly string[]', required: 'No', defaultValue: '[]', description: 'Passwords that are not accepted, compared with the whole value without letter case, for example fpCommonPasswords.'},
  {name: 'locale', type: 'FpLocale', required: 'No', defaultValue: 'global locale', description: 'Message language for this validator only.'},
  {name: 'message', type: 'FpMessage<FpPasswordError>', required: 'No', defaultValue: 'built-in', description: 'Custom message: text or a function of the error, for example of its reasons.'}
];

export const PASSWORD_ERROR_ROWS: readonly ApiRow[] = [
  {name: 'reasons', type: 'readonly FpPasswordErrorReason[]', required: 'Always', defaultValue: '—', description: 'Every failed rule, in the order of the Reasons table.'},
  {name: 'requirements', type: 'FpPasswordRequirements', required: 'Always', defaultValue: '—', description: 'The resolved rules, to build a message or a checklist.'},
  {name: 'message', type: 'string', required: 'Always', defaultValue: '—', description: 'Resolved, localized message listing what to fix.'}
];

export const PASSWORD_REQUIREMENT_ROWS: readonly ApiRow[] = [
  {name: 'minLength', type: 'number', required: 'Always', defaultValue: '8', description: 'The fewest characters.'},
  {name: 'maxLength', type: 'number', required: 'Always', defaultValue: '64', description: 'The most characters.'},
  {name: 'minLowercase, minUppercase, minDigits, minSymbols', type: 'number', required: 'Always', defaultValue: '0', description: 'The fewest characters of each class; 0 when the class is not required.'},
  {name: 'maxRepeatedCharacters', type: 'number | null', required: 'Always', defaultValue: 'null', description: 'The most repeats in a row; null when not limited.'}
];

export const PASSWORD_REASON_ROWS: readonly ApiRow[] = [
  {name: '\'format\'', type: 'alone', required: 'Always', defaultValue: '—', description: 'The value is not text or has only whitespace.'},
  {name: '\'minLength\'', type: 'need', required: 'Always', defaultValue: '—', description: 'Fewer characters than minLength.'},
  {name: '\'lowercase\'', type: 'need', required: 'minLowercase > 0', defaultValue: '—', description: 'Fewer lowercase letters than minLowercase.'},
  {name: '\'uppercase\'', type: 'need', required: 'minUppercase > 0', defaultValue: '—', description: 'Fewer uppercase letters than minUppercase.'},
  {name: '\'digit\'', type: 'need', required: 'minDigits > 0', defaultValue: '—', description: 'Fewer digits than minDigits.'},
  {name: '\'symbol\'', type: 'need', required: 'minSymbols > 0', defaultValue: '—', description: 'Fewer symbols than minSymbols.'},
  {name: '\'maxLength\'', type: 'sentence', required: 'Always', defaultValue: '—', description: 'More characters than maxLength.'},
  {name: '\'whitespace\'', type: 'sentence', required: 'allowWhitespace: false', defaultValue: '—', description: 'A space or other whitespace character.'},
  {name: '\'unicode\'', type: 'sentence', required: 'allowUnicode: false', defaultValue: '—', description: 'A character outside printable ASCII.'},
  {name: '\'repeated\'', type: 'sentence', required: 'maxRepeatedCharacters', defaultValue: '—', description: 'A character repeats in a row more times than allowed.'},
  {name: '\'common\'', type: 'sentence', required: 'forbiddenPasswords', defaultValue: '—', description: 'The password is in the forbidden list.'}
];

export const PASSWORD_IMPORT_ROWS: readonly ApiRow[] = [
  {name: 'fpPassword', type: 'ngx-formpulse', required: 'Reactive Forms', defaultValue: '—', description: 'Validator factory returning a ValidatorFn.'},
  {name: 'fpPassword', type: 'ngx-formpulse/signals', required: 'Signal Forms', defaultValue: '—', description: 'Schema rule applied with validate() inside form().'},
  {name: 'fpCommonPasswords', type: 'ngx-formpulse/common-passwords', required: 'Optional', defaultValue: '—', description: 'The 999 most common passwords for forbiddenPasswords; bundled only when imported.'},
  {name: 'FpPasswordOptions', type: 'ngx-formpulse', required: 'Both', defaultValue: '—', description: 'Options type.'},
  {name: 'FpPasswordError', type: 'ngx-formpulse', required: 'Both', defaultValue: '—', description: 'Error type.'},
  {name: 'FpPasswordErrorReason', type: 'ngx-formpulse', required: 'Both', defaultValue: '—', description: 'Union of the failure reasons.'},
  {name: 'FpPasswordRequirements', type: 'ngx-formpulse', required: 'Both', defaultValue: '—', description: 'Resolved rules reported in the error.'}
];

export const PASSWORD_RULES = [
  'Empty values (\'\', null, undefined) are valid; use fpRequired for a required field. A value of only whitespace or invisible characters, a value with a broken Unicode character (a lone surrogate) and a value that is not text are invalid with the single reason format.',
  'The value is checked exactly as entered and never trimmed or modified: spaces are part of a password.',
  'Length counts Unicode code points after NFC normalization: 8 to 64 characters by default. Counts are whole numbers; an invalid count warns in development and uses the default.',
  'Character classes are off by default; minLowercase, minUppercase, minDigits and minSymbols require counts. Letters of any script count.',
  'allowWhitespace: false forbids spaces and other whitespace; allowUnicode: false allows only printable ASCII, while whitespace follows allowWhitespace only.',
  'maxRepeatedCharacters limits how many times a character may repeat in a row.',
  'forbiddenPasswords rejects the whole password, compared without letter case (toLowerCase); pass a new array to change the list. fpCommonPasswords holds 999 common passwords.',
  'Every rule is checked and the error lists every failed rule, so a checklist can show them all at once.',
  'Format and policy only: no breach lookup over the network, no strength score.'
];

export const PASSWORD_MESSAGE_FORMS = [
  'import {fpPassword} from \'ngx-formpulse\';',
  '',
  'fpPassword({message: \'Choose a stronger password.\'});',
  'fpPassword({',
  '  message: ({reasons}) => reasons.includes(\'common\') ? \'This password is easy to guess.\' : \'Choose a stronger password.\'',
  '});'
].join('\n');

export const COMPARISON_COLUMNS: readonly ReferenceColumn[] = [
  {key: 'rule', header: 'Rule', isCode: false},
  {key: 'nist', header: 'NIST SP 800-63B', isCode: false},
  {key: 'validatorJs', header: 'validator.js isStrongPassword', isCode: false},
  {key: 'angular', header: 'Angular Validators', isCode: false},
  {key: 'formPulse', header: 'fpPassword', isCode: false}
];

export const COMPARISON_ROWS: readonly ReferenceRow[] = [
  {rule: 'Minimum length', nist: '15, or 8 with MFA', validatorJs: '8', angular: 'minLength(n)', formPulse: '8; option'},
  {rule: 'Maximum length', nist: 'Permit at least 64', validatorJs: 'None', angular: 'maxLength(n)', formPulse: '64; option'},
  {rule: 'Character classes', nist: 'Shall not be required', validatorJs: '1 of each by default', angular: 'pattern only', formPulse: 'Off; counts as options'},
  {rule: 'Spaces and Unicode', nist: 'Should be accepted', validatorJs: 'Accepted', angular: 'Accepted', formPulse: 'Accepted; options forbid'},
  {rule: 'Length unit', nist: 'Unicode code point', validatorJs: 'UTF-16 unit', angular: 'UTF-16 unit', formPulse: 'Code point'},
  {rule: 'Common passwords', nist: 'Shall be rejected', validatorJs: 'No', angular: 'No', formPulse: 'Optional list + own list'},
  {rule: 'All failures at once', nist: 'Reason shall be given', validatorJs: 'No (true or false)', angular: 'One key per validator', formPulse: 'reasons and one message'}
];

export const PASSWORD_STANDARDS: readonly StandardLink[] = [
  {name: 'NIST SP 800-63B rev. 4', url: 'https://pages.nist.gov/800-63-4/sp800-63b.html', topic: 'password length, composition, characters and blocklists'},
  {name: 'OWASP Authentication Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html', topic: 'password strength controls'},
  {name: 'SecLists (MIT)', url: 'https://github.com/danielmiessler/SecLists', topic: 'source of the common-password list'}
];
