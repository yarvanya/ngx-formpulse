import {warnOnceInDevelopment} from '../../core/development-warning';
import {isEmptyValue} from '../../core/empty-value';
import type {FpError, FpErrorParameters} from '../../core/fp-error';
import type {FpBaseOptions} from '../../core/fp-options';
import {resolveMessage} from '../../core/message-resolver';
import {FpCardBrand} from '../../enums/fp-card-brand';
import {isNumber, isString} from '../../utilities/core.utility';
import {fpCardBrandName} from './card-brand-name';
import {CARD_BRAND_RULES, type CardBrandRule, type CardPrefix, UNKNOWN_BRAND_LENGTHS} from './card-number.data';

/**
 * Reason of a failed {@link fpCardNumber} check, in the order of the checks: `format` (not digits), `brand` (a brand
 * that is not accepted), `length` (a length the brand does not use) or `checksum` (a wrong Luhn check digit).
 *
 * @example
 * ```ts
 * const reason: FpCardNumberErrorReason = 'checksum';
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpcardnumber
 */
export type FpCardNumberErrorReason = 'brand' | 'checksum' | 'format' | 'length';

/**
 * Error of {@link fpCardNumber}, reported under `errors.fpCardNumber`: the first failed check, the detected brand
 * (`null` when no brand is known for the number), the valid lengths for it and the accepted brands (empty when every
 * brand is accepted).
 *
 * @example
 * ```ts
 * const validationError: FpCardNumberError | undefined = control.errors?.['fpCardNumber'];
 * // {reason: 'checksum', brand: 'visa', lengths: [16, 18, 19], acceptedBrands: [], message: 'Check the card number for typos.'}
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpcardnumber
 */
export type FpCardNumberError = FpError<{
  reason: FpCardNumberErrorReason;
  brand: FpCardBrand | null;
  lengths: readonly number[];
  acceptedBrands: readonly FpCardBrand[];
}>;

/**
 * Options of {@link fpCardNumber}: the accepted brands (`brands`, default every brand and numbers of no known brand),
 * digits only without spaces or hyphens (`strict`), locale and custom message.
 *
 * @example
 * ```ts
 * fpCardNumber({brands: [FpCardBrand.Visa, FpCardBrand.Mastercard]});
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpcardnumber
 */
export interface FpCardNumberOptions extends FpBaseOptions<FpCardNumberError> {
  readonly brands?: readonly FpCardBrand[];
  readonly strict?: boolean;
}

interface BrandMatch {
  readonly rule: CardBrandRule;
  readonly strength: number;
  readonly span: number;
  readonly isComplete: boolean;
}

export const CARD_NUMBER_VALIDATOR_KEY = 'fpCardNumber';

const SEPARATORS = /[ -]/g;
const DIGITS_ONLY = /^\d+$/;
const DIGIT_GROUPS = /^\d+(?:[ -]+\d+)*$/;
const DIGIT_ZERO_CODE = 48;
const DOUBLING_FACTOR = 2;
const HIGHEST_DIGIT = 9;
const CHECK_MODULUS = 10;

function readDigits(text_value: string, is_strict: boolean): string | null {
  if (is_strict) {
    return DIGITS_ONLY.test(text_value) ? text_value : null;
  }
  const trimmedText = text_value.trim();
  return DIGIT_GROUPS.test(trimmedText) ? trimmedText.replace(SEPARATORS, '') : null;
}

function matchPrefix(digits: string, prefix: CardPrefix): Omit<BrandMatch, 'rule'> | null {
  const [lowest, highest] = isNumber(prefix) ? [prefix, prefix] : prefix;
  const prefixLength = String(lowest).length;
  if (digits.length >= prefixLength) {
    const leadingNumber = Number(digits.slice(0, prefixLength));
    return leadingNumber >= lowest && leadingNumber <= highest ? {strength: prefixLength, span: highest - lowest, isComplete: true} : null;
  }
  const typedNumber = Number(digits);
  const isInRange = typedNumber >= Number(String(lowest).slice(0, digits.length)) && typedNumber <= Number(String(highest).slice(0, digits.length));
  return isInRange ? {strength: digits.length, span: highest - lowest, isComplete: false} : null;
}

