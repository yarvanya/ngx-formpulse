import {warnOnceInDevelopment} from '../../core/development-warning';
import {isBlankText, isEmptyValue} from '../../core/empty-value';
import type {FpError, FpErrorParameters} from '../../core/fp-error';
import type {FpBaseOptions} from '../../core/fp-options';
import {resolveMessage} from '../../core/message-resolver';
import {isString} from '../../utilities/core.utility';

/**
 * Reason of an {@link FpPasswordError}: one failed rule. The error lists every failed rule in this order.
 *
 * - `format`: the value is not a string or has only whitespace; it is then the only reason.
 * - `minLength`: fewer characters (Unicode code points) than `minLength`.
 * - `lowercase`, `uppercase`, `digit`, `symbol`: fewer characters of the class than its minimum count.
 * - `maxLength`: more characters than `maxLength`.
 * - `whitespace`: a whitespace character while `allowWhitespace` is `false`.
 * - `unicode`: a character outside printable ASCII while `allowUnicode` is `false`.
 * - `repeated`: a character repeats in a row more times than `maxRepeatedCharacters`.
 * - `common`: the password is in `forbiddenPasswords`.
 *
 * @example
 * ```ts
 * const reason: FpPasswordErrorReason = 'minLength';
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fppassword
 */
export type FpPasswordErrorReason =
  | 'common'
  | 'digit'
  | 'format'
  | 'lowercase'
  | 'maxLength'
  | 'minLength'
  | 'repeated'
  | 'symbol'
  | 'unicode'
  | 'uppercase'
  | 'whitespace';

/**
 * Resolved rules of {@link fpPassword}, reported in every {@link FpPasswordError} to build a message or a checklist.
 *
 * Class counts are `0` when the class is not required; `maxRepeatedCharacters` is `null` when repetition is not
 * limited.
 *
 * @example
 * ```ts
 * const lengthText = `${requirements.minLength}–${requirements.maxLength} characters`;
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fppassword
 */
export interface FpPasswordRequirements {
  readonly minLength: number;
  readonly maxLength: number;
  readonly minLowercase: number;
  readonly minUppercase: number;
  readonly minDigits: number;
  readonly minSymbols: number;
  readonly maxRepeatedCharacters: number | null;
}

/**
 * Error of {@link fpPassword}, reported under `errors.fpPassword`.
 *
 * - `reasons`: every failed rule, see {@link FpPasswordErrorReason}.
 * - `requirements`: the resolved rules, see {@link FpPasswordRequirements}.
 * - `message`: the resolved, localized message listing what to fix.
 *
 * @example
 * ```ts
 * const passwordError: FpPasswordError | undefined = control.errors?.['fpPassword'];
 * const isLongEnough = !passwordError?.reasons.includes('minLength');
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fppassword
 */
export type FpPasswordError = FpError<{reasons: readonly FpPasswordErrorReason[]; requirements: FpPasswordRequirements}>;

/**
 * Options of {@link fpPassword}.
 *
 * - `locale`: message locale for this validator only.
 * - `message`: custom message (string or function of the error).
 * - `minLength`: the fewest characters; `8` by default.
 * - `maxLength`: the most characters; `64` by default.
 * - `minLowercase`, `minUppercase`, `minDigits`, `minSymbols`: the fewest characters of each class; `0` by default.
 * - `allowWhitespace`: accept spaces and other whitespace; `true` by default.
 * - `allowUnicode`: accept characters outside printable ASCII; `true` by default.
 * - `maxRepeatedCharacters`: the most times a character may repeat in a row; not limited by default.
 * - `forbiddenPasswords`: passwords that are not accepted, compared with the whole value without letter case, for
 *   example `fpCommonPasswords` from `ngx-formpulse/common-passwords`.
 *
 * @example
 * ```ts
 * fpPassword({minLength: 12, minDigits: 1, forbiddenPasswords: fpCommonPasswords});
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fppassword
 */
