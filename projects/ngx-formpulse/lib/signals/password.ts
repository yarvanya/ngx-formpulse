import type {SchemaPath} from '@angular/forms/signals';
import {checkPassword, type FpPasswordOptions, PASSWORD_VALIDATOR_KEY} from '../validators/password/password';
import {isFunction} from '../utilities/core.utility';
import {applySignalValidator} from './apply-signal-validator';

/**
 * Validates a Signal Forms field as a new password against a policy and reports every unmet rule at once.
 *
 * Empty values (`''`, `null`, `undefined`) are valid; a value of whitespace only is invalid. By default the password
 * has 8 to 64 characters, counted in Unicode code points (NIST SP 800-63B), and every character is accepted, spaces
 * and Unicode included. Options add minimum counts of lowercase letters, uppercase letters, digits and symbols, forbid
 * whitespace or non-ASCII characters, limit repeated characters and reject listed passwords, such as
 * `fpCommonPasswords` from `ngx-formpulse/common-passwords`. The error has `kind: 'fpPassword'` and the same payload
 * as in Reactive Forms. Options may be a function, read on every validation, so they can follow signals.
 *
 * @param schema_path - Field to validate.
 * @param validator_options - Length, character classes, allowed characters, repetition, forbidden passwords, locale
 * and custom message, or a function returning them.
 *
 * @example
 * ```ts
 * form(model, (path) => {
 *   fpPassword(path.password);
 *   fpPassword(path.adminPassword, () => ({minLength: 15, forbiddenPasswords: fpCommonPasswords}));
 * });
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fppassword
 */
export function fpPassword<TValue extends string | null | undefined>(
  schema_path: SchemaPath<TValue>,
  validator_options: FpPasswordOptions | (() => FpPasswordOptions) = {}
): void {
  applySignalValidator(schema_path, PASSWORD_VALIDATOR_KEY, (control_value) => checkPassword(control_value, isFunction(validator_options) ? validator_options() : validator_options));
}
