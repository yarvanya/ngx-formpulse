import {warnOnceInDevelopment} from '../../core/development-warning';
import {isBlankText, isEmptyValue} from '../../core/empty-value';
import type {FpError, FpErrorParameters} from '../../core/fp-error';
import type {FpBaseOptions} from '../../core/fp-options';
import {resolveMessage} from '../../core/message-resolver';
import type {FpCountry} from '../../enums/fp-country';
import {FpPhonePrefix, FpPhoneRequirement, FpPhoneSeparator} from '../../enums/fp-phone-format';
import {isString} from '../../utilities/core.utility';

/**
 * Mobile-number rule of one country, imported from `ngx-formpulse/mobile-phones` (e.g. `fpMobilePhoneUa`), generated
 * from Google libphonenumber. Pass only the countries you serve, so only their rules reach the bundle.
 *
 * @example
 * ```ts
 * import {fpMobilePhoneUa} from 'ngx-formpulse/mobile-phones';
 *
 * const rule: FpMobilePhoneRule = fpMobilePhoneUa;
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpmobilephone
 */
export interface FpMobilePhoneRule {
  readonly country: FpCountry;
  readonly callingCode: string;
  readonly nationalPrefix: string;
  readonly pattern: RegExp;
  readonly lengths: readonly number[];
  readonly example: string;
}

/**
 * Mobile-number rules accepted by {@link fpMobilePhone}: one country rule or a list of them.
 *
 * @example
 * ```ts
 * const rules: FpMobilePhoneRules = [fpMobilePhoneUa, fpMobilePhonePl];
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpmobilephone
 */
export type FpMobilePhoneRules = FpMobilePhoneRule | readonly FpMobilePhoneRule[];

/**
 * Reason of an {@link FpMobilePhoneError}: the first check the value failed.
 *
 * - `characters`: a character other than digits, a leading `+`, spaces, hyphens, dots and parentheses.
 * - `separator`: a space, hyphen or dot that the `separators` option does not allow.
 * - `parentheses`: parentheses while the `parentheses` option is `false`.
 * - `callingCode`: the country calling code is missing although required, or present although forbidden (or
 *   missing while several countries are passed).
 * - `internationalPrefix`: the calling code starts with `+`, `00` or nothing, which `internationalPrefixes` does
 *   not allow.
 * - `nationalPrefix`: the national prefix (e.g. `0` in `050…`) is missing although required, or present although
 *   forbidden.
 * - `country`: the calling code belongs to none of the passed countries.
 * - `length`: the number has a wrong number of digits for its country.
 * - `notMobile`: the right number of digits, but not a mobile range.
 *
 * @example
 * ```ts
 * const reason: FpMobilePhoneErrorReason = 'notMobile';
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpmobilephone
 */
export type FpMobilePhoneErrorReason = 'callingCode' | 'characters' | 'country' | 'internationalPrefix' | 'length' | 'nationalPrefix' | 'notMobile' | 'parentheses' | 'separator';

/**
 * Error of {@link fpMobilePhone}, reported under `errors.fpMobilePhone`.
 *
 * - `reason`: the first failed check, see {@link FpMobilePhoneErrorReason}.
 * - `country`: the country of the value when the passed rules identify one, otherwise `null`.
 * - `example`: an example mobile number of that country written the way the options allow, otherwise `null`.
 * - `message`: the resolved, localized message.
 *
 * @example
 * ```ts
 * const phoneError: FpMobilePhoneError | undefined = control.errors?.['fpMobilePhone'];
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpmobilephone
 */
export type FpMobilePhoneError = FpError<{reason: FpMobilePhoneErrorReason; country: FpCountry | null; example: string | null}>;

/**
 * Options of {@link fpMobilePhone}. Everything is allowed by default; each option narrows how the number may be
 * written.
 *
 * - `locale`, `message`: message language and custom message.
 * - `callingCode`: the country calling code (`+380`) is `Required`, `Optional` (default) or `Forbidden`.
 * - `internationalPrefixes`: how the calling code may start: `Plus`, `DoubleZero`, `None` (default: all).
 * - `separators`: allowed separators between digits: `Space`, `Hyphen`, `Dot` (default: all; `[]` = digits only).
 * - `parentheses`: whether parentheses such as `(050)` are allowed (default `true`).
 * - `nationalPrefix`: the national prefix (`0` in `050…`) of a number without the calling code is `Required`,
 *   `Optional` (default) or `Forbidden`.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneUa, {
 *   callingCode: FpPhoneRequirement.Required,
 *   internationalPrefixes: [FpPhonePrefix.Plus],
 *   separators: [FpPhoneSeparator.Space],
 *   parentheses: false
 * });
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpmobilephone
 */
