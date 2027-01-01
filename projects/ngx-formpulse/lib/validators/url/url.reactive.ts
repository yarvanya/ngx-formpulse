import type {ValidatorFn} from '@angular/forms';
import {toReactiveValidator} from '../../adapters/to-reactive-validator';
import {checkUrl, type FpUrlOptions, URL_VALIDATOR_KEY} from './url';

/**
 * Validates a web address that can be used as a link.
 *
 * Empty values (`''`, `null`, `undefined`) are valid; a blank string is invalid. By default the address starts with
 * `https://` or `http://` (other schemes from {@link FpUrlProtocol} on request; `javascript:`, `data:`, `mailto:` and
 * `file:` never), the host is a domain with a top-level domain (Unicode and punycode domains are valid), a port
 * 1–65535 is allowed, and the address has at most 2048 characters. A user name or password before the host is never
 * valid. Options accept an address without the scheme, `localhost` and IP addresses. Checks the format, not that the
 * site exists; the control value is never changed.
 *
 * @param validator_options - Protocols, scheme requirement, `localhost` and IP hosts, strict matching, locale and
 * custom message.
 * @returns A Reactive Forms validator reporting {@link FpUrlError} under `errors.fpUrl`.
 *
 * @example
 * ```ts
 * new FormControl('', [fpUrl()]);
 * new FormControl('', [fpUrl({protocols: [FpUrlProtocol.Https], requireProtocol: false})]);
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpurl
 */
export function fpUrl(validator_options: FpUrlOptions = {}): ValidatorFn {
  return toReactiveValidator(URL_VALIDATOR_KEY, (control_value) => checkUrl(control_value, validator_options));
}
