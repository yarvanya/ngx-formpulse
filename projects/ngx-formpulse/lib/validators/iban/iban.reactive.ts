import type {ValidatorFn} from '@angular/forms';
import {toReactiveValidator} from '../../adapters/to-reactive-validator';
import {checkIban, type FpIbanCountries, type FpIbanOptions, IBAN_VALIDATOR_KEY, readIbanArguments} from './iban';

/**
 * Validates an IBAN of any country of the official IBAN Registry.
 *
 * Checks the country code, the country's length and BBAN structure, the ISO 7064 mod 97-10 check digits and,
 * for 17 countries, the national check digits. Accepts the print notation (spaces, lower case) unless
 * `strict: true`; `sepa: true` limits it to the SEPA zone. Empty values are valid; a blank string is invalid.
 * The error carries the `reason` of the failure. Checks the format, not that the account exists.
 *
 * @param validator_options - Locale, custom message, strict matching and the SEPA restriction.
 * @returns A Reactive Forms validator reporting {@link FpIbanError} under `errors.fpIban`.
 *
 * @example
 * ```ts
 * new FormControl('', [fpIban()]);
 * new FormControl('', [fpIban({sepa: true})]);
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpiban
 */
export function fpIban(validator_options?: FpIbanOptions): ValidatorFn;
/**
 * Validates an IBAN of one country or of a list of countries (`null` or an empty list: any registry country).
 *
 * In the EU, payees of euro transfers and direct debits must accept IBANs of every SEPA country (SEPA
 * Regulation 260/2012, Article 9); restrict to one country only where the law allows it.
 *
 * @param countries - Country, list of countries, or `null` for any IBAN Registry country.
 * @param validator_options - Locale, custom message, strict matching and the SEPA restriction.
 * @returns A Reactive Forms validator reporting {@link FpIbanError} under `errors.fpIban`.
 *
 * @example
 * ```ts
 * new FormControl('', [fpIban(FpCountry.UA)]);
 * new FormControl('', [fpIban([FpCountry.PL, FpCountry.DE], {strict: true})]);
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpiban
 */
export function fpIban(countries: FpIbanCountries, validator_options?: FpIbanOptions): ValidatorFn;
export function fpIban(countries_or_options?: FpIbanCountries | FpIbanOptions, validator_options?: FpIbanOptions): ValidatorFn {
  const [countries, ibanOptions] = readIbanArguments(countries_or_options, validator_options);
  return toReactiveValidator(IBAN_VALIDATOR_KEY, (control_value) => checkIban(control_value, countries, ibanOptions));
}