function isMoreSpecific(candidate_match: BrandMatch, current_match: BrandMatch): boolean {
  return candidate_match.strength === current_match.strength ? candidate_match.span < current_match.span : candidate_match.strength > current_match.strength;
}

function isStronger(candidate_match: BrandMatch, current_match: BrandMatch): boolean {
  return candidate_match.isComplete === current_match.isComplete ? isMoreSpecific(candidate_match, current_match) : candidate_match.isComplete;
}

function matchBrand(digits: string, brand_rule: CardBrandRule): BrandMatch | null {
  return brand_rule.prefixes.reduce<BrandMatch | null>((best_match, prefix) => {
    const prefixMatch = matchPrefix(digits, prefix);
    if (prefixMatch === null) {
      return best_match;
    }
    const brandMatch = {rule: brand_rule, ...prefixMatch};
    return best_match === null || isStronger(brandMatch, best_match) ? brandMatch : best_match;
  }, null);
}

function findBrandRule(digits: string): CardBrandRule | null {
  const brandMatches = CARD_BRAND_RULES.map((brand_rule) => matchBrand(digits, brand_rule)).filter((brand_match) => brand_match !== null);
  const [firstMatch, ...otherMatches] = brandMatches;
  if (firstMatch === undefined) {
    return null;
  }
  if (otherMatches.length > 0 && !brandMatches.every((brand_match) => brand_match.isComplete)) {
    return null;
  }
  return otherMatches.reduce((best_match, brand_match) => (isMoreSpecific(brand_match, best_match) ? brand_match : best_match), firstMatch).rule;
}

function hasValidCheckDigit(digits: string): boolean {
  let digitSum = 0;
  for (let position = 0; position < digits.length; position += 1) {
    const digit = digits.charCodeAt(digits.length - 1 - position) - DIGIT_ZERO_CODE;
    const weightedDigit = position % DOUBLING_FACTOR === 1 ? digit * DOUBLING_FACTOR : digit;
    digitSum += weightedDigit > HIGHEST_DIGIT ? weightedDigit - HIGHEST_DIGIT : weightedDigit;
  }
  return digitSum % CHECK_MODULUS === 0;
}

function readAcceptedBrands(validator_options: FpCardNumberOptions): readonly FpCardBrand[] {
  if (validator_options.brands === undefined) {
    return [];
  }
  const supportedBrands: readonly FpCardBrand[] = Object.values(FpCardBrand);
  const requestedBrands = [...new Set(validator_options.brands)];
  const acceptedBrands = requestedBrands.filter((brand) => supportedBrands.includes(brand));
  const ignoredBrands = requestedBrands.filter((brand) => !supportedBrands.includes(brand));
  if (ignoredBrands.length > 0) {
    warnOnceInDevelopment(`fpCardNumber accepts only ${supportedBrands.join(', ')}, so it ignores ${ignoredBrands.join(', ')}.`);
  }
  if (acceptedBrands.length === 0) {
    warnOnceInDevelopment('fpCardNumber received no supported brands, so it accepts every brand.');
  }
  return acceptedBrands;
}

function isRejectedBrand(brand_rule: CardBrandRule | null, digits: string, accepted_brands: readonly FpCardBrand[]): boolean {
  if (accepted_brands.length === 0) {
    return false;
  }
  return brand_rule === null ? digits.length >= Math.min(...UNKNOWN_BRAND_LENGTHS) : !accepted_brands.includes(brand_rule.brand);
}

