/**
 * Whether a part of a phone number must, may or must not be written. Used by the `callingCode` and
 * `nationalPrefix` options of {@link fpMobilePhone}.
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneUa, {callingCode: FpPhoneRequirement.Required});
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpmobilephone
 */
export const FpPhoneRequirement = {
  Required: 'required',
  Optional: 'optional',
  Forbidden: 'forbidden'
} as const;

/**
 * Value of {@link FpPhoneRequirement}.
 *
 * @example
 * ```ts
 * const requirement: FpPhoneRequirement = FpPhoneRequirement.Optional;
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpmobilephone
 */
export type FpPhoneRequirement = (typeof FpPhoneRequirement)[keyof typeof FpPhoneRequirement];

/**
 * How the country calling code may start, for the `internationalPrefixes` option of {@link fpMobilePhone}:
 * `Plus` (`+380…`), `DoubleZero` (`00380…`) or `None` (`380…`).
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneUa, {internationalPrefixes: [FpPhonePrefix.Plus]});
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpmobilephone
 */
export const FpPhonePrefix = {
  Plus: 'plus',
  DoubleZero: 'doubleZero',
  None: 'none'
} as const;

/**
 * Value of {@link FpPhonePrefix}.
 *
 * @example
 * ```ts
 * const prefix: FpPhonePrefix = FpPhonePrefix.Plus;
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpmobilephone
 */
export type FpPhonePrefix = (typeof FpPhonePrefix)[keyof typeof FpPhonePrefix];

/**
 * Separator allowed between the digits of a phone number, for the `separators` option of {@link fpMobilePhone}:
 * `Space` (`050 123`), `Hyphen` (`050-123`) or `Dot` (`050.123`).
 *
 * @example
 * ```ts
 * fpMobilePhone(fpMobilePhoneUa, {separators: [FpPhoneSeparator.Space]});
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpmobilephone
 */
export const FpPhoneSeparator = {
  Space: 'space',
  Hyphen: 'hyphen',
  Dot: 'dot'
} as const;

/**
 * Value of {@link FpPhoneSeparator}.
 *
 * @example
 * ```ts
 * const separator: FpPhoneSeparator = FpPhoneSeparator.Space;
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpmobilephone
 */
export type FpPhoneSeparator = (typeof FpPhoneSeparator)[keyof typeof FpPhoneSeparator];
