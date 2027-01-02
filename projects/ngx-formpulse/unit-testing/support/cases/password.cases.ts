import type {FpPasswordErrorReason, FpPasswordOptions} from '../../../lib/validators/password/password';

export type PasswordCaseOptions = Omit<FpPasswordOptions, 'locale' | 'message'>;

export interface PasswordCase {
  readonly description: string;
  readonly value: string | number | null;
  readonly options: PasswordCaseOptions;
  readonly reasons: readonly FpPasswordErrorReason[];
}

const UNSUPPORTED_NUMBER_VALUE = 12_345_678;
const DEFAULT_MAX_LENGTH = 64;
const LONG_MIN_LENGTH = 15;
const SHORT_MAX_LENGTH = 6;
const CLASS_COUNT = 2;
const MAX_REPEATS = 3;
const LONG_PASSWORD_MIN_LENGTH = 10;
const DEFAULT_MIN_LENGTH = 8;
const DEFAULTS: PasswordCaseOptions = {};
const EVERY_CLASS: PasswordCaseOptions = {minLowercase: 1, minUppercase: 1, minDigits: 1, minSymbols: 1};
const NO_WHITESPACE: PasswordCaseOptions = {allowWhitespace: false};
const ASCII_ONLY: PasswordCaseOptions = {allowUnicode: false};
const REPEATS_LIMITED: PasswordCaseOptions = {maxRepeatedCharacters: MAX_REPEATS};
const FORBIDDEN: PasswordCaseOptions = {forbiddenPasswords: ['password', 'Qwerty123', 'café2027']};

