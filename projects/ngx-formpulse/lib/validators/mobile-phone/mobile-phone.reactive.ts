import type {ValidatorFn} from '@angular/forms';
import {toReactiveValidator} from '../../adapters/to-reactive-validator';
import {checkMobilePhone, type FpMobilePhoneOptions, type FpMobilePhoneRules, MOBILE_PHONE_VALIDATOR_KEY} from './mobile-phone';

/**
 * Validates a mobile phone number of the countries whose rules are passed.
 *
 * Import the rules of the countries you serve from `ngx-formpulse/mobile-phones` (e.g. `fpMobilePhoneUa`), or
 * `fpMobilePhoneAll` for every country; only the imported rules reach the bundle. Every way of writing the number is
 * allowed by default; `callingCode`, `internationalPrefixes`, `separators`, `parentheses` and `nationalPrefix`
 * narrow it. Landlines are invalid, except where a
 * country does not separate them from mobiles (North American Numbering Plan). Empty values are valid; a blank
 * string is invalid. The error carries the `reason` of the failure. Checks the format, not that the number is live.
 *
 * @param rules - Rule of one country or a list of rules, from `ngx-formpulse/mobile-phones`.
 * @param validator_options - Locale, custom message and the allowed way of writing the number.
 * @returns A Reactive Forms validator reporting {@link FpMobilePhoneError} under `errors.fpMobilePhone`.
 *
 * @example
 * ```ts
 * import {fpMobilePhoneUa, fpMobilePhonePl} from 'ngx-formpulse/mobile-phones';
 *
 * new FormControl('', [fpMobilePhone(fpMobilePhoneUa)]);
 * new FormControl('', [fpMobilePhone([fpMobilePhoneUa, fpMobilePhonePl], {callingCode: FpPhoneRequirement.Required, separators: []})]);
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpmobilephone
 */
export function fpMobilePhone(rules: FpMobilePhoneRules, validator_options: FpMobilePhoneOptions = {}): ValidatorFn {
  return toReactiveValidator(MOBILE_PHONE_VALIDATOR_KEY, (control_value) => checkMobilePhone(control_value, rules, validator_options));
}
