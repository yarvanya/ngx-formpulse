import type {SchemaPath} from '@angular/forms/signals';
import {checkEmail, EMAIL_VALIDATOR_KEY, type FpEmailOptions} from '../validators/email/email';
import {isFunction} from '../utilities/core.utility';
import {applySignalValidator} from './apply-signal-validator';

/**
 * Validates a Signal Forms field as an email address: the HTML5 `type=email` grammar tightened with
 * RFC 5321, RFC 5322 and RFC 1035 rules.
 *
 * Empty values (`''`, `null`, `undefined`) are valid; a blank string is invalid. The local part has
 * 1–64 RFC 5322 `atext` characters with dots only between them; the domain has at least two labels of
 * letters, digits and inner hyphens (1–63 each, 253 in total) and ends with a top-level domain of
 * 2+ letters or a punycode `xn--` label; the address has at most 254 characters. ASCII only: quoted
 * local parts, IP-address domains and display names are invalid. Surrounding whitespace is ignored unless
 * `strict` is set. Checks the format, not that the mailbox exists. The error has `kind: 'fpEmail'` and the
 * same payload as in Reactive Forms. Options may be a function, read on every validation, so they can follow
 * signals.
 *
 * @param schema_path - Field to validate.
 * @param validator_options - Locale, custom message and strict matching, or a function returning them.
 *
 * @example
 * ```ts
 * form(model, (path) => {
 *   fpEmail(path.email);
 *   fpEmail(path.backupEmail, () => ({strict: isStrict()}));
 * });
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpemail
 */
export function fpEmail<TValue extends string | null | undefined>(
  schema_path: SchemaPath<TValue>,
  validator_options: FpEmailOptions | (() => FpEmailOptions) = {}
): void {
  applySignalValidator(schema_path, EMAIL_VALIDATOR_KEY, (control_value) => checkEmail(control_value, isFunction(validator_options) ? validator_options() : validator_options));
}
