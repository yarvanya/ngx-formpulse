import type {FpMatchOptions} from '../../../lib/validators/match/match';

export type MatchCaseOptions = Omit<FpMatchOptions, 'locale' | 'message' | 'subject'>;

export interface MatchCase {
  readonly description: string;
  readonly value: string | number | null;
  readonly otherValue: string | number | null;
  readonly options: MatchCaseOptions;
  readonly isValid: boolean;
}

const NUMBER_VALUE = 42;
const OTHER_NUMBER_VALUE = 7;
const EXACT: MatchCaseOptions = {};
const IGNORE_CASE: MatchCaseOptions = {ignoreCase: true};
const IGNORE_WHITESPACE: MatchCaseOptions = {ignoreWhitespace: true};
const IGNORE_BOTH: MatchCaseOptions = {ignoreCase: true, ignoreWhitespace: true};

export const MATCH_CASES: readonly MatchCase[] = [
  {description: 'an empty repeat of a filled field', value: '', otherValue: 'Secret-2027', options: EXACT, isValid: true},
  {description: 'a null repeat of a filled field', value: null, otherValue: 'Secret-2027', options: EXACT, isValid: true},
  {description: 'an empty repeat of an empty field', value: '', otherValue: '', options: EXACT, isValid: true},
  {description: 'the same text', value: 'Secret-2027', otherValue: 'Secret-2027', options: EXACT, isValid: true},
  {description: 'another text', value: 'Secret-2028', otherValue: 'Secret-2027', options: EXACT, isValid: false},
  {description: 'a filled repeat of an empty field', value: 'Secret-2027', otherValue: '', options: EXACT, isValid: false},
  {description: 'a filled repeat of a null field', value: 'Secret-2027', otherValue: null, options: EXACT, isValid: false},
  {description: 'a text that differs in letter case', value: 'secret-2027', otherValue: 'Secret-2027', options: EXACT, isValid: false},
  {description: 'a text with a trailing space', value: 'Secret-2027 ', otherValue: 'Secret-2027', options: EXACT, isValid: false},
  {description: 'a whitespace repeat of a filled field', value: ' ', otherValue: 'Secret-2027', options: EXACT, isValid: false},
  {description: 'a text in another Unicode form', value: 'cafe\u0301', otherValue: 'caf\u00E9', options: EXACT, isValid: false},
  {description: 'a prefix of the text', value: 'Secret', otherValue: 'Secret-2027', options: EXACT, isValid: false},
  {description: 'an email in another letter case without ignoreCase', value: 'Name@Example.com', otherValue: 'name@example.com', options: EXACT, isValid: false},
  {description: 'an email in another letter case with ignoreCase', value: 'Name@Example.com', otherValue: 'name@example.com', options: IGNORE_CASE, isValid: true},
  {description: 'a Cyrillic text in another letter case with ignoreCase', value: 'ПАРОЛЬ', otherValue: 'пароль', options: IGNORE_CASE, isValid: true},
  {description: 'a text in another Unicode form with ignoreCase', value: 'CAFE\u0301', otherValue: 'caf\u00E9', options: IGNORE_CASE, isValid: true},
  {description: 'a German sharp s written as SS with ignoreCase', value: 'STRASSE', otherValue: 'straße', options: IGNORE_CASE, isValid: true},
  {description: 'a Greek final sigma with ignoreCase', value: 'ΟΔΟΣ', otherValue: 'οδοσ', options: IGNORE_CASE, isValid: true},
  {description: 'a Turkish dotted capital I with ignoreCase', value: 'İstanbul', otherValue: 'istanbul', options: IGNORE_CASE, isValid: false},
  {description: 'another text with ignoreCase', value: 'Name@Example.org', otherValue: 'name@example.com', options: IGNORE_CASE, isValid: false},
  {description: 'a text with a trailing space and ignoreCase', value: 'name@example.com ', otherValue: 'name@example.com', options: IGNORE_CASE, isValid: false},
  {description: 'a code with spaces with ignoreWhitespace', value: 'UA21 3223 1300', otherValue: 'UA2132231300', options: IGNORE_WHITESPACE, isValid: true},
  {description: 'a code with a tab and a no-break space with ignoreWhitespace', value: 'UA21\t3223\u00A01300', otherValue: 'UA2132231300', options: IGNORE_WHITESPACE, isValid: true},
  {description: 'a code in another letter case with ignoreWhitespace', value: 'ua21 3223 1300', otherValue: 'UA2132231300', options: IGNORE_WHITESPACE, isValid: false},
  {description: 'a code in another letter case with both options', value: 'ua21 3223 1300', otherValue: 'UA2132231300', options: IGNORE_BOTH, isValid: true},
  {description: 'a code with a zero-width space with ignoreWhitespace', value: 'UA21\u200B3223', otherValue: 'UA213223', options: IGNORE_WHITESPACE, isValid: false},
  {description: 'a whitespace repeat of an empty field with ignoreWhitespace', value: '  ', otherValue: '', options: IGNORE_WHITESPACE, isValid: true},
  {description: 'the same number', value: NUMBER_VALUE, otherValue: NUMBER_VALUE, options: EXACT, isValid: true},
  {description: 'another number', value: NUMBER_VALUE, otherValue: OTHER_NUMBER_VALUE, options: EXACT, isValid: false},
  {description: 'a number and the same digits as text', value: NUMBER_VALUE, otherValue: '42', options: EXACT, isValid: false}
];
