import {type SchemaPath, validate} from '@angular/forms/signals';
import {checkMatch, type FpMatchOptions, MATCH_VALIDATOR_KEY} from '../validators/match/match';
import {isFunction} from '../utilities/core.utility';

/**
 * Checks in Signal Forms that a repeat field (e.g. "Repeat password") equals another field and reports the error on
 * the repeat field.
 *
 * The original value is read with `valueOf`, so the error follows the original field as it changes. Empty values
 * (`''`, `null`, `undefined`) of the repeat field are valid; use `fpRequired` to require them. Strings are compared
 * exactly, letter case and spaces included, unless `ignoreCase` or `ignoreWhitespace` is set; other values match only
 * when they are the same value. The error has `kind: 'fpMatch'` and the same payload as in Reactive Forms. Options
 * may be a function, read on every validation, so they can follow signals.
 *
 * @param schema_path - Repeat field to validate.
 * @param other_path - Original field to compare with.
 * @param validator_options - Kind of field for the message, case and whitespace comparison, locale and custom message,
 * or a function returning them.
 *
 * @example
 * ```ts
 * form(model, (path) => {
 *   fpMatch(path.passwordConfirmation, path.password, {subject: FpMatchSubject.Password});
 *   fpMatch(path.emailConfirmation, path.email, {subject: FpMatchSubject.Email, ignoreCase: true});
 * });
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpmatch
 */
export function fpMatch<TValue, TOtherValue>(
  schema_path: SchemaPath<TValue>,
  other_path: SchemaPath<TOtherValue>,
  validator_options: FpMatchOptions | (() => FpMatchOptions) = {}
): void {
  validate(schema_path, (field_context) => {
    const resolvedOptions = isFunction(validator_options) ? validator_options() : validator_options;
    const validationError = checkMatch(field_context.value(), field_context.valueOf(other_path), resolvedOptions);
    return validationError === null ? null : {...validationError, kind: MATCH_VALIDATOR_KEY};
  });
}
