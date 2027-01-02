import {warnOnceInDevelopment} from '../../core/development-warning';
import {isEmptyValue} from '../../core/empty-value';
import type {FpError} from '../../core/fp-error';
import type {FpBaseOptions} from '../../core/fp-options';
import {resolveMessage} from '../../core/message-resolver';
import {FpMatchSubject} from '../../enums/fp-match-subject';
import {isString} from '../../utilities/core.utility';

/**
 * Error of {@link fpMatch}, reported under `errors.fpMatch` of the repeat field. `subject` is the kind of field from
 * the options, which selects the message.
 *
 * @example
 * ```ts
 * const validationError: FpMatchError | undefined = control.errors?.['fpMatch'];
 * // {subject: 'password', message: 'The passwords do not match.'}
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpmatch
 */
export type FpMatchError = FpError<{subject: FpMatchSubject}>;

/**
 * Options of {@link fpMatch}: the kind of field for the message (`subject`, default `FpMatchSubject.Value`), a
 * comparison without letter case (`ignoreCase`) or without whitespace (`ignoreWhitespace`), locale and custom message.
 *
 * @example
 * ```ts
 * fpMatch('email', {subject: FpMatchSubject.Email, ignoreCase: true});
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpmatch
 */
export interface FpMatchOptions extends FpBaseOptions<FpMatchError> {
  readonly subject?: FpMatchSubject;
  readonly ignoreCase?: boolean;
  readonly ignoreWhitespace?: boolean;
}

export const MATCH_VALIDATOR_KEY = 'fpMatch';

const WHITESPACE = /\s/gu;

const ENGLISH_MESSAGES: Readonly<Record<FpMatchSubject, string>> = {
  password: 'The passwords do not match.',
  email: 'The email addresses do not match.',
  value: 'The values do not match.'
};

const SUBJECTS: readonly unknown[] = Object.values(FpMatchSubject);

function isMatchSubject(subject: string | undefined): subject is FpMatchSubject {
  return SUBJECTS.includes(subject);
}

function readSubject(subject: string | undefined): FpMatchSubject {
  if (isMatchSubject(subject)) {
    return subject;
  }
  if (subject !== undefined) {
    warnOnceInDevelopment(`fpMatch received the subject ${subject}, but the subject is password, email or value, so it uses value.`);
  }
  return FpMatchSubject.Value;
}

function prepareText(text_value: string, validator_options: FpMatchOptions): string {
  const visibleText = validator_options.ignoreWhitespace === true ? text_value.replace(WHITESPACE, '') : text_value;
  return validator_options.ignoreCase === true ? visibleText.normalize('NFC').toUpperCase().toLowerCase() : visibleText;
}

function isMatching(control_value: unknown, other_value: unknown, validator_options: FpMatchOptions): boolean {
  if (isString(control_value) && isString(other_value)) {
    return prepareText(control_value, validator_options) === prepareText(other_value, validator_options);
  }
  return Object.is(control_value, other_value);
}

export function checkMatch(control_value: unknown, other_value: unknown, validator_options: FpMatchOptions): FpMatchError | null {
  if (isEmptyValue(control_value) || isMatching(control_value, other_value, validator_options)) {
    return null;
  }
  const subject = readSubject(validator_options.subject);
  const message = resolveMessage({
    validatorKey: MATCH_VALIDATOR_KEY,
    englishMessage: ENGLISH_MESSAGES[subject],
    errorParameters: {subject},
    inlineLocale: validator_options.locale,
    inlineMessage: validator_options.message
  });
  return {subject, message};
}
