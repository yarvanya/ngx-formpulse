import type {SchemaPath} from '@angular/forms/signals';
import {checkMobilePhone, type FpMobilePhoneOptions, type FpMobilePhoneRules, MOBILE_PHONE_VALIDATOR_KEY} from '../validators/mobile-phone/mobile-phone';
import {isFunction} from '../utilities/core.utility';
import {applySignalValidator} from './apply-signal-validator';

type RulesSource = FpMobilePhoneRules | (() => FpMobilePhoneRules);
type OptionsSource = FpMobilePhoneOptions | (() => FpMobilePhoneOptions);

function readSource<TValue>(value_source: TValue | (() => TValue)): TValue {
  return isFunction(value_source) ? value_source() : value_source;
}

/**
 * Validates a Signal Forms field as a mobile phone number of the countries whose rules are passed.
 *
 * Import the rules from `ngx-formpulse/mobile-phones`. The rules and the options may be functions, read on every
 * validation, so the field can follow a country select. The error has `kind: 'fpMobilePhone'`, a `reason` and the
 * same payload as in Reactive Forms.
 *
 * @param schema_path - Field to validate.
 * @param rules - Rule of one country, a list of rules, or a function returning them.
 * @param validator_options - Locale, custom message and the allowed way of writing the number, or a function returning them.
 *
 * @example
 * ```ts
 * form(model, (path) => {
 *   fpMobilePhone(path.phone, fpMobilePhoneUa);
 *   fpMobilePhone(path.contactPhone, () => rulesOf(model().country), {internationalPrefixes: [FpPhonePrefix.Plus]});
 * });
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpmobilephone
 */
export function fpMobilePhone<TValue extends string | null | undefined>(schema_path: SchemaPath<TValue>, rules: RulesSource, validator_options: OptionsSource = {}): void {
  applySignalValidator(schema_path, MOBILE_PHONE_VALIDATOR_KEY, (control_value) => checkMobilePhone(control_value, readSource(rules), readSource(validator_options)));
}