export const PASSWORD_CASES: readonly PasswordCase[] = [
  {description: 'an empty value', value: '', options: DEFAULTS, reasons: []},
  {description: 'null', value: null, options: DEFAULTS, reasons: []},
  {description: 'a number instead of text', value: UNSUPPORTED_NUMBER_VALUE, options: DEFAULTS, reasons: ['format']},
  {description: 'whitespace only', value: '         ', options: DEFAULTS, reasons: ['format']},
  {description: 'whitespace only with every class required', value: '\t\t\t\t\t\t\t\t', options: EVERY_CLASS, reasons: ['format']},
  {description: 'eight characters', value: 'abcdefgh', options: DEFAULTS, reasons: []},
  {description: 'seven characters', value: 'abcdefg', options: DEFAULTS, reasons: ['minLength']},
  {description: 'one character', value: 'a', options: DEFAULTS, reasons: ['minLength']},
  {description: '64 characters', value: 'a'.repeat(DEFAULT_MAX_LENGTH), options: DEFAULTS, reasons: []},
  {description: '65 characters', value: 'a'.repeat(DEFAULT_MAX_LENGTH + 1), options: DEFAULTS, reasons: ['maxLength']},
  {description: 'a passphrase with spaces', value: 'correct horse battery staple', options: DEFAULTS, reasons: []},
  {description: 'surrounding spaces count as characters', value: '  abcdef', options: DEFAULTS, reasons: []},
  {description: 'a Cyrillic password', value: 'пароль-київ', options: DEFAULTS, reasons: []},
  {description: 'seven emoji counted as code points', value: '😀😀😀😀😀😀😀', options: DEFAULTS, reasons: ['minLength']},
  {description: 'eight emoji', value: '😀😁😂🤣😃😄😅😆', options: DEFAULTS, reasons: []},
  {description: 'a decomposed accent counted after NFC', value: 'cafe\u0301123', options: DEFAULTS, reasons: ['minLength']},
  {description: 'a longer minimum length', value: 'abcdefghijklmn', options: {minLength: LONG_MIN_LENGTH}, reasons: ['minLength']},
  {description: 'a shorter maximum length', value: 'abcdefg', options: {minLength: 1, maxLength: SHORT_MAX_LENGTH}, reasons: ['maxLength']},
  {description: 'every class present', value: 'Abcdef1!', options: EVERY_CLASS, reasons: []},
  {description: 'no uppercase letter', value: 'abcdef1!', options: EVERY_CLASS, reasons: ['uppercase']},
  {description: 'no lowercase letter', value: 'ABCDEF1!', options: EVERY_CLASS, reasons: ['lowercase']},
  {description: 'no digit', value: 'Abcdefg!', options: EVERY_CLASS, reasons: ['digit']},
  {description: 'no symbol', value: 'Abcdefg1', options: EVERY_CLASS, reasons: ['symbol']},
  {description: 'a short password missing several classes', value: 'abc', options: {minLength: LONG_PASSWORD_MIN_LENGTH, minUppercase: 1, minDigits: 1, minSymbols: 1}, reasons: ['minLength', 'uppercase', 'digit', 'symbol']},
  {description: 'Cyrillic letters count as lowercase and uppercase', value: 'Пароль1!', options: EVERY_CLASS, reasons: []},
  {description: 'Arabic-Indic digits count as digits', value: 'abcdefg٣', options: {minDigits: 1}, reasons: []},
  {description: 'a space is not a symbol', value: 'abc defg', options: {minSymbols: 1}, reasons: ['symbol']},
  {description: 'an emoji counts as a symbol', value: 'abcdefg😀', options: {minSymbols: 1}, reasons: []},
  {description: 'two digits required, one given', value: 'abcdefg1', options: {minDigits: CLASS_COUNT}, reasons: ['digit']},
  {description: 'two uppercase letters required, two given', value: 'ABcdefgh', options: {minUppercase: CLASS_COUNT}, reasons: []},
  {description: 'a space when whitespace is allowed', value: 'abc defgh', options: DEFAULTS, reasons: []},
  {description: 'a space when whitespace is forbidden', value: 'abc defgh', options: NO_WHITESPACE, reasons: ['whitespace']},
  {description: 'a tab when whitespace is forbidden', value: 'abc\tdefgh', options: NO_WHITESPACE, reasons: ['whitespace']},
  {description: 'no whitespace when it is forbidden', value: 'abcdefgh', options: NO_WHITESPACE, reasons: []},
  {description: 'Cyrillic letters when only ASCII is allowed', value: 'пароль12', options: ASCII_ONLY, reasons: ['unicode']},
  {description: 'printable ASCII with a space when only ASCII is allowed', value: 'Abc def~1', options: ASCII_ONLY, reasons: []},
  {description: 'a space when only ASCII is allowed and whitespace is forbidden', value: 'abc defgh', options: {allowUnicode: false, allowWhitespace: false}, reasons: ['whitespace']},
  {description: 'three repeats when three are allowed', value: 'aaabcdef', options: REPEATS_LIMITED, reasons: []},
  {description: 'four repeats when three are allowed', value: 'aaaabcde', options: REPEATS_LIMITED, reasons: ['repeated']},
  {description: 'four repeated emoji when three are allowed', value: '😀😀😀😀abcd', options: REPEATS_LIMITED, reasons: ['repeated']},
  {description: 'repeats apart from each other', value: 'aaXaaXaa', options: {maxRepeatedCharacters: CLASS_COUNT}, reasons: []},
  {description: 'a forbidden password', value: 'password', options: FORBIDDEN, reasons: ['common']},
  {description: 'a forbidden password in other letter case', value: 'PassWord', options: FORBIDDEN, reasons: ['common']},
  {description: 'a forbidden password listed in other letter case', value: 'qwerty123', options: FORBIDDEN, reasons: ['common']},
  {description: 'a forbidden password in another Unicode form', value: 'cafe\u03012027', options: FORBIDDEN, reasons: ['common']},
  {description: 'a password containing a forbidden one', value: 'password!', options: FORBIDDEN, reasons: []},
  {description: 'a forbidden password with a surrounding space', value: ' password', options: FORBIDDEN, reasons: []},
  {description: 'a short forbidden password', value: 'qwerty', options: {forbiddenPasswords: ['qwerty']}, reasons: ['minLength', 'common']},
  {description: 'zero-width spaces only', value: '\u200B'.repeat(DEFAULT_MIN_LENGTH), options: DEFAULTS, reasons: ['format']},
  {description: 'control characters only', value: '\u0001'.repeat(DEFAULT_MIN_LENGTH), options: DEFAULTS, reasons: ['format']},
  {description: 'a lone surrogate', value: 'abcdefg\uD800', options: DEFAULTS, reasons: ['format']},
  {description: 'a zero-width space is not a symbol', value: 'abcdefg\u200B', options: {minSymbols: 1}, reasons: ['symbol']},
  {description: 'a tab when only ASCII is allowed and whitespace is allowed', value: 'abc\tdefgh', options: ASCII_ONLY, reasons: []},
  {description: 'a no-break space when whitespace is forbidden and only ASCII is allowed', value: 'abc\u00A0defgh', options: {allowUnicode: false, allowWhitespace: false}, reasons: ['whitespace']},
  {description: 'a sharp s is not matched by its capital spelling', value: 'STRASSE1', options: {forbiddenPasswords: ['straße1']}, reasons: []},
  {description: 'a long password with every rule failing but length', value: 'aaaa ПП', options: {minLength: 1, ...EVERY_CLASS, allowWhitespace: false, allowUnicode: false, maxRepeatedCharacters: MAX_REPEATS, forbiddenPasswords: ['aaaa пп']}, reasons: ['digit', 'symbol', 'whitespace', 'unicode', 'repeated', 'common']}
];