export interface FpMobilePhoneOptions extends FpBaseOptions<FpMobilePhoneError> {
  readonly callingCode?: FpPhoneRequirement;
  readonly internationalPrefixes?: readonly FpPhonePrefix[];
  readonly separators?: readonly FpPhoneSeparator[];
  readonly parentheses?: boolean;
  readonly nationalPrefix?: FpPhoneRequirement;
}

export const MOBILE_PHONE_VALIDATOR_KEY = 'fpMobilePhone';

const ALLOWED_CHARACTERS = /^\+?[\d ().-]+$/;
const SPACE = ' ';
const PARENTHESES = /[()]/;
const NON_DIGITS = /\D/g;
const PLUS = '+';
const DOUBLE_ZERO = '00';
const HYPHEN = '-';
const DOT = '.';
const ALL_PREFIXES: readonly FpPhonePrefix[] = ['plus', 'doubleZero', 'none'];
const ALL_SEPARATORS: readonly FpPhoneSeparator[] = ['space', 'hyphen', 'dot'];
const PREFIX_TEXTS: Readonly<Record<FpPhonePrefix, string>> = {plus: PLUS, doubleZero: DOUBLE_ZERO, none: ''};

interface PhoneFormat {
  readonly callingCode: FpPhoneRequirement;
  readonly internationalPrefixes: readonly FpPhonePrefix[];
  readonly separators: readonly FpPhoneSeparator[];
  readonly parentheses: boolean;
  readonly nationalPrefix: FpPhoneRequirement;
}

interface MobilePhoneFailure {
  readonly reason: FpMobilePhoneErrorReason;
  readonly rule: FpMobilePhoneRule | undefined;
}

interface InternationalNumber {
  readonly prefix: FpPhonePrefix;
  readonly digits: string;
}

function formatEnglishMessage(error_parameters: FpErrorParameters<FpMobilePhoneError>): string {
  const example = error_parameters.example === null ? '' : `, e.g. ${error_parameters.example}`;
  switch (error_parameters.reason) {
    case 'characters': {
      return 'A phone number contains only digits, spaces, hyphens, dots, parentheses and a leading +.';
    }
    case 'separator': {
      return `This number contains a separator that is not allowed${example}.`;
    }
    case 'parentheses': {
      return `Enter the number without parentheses${example}.`;
    }
    case 'callingCode':
    case 'internationalPrefix':
    case 'nationalPrefix': {
      return `Enter the number in the allowed format${example}.`;
    }
    case 'country': {
      return 'Mobile numbers of this country are not accepted.';
    }
    case 'length': {
      return `This number has a wrong number of digits${example}.`;
    }
    case 'notMobile': {
      return 'This is not a mobile number.';
    }
  }
}

function isRuleList(rules: FpMobilePhoneRules): rules is readonly FpMobilePhoneRule[] {
  return Array.isArray(rules);
}

export function toRuleList(rules: FpMobilePhoneRules): readonly FpMobilePhoneRule[] {
  return isRuleList(rules) ? rules : [rules];
}

function readSingleRule(rule_list: readonly FpMobilePhoneRule[]): FpMobilePhoneRule | undefined {
  return rule_list.length === 1 ? rule_list[0] : undefined;
}

function readFormat(validator_options: FpMobilePhoneOptions): PhoneFormat {
  return {
    callingCode: validator_options.callingCode ?? FpPhoneRequirement.Optional,
    internationalPrefixes: validator_options.internationalPrefixes ?? ALL_PREFIXES,
    separators: validator_options.separators ?? ALL_SEPARATORS,
    parentheses: validator_options.parentheses ?? true,
    nationalPrefix: validator_options.nationalPrefix ?? FpPhoneRequirement.Optional
  };
}

