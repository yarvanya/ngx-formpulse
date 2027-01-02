import type {AbstractControl, ValidationErrors, ValidatorFn} from '@angular/forms';
import type {Subscription} from 'rxjs';
import {warnOnceInDevelopment} from '../../core/development-warning';
import {isEmptyValue} from '../../core/empty-value';
import {isString} from '../../utilities/core.utility';
import {checkMatch, type FpMatchOptions, MATCH_VALIDATOR_KEY} from './match';

interface MatchWatch {
  readonly otherControl: AbstractControl | null;
  readonly parentControl: AbstractControl | null;
  readonly subscriptions: readonly Subscription[];
}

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

function isInParent(control: AbstractControl): boolean {
  return control.parent === null || Object.values(control.parent.controls).includes(control);
}

function revalidateInGroup(control: AbstractControl): void {
  queueMicrotask(() => {
    if (control.parent !== null) {
      control.updateValueAndValidity();
    }
  });
}

function findOtherControl(control: AbstractControl, other_field: string | AbstractControl): AbstractControl | null {
  if (!isString(other_field)) {
    return other_field;
  }
  if (control.parent === null) {
    if (!isEmptyValue(control.value)) {
      revalidateInGroup(control);
    }
    return null;
  }
  const otherControl = control.parent.get(other_field);
  if (otherControl === null) {
    warnOnceInDevelopment(`fpMatch found no control ${other_field} in the form group of the validated control, so it accepts the value.`);
  }
  if (otherControl === control) {
    warnOnceInDevelopment(`fpMatch compares the control ${other_field} with itself, so it accepts every value.`);
    return null;
  }
  return otherControl;
}

/**
 * Checks that a repeat field (e.g. "Repeat password") equals another field and reports the error on the repeat field,
 * so it shows under that field without a custom error state matcher.
 *
 * Put the validator on the repeat control and pass the name (or path) of the original control in the same form
 * group, or the original control itself. The repeat control is validated again when the original control changes
 * its value or is replaced in the group (`setControl`, `addControl`). Changes made with `emitEvent: false` emit no
 * event, so call `updateValueAndValidity()` on the repeat control after them. Empty values (`''`, `null`,
 * `undefined`) of the repeat field are valid; use `fpRequired` to require them. Strings are compared exactly, letter
 * case and spaces included, unless `ignoreCase` or `ignoreWhitespace` is set; other values match only when they are
 * the same value. A name that does not resolve to a control warns once in development mode and the value is valid.
 * The validator stops watching the original control once it is removed from the repeat control or the repeat control
 * is removed from its group.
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
  const matchWatches = new WeakMap<AbstractControl, MatchWatch>();

  function stopWatching(control: AbstractControl): void {
    matchWatches.get(control)?.subscriptions.forEach((subscription) => {
      subscription.unsubscribe();
    });
    matchWatches.delete(control);
  }

  function isWatched(control: AbstractControl): boolean {
    if (control.hasValidator(matchValidator) && isInParent(control)) {
      return true;
    }
    stopWatching(control);
    return false;
  }

  function watchControls(control: AbstractControl, other_control: AbstractControl | null): void {
    const currentWatch = matchWatches.get(control);
    if (currentWatch?.otherControl === other_control && currentWatch.parentControl === control.parent) {
      return;
    }
    stopWatching(control);
    const subscriptions: Subscription[] = [];
    if (other_control !== null) {
      subscriptions.push(other_control.valueChanges.subscribe(() => {
        if (isWatched(control)) {
          revalidate(control);
        }
      }));
    }
    const parentControl = control.parent;
    if (isString(other_field) && parentControl !== null) {
      subscriptions.push(parentControl.valueChanges.subscribe(() => {
        if (isWatched(control) && parentControl.get(other_field) !== other_control) {
          revalidate(control);
        }
      }));
    }
    matchWatches.set(control, {otherControl: other_control, parentControl, subscriptions});
  }

  const matchValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
    const otherControl = findOtherControl(control, other_field);
    watchControls(control, otherControl);
    if (otherControl === null) {
      return null;
    }
    const validationError = checkMatch(control.value, otherControl.value, validator_options);
    return validationError === null ? null : {[MATCH_VALIDATOR_KEY]: validationError};
  };
  return matchValidator;
}
