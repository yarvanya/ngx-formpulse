/**
 * Kind of field checked by {@link fpMatch}, for its `subject` option: `Password`, `Email` or `Value`. It selects the
 * built-in message, e.g. "The passwords do not match.".
 *
 * @example
 * ```ts
 * fpMatch('password', {subject: FpMatchSubject.Password});
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpmatch
 */
export const FpMatchSubject = {
  Password: 'password',
  Email: 'email',
  Value: 'value'
} as const;

/**
 * Value of {@link FpMatchSubject}.
 *
 * @example
 * ```ts
 * const subject: FpMatchSubject = FpMatchSubject.Email;
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpmatch
 */
export type FpMatchSubject = (typeof FpMatchSubject)[keyof typeof FpMatchSubject];
