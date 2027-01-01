import type {SchemaPath} from '@angular/forms/signals';
import {checkUrl, type FpUrlOptions, URL_VALIDATOR_KEY} from '../validators/url/url';
import {isFunction} from '../utilities/core.utility';
import {applySignalValidator} from './apply-signal-validator';

/**
 * Validates a Signal Forms field as a web address that can be used as a link.
 *
 * Empty values (`''`, `null`, `undefined`) are valid; a blank string is invalid. By default the address starts with
 * `https://` or `http://` (other schemes from {@link FpUrlProtocol} on request; `javascript:`, `data:`, `mailto:` and
 * `file:` never), the host is a domain with a top-level domain (Unicode and punycode domains are valid), a port
 * 1–65535 is allowed, and the address has at most 2048 characters. A user name or password before the host is never
 * valid. Options accept an address without the scheme, `localhost` and IP addresses. Surrounding whitespace is
 * ignored unless `strict` is set. Checks the format, not that the site exists. The error has `kind: 'fpUrl'` and the
 * same payload as in Reactive Forms. Options may be a function, read on every validation, so they can follow signals.
 *
 * @param schema_path - Field to validate.
 * @param validator_options - Protocols, scheme requirement, `localhost` and IP hosts, strict matching, locale and
 * custom message, or a function returning them.
 *
 * @example
 * ```ts
 * form(model, (path) => {
 *   fpUrl(path.website);
 *   fpUrl(path.callbackUrl, () => ({allowLocalhost: isDevelopment()}));
 * });
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpurl
 */
export function fpUrl<TValue extends string | null | undefined>(
  schema_path: SchemaPath<TValue>,
  validator_options: FpUrlOptions | (() => FpUrlOptions) = {}
): void {
  applySignalValidator(schema_path, URL_VALIDATOR_KEY, (control_value) => checkUrl(control_value, isFunction(validator_options) ? validator_options() : validator_options));
}
