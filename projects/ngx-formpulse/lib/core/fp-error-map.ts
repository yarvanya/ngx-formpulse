import type {FpCardNumberError} from '../validators/card-number/card-number';
import type {FpEmailError} from '../validators/email/email';
import type {FpIbanError} from '../validators/iban/iban';
import type {FpMatchError} from '../validators/match/match';
import type {FpMobilePhoneError} from '../validators/mobile-phone/mobile-phone';
import type {FpPasswordError} from '../validators/password/password';
import type {FpPostCodeError} from '../validators/post-code/post-code';
import type {FpRequiredError} from '../validators/required/required';
import type {FpUrlError} from '../validators/url/url';

/**
 * Maps every FormPulse validator key (e.g. `fpPostCode`) to the type of its error.
 *
 * Locale packs and application-wide message overrides are typed from this map, so a new validator
 * cannot ship without a message in every locale.
 *
 * @example
 * ```ts
 * type PostCodeError = FpErrorMap['fpPostCode'];
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#errors
 */
export interface FpErrorMap {
  readonly fpCardNumber: FpCardNumberError;
  readonly fpEmail: FpEmailError;
  readonly fpIban: FpIbanError;
  readonly fpMatch: FpMatchError;
  readonly fpMobilePhone: FpMobilePhoneError;
  readonly fpPassword: FpPasswordError;
  readonly fpPostCode: FpPostCodeError;
  readonly fpRequired: FpRequiredError;
  readonly fpUrl: FpUrlError;
}

/**
 * Key of a FormPulse validator; equals the error key in `control.errors`.
 *
 * @example
 * ```ts
 * const validatorKey: FpValidatorKey = 'fpPostCode';
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#errors
 */
export type FpValidatorKey = keyof FpErrorMap;