function formatExample(mobile_rule: FpMobilePhoneRule, phone_format: PhoneFormat): string {
  const preferredPrefix = ALL_PREFIXES.find((prefix) => phone_format.internationalPrefixes.includes(prefix));
  if (phone_format.callingCode === FpPhoneRequirement.Forbidden || preferredPrefix === undefined) {
    const nationalPrefix = phone_format.nationalPrefix === FpPhoneRequirement.Forbidden ? '' : mobile_rule.nationalPrefix;
    return `${nationalPrefix}${mobile_rule.example}`;
  }
  return `${PREFIX_TEXTS[preferredPrefix]}${mobile_rule.callingCode}${mobile_rule.example}`;
}

function hasForbiddenSeparator(phone_text: string, allowed_separators: readonly FpPhoneSeparator[]): boolean {
  return (phone_text.includes(SPACE) && !allowed_separators.includes(FpPhoneSeparator.Space))
    || (phone_text.includes(HYPHEN) && !allowed_separators.includes(FpPhoneSeparator.Hyphen))
    || (phone_text.includes(DOT) && !allowed_separators.includes(FpPhoneSeparator.Dot));
}

function findCallingCodeRules(digits: string, rule_list: readonly FpMobilePhoneRule[]): readonly FpMobilePhoneRule[] {
  const [firstMatch] = rule_list.filter((mobile_rule) => digits.startsWith(mobile_rule.callingCode));
  return firstMatch === undefined ? [] : rule_list.filter((mobile_rule) => mobile_rule.callingCode === firstMatch.callingCode);
}

function readUnmarkedInternationalNumbers(digits: string, rule_list: readonly FpMobilePhoneRule[]): readonly InternationalNumber[] {
  const readings: readonly InternationalNumber[] = digits.startsWith(DOUBLE_ZERO)
    ? [{prefix: FpPhonePrefix.DoubleZero, digits: digits.slice(DOUBLE_ZERO.length)}, {prefix: FpPhonePrefix.None, digits}]
    : [{prefix: FpPhonePrefix.None, digits}];
  return readings.filter((reading) => findCallingCodeRules(reading.digits, rule_list).length > 0);
}

function checkNationalNumber(national_number: string, candidate_rules: readonly FpMobilePhoneRule[]): MobilePhoneFailure | null {
  const lengthMatches = candidate_rules.filter((mobile_rule) => mobile_rule.lengths.includes(national_number.length));
  const [firstLengthMatch] = lengthMatches;
  if (firstLengthMatch === undefined) {
    return {reason: 'length', rule: candidate_rules[0]};
  }
  return lengthMatches.some((mobile_rule) => mobile_rule.pattern.test(national_number)) ? null : {reason: 'notMobile', rule: firstLengthMatch};
}

function checkInternationalNumber(international_number: InternationalNumber, rule_list: readonly FpMobilePhoneRule[], single_rule: FpMobilePhoneRule | undefined, phone_format: PhoneFormat): MobilePhoneFailure | null {
  if (phone_format.callingCode === FpPhoneRequirement.Forbidden) {
    return {reason: 'callingCode', rule: single_rule};
  }
  if (!phone_format.internationalPrefixes.includes(international_number.prefix)) {
    return {reason: 'internationalPrefix', rule: single_rule};
  }
  const candidateRules = findCallingCodeRules(international_number.digits, rule_list);
  const [firstCandidate] = candidateRules;
  if (firstCandidate === undefined) {
    return {reason: 'country', rule: single_rule};
  }
  return checkNationalNumber(international_number.digits.slice(firstCandidate.callingCode.length), candidateRules);
}

function checkDomesticNumber(digits: string, single_rule: FpMobilePhoneRule | undefined, phone_format: PhoneFormat): MobilePhoneFailure | null {
  if (single_rule === undefined || phone_format.callingCode === FpPhoneRequirement.Required) {
    return {reason: 'callingCode', rule: single_rule};
  }
  const nationalPrefix = single_rule.nationalPrefix;
  const hasNationalPrefix = nationalPrefix.length > 0 && digits.startsWith(nationalPrefix);
  const plainFailure = checkNationalNumber(digits, [single_rule]);
  const prefixedFailure: MobilePhoneFailure | null = hasNationalPrefix
    ? checkNationalNumber(digits.slice(nationalPrefix.length), [single_rule])
    : {reason: 'nationalPrefix', rule: single_rule};
  if (phone_format.nationalPrefix === FpPhoneRequirement.Required) {
    return nationalPrefix.length === 0 ? plainFailure : prefixedFailure;
  }
  if (phone_format.nationalPrefix === FpPhoneRequirement.Forbidden) {
    return plainFailure !== null && prefixedFailure === null ? {reason: 'nationalPrefix', rule: single_rule} : plainFailure;
  }
  if (plainFailure === null || prefixedFailure === null) {
    return null;
  }
  return hasNationalPrefix ? prefixedFailure : plainFailure;
}

