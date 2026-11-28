import type {SchemaPath} from '@angular/forms/signals';
import {checkIban, type FpIbanCountries, type FpIbanOptions, IBAN_VALIDATOR_KEY, readIbanArguments} from '../validators/iban/iban';
import {isFunction} from '../utilities/core.utility';
import {applySignalValidator} from './apply-signal-validator';

type CountriesSource = FpIbanCountries | (() => FpIbanCountries);
type OptionsSource = FpIbanOptions | (() => FpIbanOptions);

function readSource<TValue>(value_source: TValue | (() => TValue)): TValue {
  return isFunction(value_source) ? value_source() : value_source;
}

/**
 * Validates a Signal Forms field as an IBAN of any country of the official IBAN Registry.
 *
 * Checks the country code, length, BBAN structure, mod 97-10 and national check digits. Accepts the print
 * notation unless `strict: true`; `sepa: true` limits it to the SEPA zone. The error has `kind: 'fpIban'`,
 * a `reason` and the same payload as in Reactive Forms. Options may be a function, read on every validation.
 *
 * @param schema_path - Field to validate.
 * @param validator_options - Locale, custom message, strict matching and the SEPA restriction, or a function returning them.
 *
 * @example
 * ```ts
 * form(model, (path) => {
 *   fpIban(path.iban);
 *   fpIban(path.payoutIban, {sepa: true});
 * });
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpiban
 */
export function fpIban<TValue extends string | null | undefined>(schema_path: SchemaPath<TValue>, validator_options?: OptionsSource): void;
/**
 * Validates a Signal Forms field as an IBAN of one country or a list of countries (`null` or an empty list:
 * any registry country). The countries and the options may be functions, read on every validation, so the rule
 * follows another field of the form.
 *
 * @param schema_path - Field to validate.
 * @param countries - Country, list of countries, `null`, or a function returning one of them.
 * @param validator_options - Locale, custom message, strict matching and the SEPA restriction, or a function returning them.
 *
 * @example
 * ```ts
 * form(model, (path) => {
 *   fpIban(path.iban, FpCountry.UA);
 *   fpIban(path.payoutIban, () => model().payoutCountries);
 * });
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpiban
 */
export function fpIban<TValue extends string | null | undefined>(schema_path: SchemaPath<TValue>, countries: CountriesSource, validator_options?: OptionsSource): void;
export function fpIban<TValue extends string | null | undefined>(
  schema_path: SchemaPath<TValue>,
  countries_or_options?: CountriesSource | OptionsSource,
  validator_options?: OptionsSource
): void {
  applySignalValidator(schema_path, IBAN_VALIDATOR_KEY, (control_value) => {
    const [countries, ibanOptions] = readIbanArguments(readSource(countries_or_options), readSource(validator_options));
    return checkIban(control_value, countries, ibanOptions);
  });
}