function findFailure(control_value: unknown, validator_options: FpCardNumberOptions, accepted_brands: readonly FpCardBrand[]): Omit<FpCardNumberError, 'message'> | null {
  const digits = isString(control_value) ? readDigits(control_value, validator_options.strict === true) : null;
  if (digits === null) {
    return {reason: 'format', brand: null, lengths: [], acceptedBrands: accepted_brands};
  }
  const brandRule = findBrandRule(digits);
  const brandFailure = {brand: brandRule?.brand ?? null, lengths: brandRule?.lengths ?? UNKNOWN_BRAND_LENGTHS, acceptedBrands: accepted_brands};
  if (isRejectedBrand(brandRule, digits, accepted_brands)) {
    return {reason: 'brand', ...brandFailure};
  }
  if (!brandFailure.lengths.includes(digits.length)) {
    return {reason: 'length', ...brandFailure};
  }
  if ((brandRule?.hasCheckDigit ?? true) && !hasValidCheckDigit(digits)) {
    return {reason: 'checksum', ...brandFailure};
  }
  return null;
}

function formatLengths(lengths: readonly number[]): string {
  const firstLength = Math.min(...lengths);
  const lastLength = Math.max(...lengths);
  if (lastLength > firstLength + 1 && lastLength - firstLength === lengths.length - 1) {
    return `${String(firstLength)} to ${String(lastLength)}`;
  }
  return new Intl.ListFormat('en', {type: 'disjunction'}).format(lengths.map((length) => String(length)));
}

function formatEnglishMessage(error_parameters: FpErrorParameters<FpCardNumberError>): string {
  switch (error_parameters.reason) {
    case 'format': {
      return 'Enter the card number using digits only.';
    }
    case 'brand': {
      return `Only ${new Intl.ListFormat('en', {type: 'conjunction'}).format(error_parameters.acceptedBrands.map((brand) => fpCardBrandName(brand)))} cards are accepted.`;
    }
    case 'length': {
      const subject = error_parameters.brand === null ? 'Card numbers' : `${fpCardBrandName(error_parameters.brand)} card numbers`;
      return `${subject} have ${formatLengths(error_parameters.lengths)} digits.`;
    }
    case 'checksum': {
      return 'Check the card number for typos.';
    }
  }
}

/**
 * Detects the brand of a full or partial card number, e.g. to show a brand icon while the user types. Surrounding
 * whitespace is ignored, and so are spaces and hyphens between digits. Returns `null` for `null`, `undefined`, an empty
 * value, a value with other characters or misplaced separators, or digits that several brands can still start with
 * (e.g. `5`) or no known brand uses. When two brands claim the same prefix equally, the one with the narrower range
 * wins, so Verve numbers (`506099`–`506198`) are Verve rather than Maestro, unlike the credit-card-type data source.
 *
 * @param card_number - Card number, full or partial.
 * @returns The detected brand, or `null`.
 *
 * @example
 * ```ts
 * fpDetectCardBrand('4111 1111'); // 'visa'
 * fpDetectCardBrand('37'); // 'american-express'
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpcardnumber
 */
export function fpDetectCardBrand(card_number: string | null | undefined): FpCardBrand | null {
  if (!isString(card_number)) {
    return null;
  }
  const digits = readDigits(card_number, false);
  return digits === null ? null : findBrandRule(digits)?.brand ?? null;
}

export function checkCardNumber(control_value: unknown, validator_options: FpCardNumberOptions): FpCardNumberError | null {
  if (isEmptyValue(control_value)) {
    return null;
  }
  const errorParameters = findFailure(control_value, validator_options, readAcceptedBrands(validator_options));
  if (errorParameters === null) {
    return null;
  }
  const message = resolveMessage({
    validatorKey: CARD_NUMBER_VALIDATOR_KEY,
    englishMessage: formatEnglishMessage,
    errorParameters,
    inlineLocale: validator_options.locale,
    inlineMessage: validator_options.message
  });
  return {...errorParameters, message};
}
