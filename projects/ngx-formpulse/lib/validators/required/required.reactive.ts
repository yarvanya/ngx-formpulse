import type {ValidatorFn} from '@angular/forms';
import {toReactiveValidator} from '../../adapters/to-reactive-validator';
import {checkRequired, type FpRequiredOptions, REQUIRED_VALIDATOR_KEY} from './required';

/**
 * Requires a value of any type.
 *
 * Missing: `null`, `undefined`, an empty or blank string (spaces, non-breaking spaces, tabs, zero-width characters),
 * `NaN` (also boxed), an invalid `Date`, and an empty array, typed array, `ArrayBuffer`, `Set`, `Map` or `FileList`
 * (also from another frame). Filled: every other value, including `0`, `false` and `{}`. An untouched checkbox
 * (`null`) is missing; `false` is a real answer. The control value is never modified.
 *
 * Angular Material shows the asterisk and sets `aria-required` only when the control has Angular's own
 * `Validators.required`, so for the required marker use `[fpRequired(), Validators.required]` with `fpRequired`
 * first: its message is then the first error, and `Validators.required` never rejects `0` or `false`. Do not add
 * the HTML `required` attribute: it adds a second required validator.
 *
 * @param validator_options - Locale and custom message.
 * @returns A Reactive Forms validator reporting {@link FpRequiredError} under `errors.fpRequired`.
 *
 * @example
 * ```ts
 * new FormControl('', [fpRequired()]);
 * new FormControl('', [fpRequired(), Validators.required]);
 * new FormControl<number | null>(null, [fpRequired({message: 'Enter a quantity.'})]);
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fprequired
 */
export function fpRequired(validator_options: FpRequiredOptions = {}): ValidatorFn {
  return toReactiveValidator(REQUIRED_VALIDATOR_KEY, (control_value) => checkRequired(control_value, validator_options));
}
