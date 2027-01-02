import type {ValidatorFn} from '@angular/forms';
import {toReactiveValidator} from '../../adapters/to-reactive-validator';
import {checkPassword, type FpPasswordOptions, PASSWORD_VALIDATOR_KEY} from './password';

/**
 * Validates a new password against a policy and reports every unmet rule at once.
 *
 * Empty values (`''`, `null`, `undefined`) are valid; a value of whitespace only is invalid. By default the password
 * has 8 to 64 characters, counted in Unicode code points (NIST SP 800-63B), and every character is accepted, spaces
 * and Unicode included. Options add minimum counts of lowercase letters, uppercase letters, digits and symbols, forbid
 * whitespace or non-ASCII characters, limit repeated characters and reject listed passwords, such as
 * `fpCommonPasswords` from `ngx-formpulse/common-passwords`. The value is never trimmed or changed.
 *
 * @param validator_options - Length, character classes, allowed characters, repetition, forbidden passwords, locale
 * and custom message.
 * @returns A Reactive Forms validator reporting {@link FpPasswordError} under `errors.fpPassword`.
 *
 * @example
 * ```ts
 * new FormControl('', [fpPassword()]);
 * new FormControl('', [fpPassword({minLength: 12, minDigits: 1, forbiddenPasswords: fpCommonPasswords})]);
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fppassword
 */
export function fpPassword(validator_options: FpPasswordOptions = {}): ValidatorFn {
  return toReactiveValidator(PASSWORD_VALIDATOR_KEY, (control_value) => checkPassword(control_value, validator_options));
}
