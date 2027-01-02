import type {AbstractControl, ValidationErrors, ValidatorFn} from '@angular/forms';
import {warnOnceInDevelopment} from '../../core/development-warning';
import {isEmptyValue} from '../../core/empty-value';
import {isString} from '../../utilities/core.utility';
import {checkMatch, type FpMatchOptions, MATCH_VALIDATOR_KEY} from './match';

const WATCHED_CONTROLS = new WeakMap<AbstractControl, WeakSet<AbstractControl>>();

const REVALIDATING_CONTROLS = new Set<AbstractControl>();

function revalidate(control: AbstractControl): void {
  if (REVALIDATING_CONTROLS.has(control)) {
    return;
  }
  REVALIDATING_CONTROLS.add(control);
  try {
    control.updateValueAndValidity();
  } finally {
    REVALIDATING_CONTROLS.delete(control);
  }
}

function watchOtherControl(control: AbstractControl, other_control: AbstractControl): void {
  const watchedControls = WATCHED_CONTROLS.get(control) ?? new WeakSet<AbstractControl>();
  if (watchedControls.has(other_control)) {
    return;
  }
  watchedControls.add(other_control);
  WATCHED_CONTROLS.set(control, watchedControls);
  other_control.valueChanges.subscribe(() => {
    revalidate(control);
  });
}

function revalidateInGroup(control: AbstractControl, other_name: string): void {
  queueMicrotask(() => {
    if (control.parent === null) {
      warnOnceInDevelopment(`fpMatch looks for the control ${other_name} in the form group of the validated control, but the control has no group, so it accepts the value.`);
      return;
    }
    control.updateValueAndValidity();
  });
}

function findOtherControl(control: AbstractControl, other_field: string | AbstractControl): AbstractControl | null {
  if (!isString(other_field)) {
    return other_field;
  }
  if (control.parent === null) {
    if (!isEmptyValue(control.value)) {
      revalidateInGroup(control, other_field);
    }
    return null;
  }
  const otherControl = control.parent.get(other_field);
  if (otherControl === null) {
    warnOnceInDevelopment(`fpMatch found no control ${other_field} in the form group of the validated control, so it accepts the value.`);
  }
  return otherControl;
}

/**
 * Checks that a repeat field (e.g. "Repeat password") equals another field and reports the error on the repeat field,
 * so it shows under that field without a custom error state matcher.
 *
 * Put the validator on the repeat control and pass the name (or path) of the original control in the same form
 * group, or the original control itself. The repeat control is validated again whenever the original control
 * changes. Empty values (`''`, `null`, `undefined`) of the repeat field are valid; use `fpRequired` to require them.
 * Strings are compared exactly, letter case and spaces included, unless `ignoreCase` or `ignoreWhitespace` is set;
 * other values match only when they are the same value. A name that does not resolve to a control warns once in
 * development mode and the value is valid.
 *
 * @param other_field - Name or path of the original control in the same form group, or the original control.
 * @param validator_options - Kind of field for the message, case and whitespace comparison, locale and custom message.
 * @returns A Reactive Forms validator reporting {@link FpMatchError} under `errors.fpMatch`.
 *
 * @example
 * ```ts
 * new FormGroup({
 *   password: new FormControl('', [fpPassword()]),
 *   passwordConfirmation: new FormControl('', [fpMatch('password', {subject: FpMatchSubject.Password})])
 * });
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpmatch
 */
export function fpMatch(other_field: string | AbstractControl, validator_options: FpMatchOptions = {}): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const otherControl = findOtherControl(control, other_field);
    if (otherControl === null) {
      return null;
    }
    watchOtherControl(control, otherControl);
    const validationError = checkMatch(control.value, otherControl.value, validator_options);
    return validationError === null ? null : {[MATCH_VALIDATOR_KEY]: validationError};
  };
}
