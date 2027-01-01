import {warnOnceInDevelopment} from '../../core/development-warning';
import {isBlankText, isEmptyValue} from '../../core/empty-value';
import type {FpError, FpErrorParameters} from '../../core/fp-error';
import type {FpBaseOptions} from '../../core/fp-options';
import {resolveMessage} from '../../core/message-resolver';
import {normalizeLetterCase} from '../../core/normalize';
import {FpCountry} from '../../enums/fp-country';
import {isString} from '../../utilities/core.utility';
import {IBAN_RULES, type IbanRule} from './iban.data';
import {computeModulo97, IBAN_NATIONAL_CHECKS, toIbanDigits} from './iban-national-checks';

/**
 * Reason of an {@link FpIbanError}: the first check the value failed.
 *
 * - `characters`: a character other than letters, digits and spaces (in strict mode: other than capital letters and digits).
 * - `notation`: in strict mode, spaces or lower-case letters in an otherwise well-formed IBAN (the electronic notation
 *   is required).
 * - `country`: the first two letters are not a country of the IBAN Registry.
 * - `countryNotAllowed`: the country is outside the requested country, list or SEPA zone.
 * - `length`: the length differs from the country's IBAN length.
 * - `structure`: letters and digits are not where the country's format expects them.
 * - `checksum`: the check digits (mod 97 or national) do not match, usually a typo.
 *
 * @example
 * ```ts
 * const reason: FpIbanErrorReason = 'checksum';
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpiban
 */
export type FpIbanErrorReason = 'characters' | 'checksum' | 'country' | 'countryNotAllowed' | 'length' | 'notation' | 'structure';

/**
 * Error of {@link fpIban}, reported under `errors.fpIban`.
 *
 * - `reason`: the first failed check, see {@link FpIbanErrorReason}.
 * - `country`: the country of the value when its code is an `FpCountry` member, otherwise `null`.
 * - `length`: that country's IBAN length, otherwise `null`.
 * - `message`: the resolved, localized message.
 *
 * @example
 * ```ts
 * const ibanError: FpIbanError | undefined = control.errors?.['fpIban'];
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpiban
 */
export type FpIbanError = FpError<{reason: FpIbanErrorReason; country: FpCountry | null; length: number | null}>;

/**
 * Options of {@link fpIban}.
 *
 * - `locale`: message locale for this validator only.
 * - `message`: custom message (string or function of the error).
 * - `strict`: accept only the electronic notation (upper case, no spaces); by default whitespace is ignored
 *   and letters are compared case-insensitively.
 * - `sepa`: accept only IBANs of the SEPA zone.
 *
 * @example
 * ```ts
 * fpIban({sepa: true, strict: true});
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpiban
 */
export interface FpIbanOptions extends FpBaseOptions<FpIbanError> {
  readonly strict?: boolean;
  readonly sepa?: boolean;
}

/**
 * Countries accepted by {@link fpIban}: one country, a list, or `null` (or an empty list) for any IBAN Registry
 * country.
 *
 * @example
 * ```ts
 * const countries: FpIbanCountries = [FpCountry.PL, FpCountry.DE];
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpiban
 */
export type FpIbanCountries = FpCountry | readonly FpCountry[] | null;

export const IBAN_VALIDATOR_KEY = 'fpIban';

const WHITESPACE = /\s+/g;
const ELECTRONIC_CHARACTERS = /^[A-Z0-9]+$/;
const CHECK_DIGITS = /^\d{2}$/;
const COUNTRY_CODE_END = 2;
const BBAN_START = 4;
const NO_COUNTRIES: readonly FpCountry[] = [];

interface IbanFailure {
  readonly reason: FpIbanErrorReason;
  readonly countryCode: string;
  readonly rule: IbanRule | undefined;
}

let countryCodes: ReadonlySet<string> | undefined;

function isCountryCode(country_code: string): country_code is FpCountry {
  countryCodes ??= new Set<string>(Object.values(FpCountry));
  return countryCodes.has(country_code);
}

function findIbanRule(country_code: string): IbanRule | undefined {
  return Object.hasOwn(IBAN_RULES, country_code) ? IBAN_RULES[country_code] : undefined;
}

function formatEnglishMessage(error_parameters: FpErrorParameters<FpIbanError>): string {
  switch (error_parameters.reason) {
    case 'characters': {
      return 'An IBAN contains only letters and digits.';
    }
    case 'notation': {
      return 'Enter the IBAN without spaces, in capital letters.';
    }
    case 'country': {
      return 'Check the country code at the start of the IBAN.';
    }
    case 'countryNotAllowed': {
      return 'IBANs of this country are not accepted.';
    }
    case 'length': {
      return `This IBAN must have ${String(error_parameters.length)} characters.`;
    }
    case 'structure': {
      return 'Some characters of this IBAN are not in the right place.';
    }
    case 'checksum': {
      return 'This IBAN is not valid. Check that every character is entered correctly.';
    }
  }
}

function normalizeIban(iban_text: string, is_strict: boolean): string {
  return is_strict ? iban_text : normalizeLetterCase(iban_text.replace(WHITESPACE, ''), false);
}

export function toCountryList(countries: FpIbanCountries | undefined): readonly FpCountry[] {
  if (countries === null || countries === undefined) {
    return NO_COUNTRIES;
  }
  return isString(countries) ? [countries] : countries;
}