export interface FpPasswordOptions extends FpBaseOptions<FpPasswordError> {
  readonly minLength?: number;
  readonly maxLength?: number;
  readonly minLowercase?: number;
  readonly minUppercase?: number;
  readonly minDigits?: number;
  readonly minSymbols?: number;
  readonly allowWhitespace?: boolean;
  readonly allowUnicode?: boolean;
  readonly maxRepeatedCharacters?: number;
  readonly forbiddenPasswords?: readonly string[];
}

export const PASSWORD_VALIDATOR_KEY = 'fpPassword';

export const DEFAULT_PASSWORD_MIN_LENGTH = 8;

export const DEFAULT_PASSWORD_MAX_LENGTH = 64;

const UNICODE_NORMALIZATION = 'NFC';
const LOWERCASE_LETTER = /\p{Ll}/gu;
const UPPERCASE_LETTER = /\p{Lu}/gu;
const DIGIT = /\p{Nd}/gu;
const SYMBOL = /[^\p{L}\p{M}\p{N}\s]/gu;
const WHITESPACE = /\s/u;
const NON_ASCII = /[^\u0020-\u007E]/u;
const NO_REQUIREMENT = 0;
const NO_FORBIDDEN_PASSWORDS: readonly string[] = [];

const FORBIDDEN_PASSWORD_SETS = new WeakMap<readonly string[], ReadonlySet<string>>();

function readRequirements(validator_options: FpPasswordOptions): FpPasswordRequirements {
  const requirements = {
    minLength: validator_options.minLength ?? DEFAULT_PASSWORD_MIN_LENGTH,
    maxLength: validator_options.maxLength ?? DEFAULT_PASSWORD_MAX_LENGTH,
    minLowercase: validator_options.minLowercase ?? NO_REQUIREMENT,
    minUppercase: validator_options.minUppercase ?? NO_REQUIREMENT,
    minDigits: validator_options.minDigits ?? NO_REQUIREMENT,
    minSymbols: validator_options.minSymbols ?? NO_REQUIREMENT,
    maxRepeatedCharacters: validator_options.maxRepeatedCharacters ?? null
  };
  if (requirements.minLength > requirements.maxLength) {
    warnOnceInDevelopment(`fpPassword received minLength ${String(requirements.minLength)} above maxLength ${String(requirements.maxLength)}, so no password is valid.`);
  }
  return requirements;
}

function readForbiddenPasswords(forbidden_passwords: readonly string[]): ReadonlySet<string> {
  const cachedPasswords = FORBIDDEN_PASSWORD_SETS.get(forbidden_passwords);
  if (cachedPasswords !== undefined) {
    return cachedPasswords;
  }
  const normalizedPasswords = new Set(forbidden_passwords.map((password) => password.normalize(UNICODE_NORMALIZATION).toLowerCase()));
  FORBIDDEN_PASSWORD_SETS.set(forbidden_passwords, normalizedPasswords);
  return normalizedPasswords;
}

function countMatches(password_text: string, character_pattern: RegExp): number {
  return [...password_text.matchAll(character_pattern)].length;
}

function findLongestRun(characters: readonly string[]): number {
  let longestRun = 0;
  let currentRun = 0;
  let previousCharacter = '';
  for (const character of characters) {
    currentRun = character === previousCharacter ? currentRun + 1 : 1;
    previousCharacter = character;
    longestRun = Math.max(longestRun, currentRun);
  }
  return longestRun;
}