function startsWithNationalPrefix(digits: string, single_rule: FpMobilePhoneRule | undefined): boolean {
  return single_rule !== undefined && single_rule.nationalPrefix.length > 0 && digits.startsWith(single_rule.nationalPrefix) && !digits.startsWith(DOUBLE_ZERO);
}

function checkUnmarkedNumber(digits: string, rule_list: readonly FpMobilePhoneRule[], single_rule: FpMobilePhoneRule | undefined, phone_format: PhoneFormat): MobilePhoneFailure | null {
  const internationalFailures = readUnmarkedInternationalNumbers(digits, rule_list).map((reading) => checkInternationalNumber(reading, rule_list, single_rule, phone_format));
  const domesticFailure = checkDomesticNumber(digits, single_rule, phone_format);
  if (domesticFailure === null || internationalFailures.includes(null)) {
    return null;
  }
  const [firstInternationalFailure] = internationalFailures;
  return firstInternationalFailure === undefined || startsWithNationalPrefix(digits, single_rule) ? domesticFailure : firstInternationalFailure;
}

function findMobilePhoneFailure(phone_text: string, rule_list: readonly FpMobilePhoneRule[], phone_format: PhoneFormat): MobilePhoneFailure | null {
  const singleRule = readSingleRule(rule_list);
  const digits = phone_text.replace(NON_DIGITS, '');
  if (!ALLOWED_CHARACTERS.test(phone_text) || digits.length === 0) {
    return {reason: 'characters', rule: singleRule};
  }
  if (hasForbiddenSeparator(phone_text, phone_format.separators)) {
    return {reason: 'separator', rule: singleRule};
  }
  if (!phone_format.parentheses && PARENTHESES.test(phone_text)) {
    return {reason: 'parentheses', rule: singleRule};
  }
  return phone_text.startsWith(PLUS)
    ? checkInternationalNumber({prefix: FpPhonePrefix.Plus, digits}, rule_list, singleRule, phone_format)
    : checkUnmarkedNumber(digits, rule_list, singleRule, phone_format);
}

function checkMobilePhoneText(control_value: unknown, rule_list: readonly FpMobilePhoneRule[], phone_format: PhoneFormat): MobilePhoneFailure | null {
  if (isBlankText(control_value) || !isString(control_value)) {
    return {reason: 'characters', rule: readSingleRule(rule_list)};
  }
  return findMobilePhoneFailure(control_value.trim(), rule_list, phone_format);
}

export function checkMobilePhone(control_value: unknown, rules: FpMobilePhoneRules, validator_options: FpMobilePhoneOptions): FpMobilePhoneError | null {
  if (isEmptyValue(control_value)) {
    return null;
  }
  const ruleList = toRuleList(rules);
  if (ruleList.length === 0) {
    warnOnceInDevelopment('fpMobilePhone received no country rules, so no number is valid.');
  }
  const phoneFormat = readFormat(validator_options);
  if (phoneFormat.callingCode === FpPhoneRequirement.Required && phoneFormat.internationalPrefixes.length === 0) {
    warnOnceInDevelopment('fpMobilePhone requires the calling code but allows no international prefix, so no number is valid.');
  }
  const phoneFailure = checkMobilePhoneText(control_value, ruleList, phoneFormat);
  if (phoneFailure === null) {
    return null;
  }
  const errorParameters = {
    reason: phoneFailure.reason,
    country: phoneFailure.rule?.country ?? null,
    example: phoneFailure.rule === undefined ? null : formatExample(phoneFailure.rule, phoneFormat)
  };
  const message = resolveMessage({
    validatorKey: MOBILE_PHONE_VALIDATOR_KEY,
    englishMessage: formatEnglishMessage,
    errorParameters,
    inlineLocale: validator_options.locale,
    inlineMessage: validator_options.message
  });
  return {...errorParameters, message};
}