function warnAboutCountriesWithoutIban(country_list: readonly FpCountry[]): void {
  for (const country of country_list) {
    if (findIbanRule(country) === undefined) {
      warnOnceInDevelopment(`fpIban received ${country}, which has no IBAN in the IBAN Registry, so no IBAN of it is valid.`);
    }
  }
}

function warnAboutCountriesOutsideSepa(country_list: readonly FpCountry[], validator_options: FpIbanOptions): void {
  if (validator_options.sepa !== true) {
    return;
  }
  for (const country of country_list) {
    if (findIbanRule(country)?.isSepa === false) {
      warnOnceInDevelopment(`fpIban received ${country} with sepa: true, but ${country} is outside the SEPA zone, so no IBAN of it is valid.`);
    }
  }
}

function isAllowedCountry(country_code: string, iban_rule: IbanRule, country_list: readonly FpCountry[], validator_options: FpIbanOptions): boolean {
  const isListed = country_list.length === 0 || (isCountryCode(country_code) && country_list.includes(country_code));
  return isListed && (validator_options.sepa !== true || iban_rule.isSepa);
}

function hasValidStructure(iban: string, iban_rule: IbanRule): boolean {
  return CHECK_DIGITS.test(iban.slice(COUNTRY_CODE_END, BBAN_START)) && iban_rule.bban.test(iban.slice(BBAN_START));
}

function hasValidCheckDigits(iban: string, iban_rule: IbanRule): boolean {
  const bban = iban.slice(BBAN_START);
  const isNationallyValid = iban_rule.nationalCheck === undefined || IBAN_NATIONAL_CHECKS[iban_rule.nationalCheck](bban);
  return isNationallyValid && computeModulo97(toIbanDigits(bban + iban.slice(0, BBAN_START))) === 1;
}

function findIbanFailure(iban: string, country_list: readonly FpCountry[], validator_options: FpIbanOptions): IbanFailure | null {
  const countryCode = iban.slice(0, COUNTRY_CODE_END);
  if (!ELECTRONIC_CHARACTERS.test(iban)) {
    return {reason: 'characters', countryCode, rule: undefined};
  }
  const ibanRule = findIbanRule(countryCode);
  if (ibanRule === undefined) {
    return {reason: 'country', countryCode, rule: undefined};
  }
  if (!isAllowedCountry(countryCode, ibanRule, country_list, validator_options)) {
    return {reason: 'countryNotAllowed', countryCode, rule: ibanRule};
  }
  if (iban.length !== ibanRule.length) {
    return {reason: 'length', countryCode, rule: ibanRule};
  }
  if (!hasValidStructure(iban, ibanRule)) {
    return {reason: 'structure', countryCode, rule: ibanRule};
  }
  return hasValidCheckDigits(iban, ibanRule) ? null : {reason: 'checksum', countryCode, rule: ibanRule};
}

function checkIbanText(control_value: unknown, country_list: readonly FpCountry[], validator_options: FpIbanOptions): IbanFailure | null {
  if (isBlankText(control_value) || !isString(control_value)) {
    return {reason: 'characters', countryCode: '', rule: undefined};
  }
  const isStrict = validator_options.strict ?? false;
  const iban = normalizeIban(control_value, isStrict);
  const tolerantIban = normalizeIban(control_value, false);
  if (isStrict && !ELECTRONIC_CHARACTERS.test(iban) && ELECTRONIC_CHARACTERS.test(tolerantIban)) {
    return {reason: 'notation', countryCode: tolerantIban.slice(0, COUNTRY_CODE_END), rule: undefined};
  }
  return findIbanFailure(iban, country_list, validator_options);
}

function isCountries(countries_or_options: FpIbanCountries | FpIbanOptions | undefined): countries_or_options is FpIbanCountries {
  return isString(countries_or_options) || countries_or_options === null || Array.isArray(countries_or_options);
}

export function readIbanArguments(
  countries_or_options: FpIbanCountries | FpIbanOptions | undefined,
  validator_options: FpIbanOptions | undefined
): readonly [FpIbanCountries, FpIbanOptions] {
  if (isCountries(countries_or_options)) {
    return [countries_or_options, validator_options ?? {}];
  }
  return [null, countries_or_options ?? validator_options ?? {}];
}

export function checkIban(control_value: unknown, countries: FpIbanCountries, validator_options: FpIbanOptions): FpIbanError | null {
  if (isEmptyValue(control_value)) {
    return null;
  }
  const countryList = toCountryList(countries);
  warnAboutCountriesWithoutIban(countryList);
  warnAboutCountriesOutsideSepa(countryList, validator_options);
  const ibanFailure = checkIbanText(control_value, countryList, validator_options);
  if (ibanFailure === null) {
    return null;
  }
  const errorParameters = {
    reason: ibanFailure.reason,
    country: isCountryCode(ibanFailure.countryCode) ? ibanFailure.countryCode : null,
    length: ibanFailure.rule?.length ?? null
  };
  const message = resolveMessage({
    validatorKey: IBAN_VALIDATOR_KEY,
    englishMessage: formatEnglishMessage,
    errorParameters,
    inlineLocale: validator_options.locale,
    inlineMessage: validator_options.message
  });
  return {...errorParameters, message};
}