function findPasswordFailures(password_text: string, requirements: FpPasswordRequirements, validator_options: FpPasswordOptions): FpPasswordErrorReason[] {
  const normalizedText = password_text.normalize(UNICODE_NORMALIZATION);
  const characters = Array.from(normalizedText);
  const forbiddenPasswords = readForbiddenPasswords(validator_options.forbiddenPasswords ?? NO_FORBIDDEN_PASSWORDS);
  const ruleResults: readonly (readonly [FpPasswordErrorReason, boolean])[] = [
    ['minLength', characters.length < requirements.minLength],
    ['lowercase', countMatches(normalizedText, LOWERCASE_LETTER) < requirements.minLowercase],
    ['uppercase', countMatches(normalizedText, UPPERCASE_LETTER) < requirements.minUppercase],
    ['digit', countMatches(normalizedText, DIGIT) < requirements.minDigits],
    ['symbol', countMatches(normalizedText, SYMBOL) < requirements.minSymbols],
    ['maxLength', characters.length > requirements.maxLength],
    ['whitespace', !(validator_options.allowWhitespace ?? true) && WHITESPACE.test(normalizedText)],
    ['unicode', !(validator_options.allowUnicode ?? true) && NON_ASCII.test(normalizedText)],
    ['repeated', requirements.maxRepeatedCharacters !== null && findLongestRun(characters) > requirements.maxRepeatedCharacters],
    ['common', forbiddenPasswords.has(normalizedText.toLowerCase())]
  ];
  return ruleResults.filter(([, is_failed]) => is_failed).map(([reason]) => reason);
}

const NEED_REASONS = ['minLength', 'lowercase', 'uppercase', 'digit', 'symbol'] as const;
const SENTENCE_REASONS = ['format', 'maxLength', 'whitespace', 'unicode', 'repeated', 'common'] as const;

function countText(count: number | null, one_form: string, other_form: string): string {
  const amount = Number(count);
  return `${String(amount)} ${amount === 1 ? one_form : other_form}`;
}

function formatEnglishMessage({reasons, requirements}: FpErrorParameters<FpPasswordError>): string {
  const needTexts = {
    minLength: countText(requirements.minLength, 'character', 'characters'),
    lowercase: countText(requirements.minLowercase, 'lowercase letter', 'lowercase letters'),
    uppercase: countText(requirements.minUppercase, 'uppercase letter', 'uppercase letters'),
    digit: countText(requirements.minDigits, 'digit', 'digits'),
    symbol: countText(requirements.minSymbols, 'symbol', 'symbols')
  };
  const sentenceTexts = {
    format: 'Enter a password.',
    maxLength: `Use at most ${countText(requirements.maxLength, 'character', 'characters')}.`,
    whitespace: 'Remove the spaces.',
    unicode: 'Use only Latin letters, digits and symbols.',
    repeated: `Do not repeat a character more than ${countText(requirements.maxRepeatedCharacters, 'time', 'times')} in a row.`,
    common: 'This password is too common, choose another one.'
  };
  const needs = NEED_REASONS.filter((reason) => reasons.includes(reason)).map((reason) => needTexts[reason]);
  const needsSentences = needs.length === 0 ? [] : [`Use at least ${new Intl.ListFormat('en', {type: 'conjunction'}).format(needs)}.`];
  return [...needsSentences, ...SENTENCE_REASONS.filter((reason) => reasons.includes(reason)).map((reason) => sentenceTexts[reason])].join(' ');
}

export function checkPassword(control_value: unknown, validator_options: FpPasswordOptions): FpPasswordError | null {
  if (isEmptyValue(control_value)) {
    return null;
  }
  const requirements = readRequirements(validator_options);
  const reasons: readonly FpPasswordErrorReason[] = isBlankText(control_value) || !isString(control_value)
    ? ['format']
    : findPasswordFailures(control_value, requirements, validator_options);
  if (reasons.length === 0) {
    return null;
  }
  const errorParameters = {reasons, requirements};
  const message = resolveMessage({
    validatorKey: PASSWORD_VALIDATOR_KEY,
    englishMessage: formatEnglishMessage,
    errorParameters,
    inlineLocale: validator_options.locale,
    inlineMessage: validator_options.message
  });
  return {...errorParameters, message};
}
