import type {ValidatorFn} from '@angular/forms';
import {toReactiveValidator} from '../../adapters/to-reactive-validator';
import {CARD_NUMBER_VALIDATOR_KEY, checkCardNumber, type FpCardNumberOptions} from './card-number';

/**
 * Validates a payment card number: digits only, a length its brand uses and the Luhn check digit.
 *
 * Empty values (`''`, `null`, `undefined`) are valid; a value that is not a string is invalid. Surrounding whitespace,
 * spaces and hyphens between digits are accepted unless `strict` is set. The brand (Visa, Mastercard, American
 * Express, Diners Club, Troy, Discover, JCB, UnionPay, Maestro, Elo, Mir, Hiper, Hipercard, Naranja or Verve) is the
 * one whose prefix matches the most digits; `brands` limits the accepted brands, otherwise a number of no known brand
 * is valid with 12 to 19 digits. UnionPay numbers skip the Luhn check, as not all of them use it. The error reports
 * the first failed check (`format`, `brand`, `length`, `checksum`) and the detected brand. The value is never changed.
 *
 * @param validator_options - Accepted brands, strict digits, locale and custom message.
 * @returns A Reactive Forms validator reporting {@link FpCardNumberError} under `errors.fpCardNumber`.
 *
 * @example
 * ```ts
 * new FormControl('', [fpCardNumber()]);
 * new FormControl('', [fpCardNumber({brands: [FpCardBrand.Visa, FpCardBrand.Mastercard]})]);
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpcardnumber
 */
export function fpCardNumber(validator_options: FpCardNumberOptions = {}): ValidatorFn {
  return toReactiveValidator(CARD_NUMBER_VALIDATOR_KEY, (control_value) => checkCardNumber(control_value, validator_options));
}
