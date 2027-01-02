import type {SchemaPath} from '@angular/forms/signals';
import {CARD_NUMBER_VALIDATOR_KEY, checkCardNumber, type FpCardNumberOptions} from '../validators/card-number/card-number';
import {isFunction} from '../utilities/core.utility';
import {applySignalValidator} from './apply-signal-validator';

/**
 * Validates a Signal Forms field as a payment card number: digits only, a length its brand uses and the Luhn check
 * digit.
 *
 * Empty values (`''`, `null`, `undefined`) are valid. Surrounding whitespace, spaces and hyphens between digits are
 * accepted unless `strict` is set. `brands` limits the accepted brands, otherwise a number of no known brand is valid
 * with 12 to 19 digits. UnionPay numbers skip the Luhn check. The error has `kind: 'fpCardNumber'` and the same
 * payload as in Reactive Forms. Options may be a function, read on every validation, so they can follow signals.
 *
 * @param schema_path - Field to validate.
 * @param validator_options - Accepted brands, strict digits, locale and custom message, or a function returning them.
 *
 * @example
 * ```ts
 * form(model, (path) => {
 *   fpCardNumber(path.cardNumber, {brands: [FpCardBrand.Visa, FpCardBrand.Mastercard]});
 * });
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpcardnumber
 */
export function fpCardNumber<TValue extends string | null | undefined>(
  schema_path: SchemaPath<TValue>,
  validator_options: FpCardNumberOptions | (() => FpCardNumberOptions) = {}
): void {
  applySignalValidator(schema_path, CARD_NUMBER_VALIDATOR_KEY, (control_value) => checkCardNumber(control_value, isFunction(validator_options) ? validator_options() : validator_options));
}
