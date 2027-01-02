/**
 * Payment card brand detected and accepted by {@link fpCardNumber}, for its `brands` option: `Visa`, `Mastercard`,
 * `AmericanExpress`, `DinersClub`, `Troy`, `Discover`, `Jcb`, `UnionPay`, `Maestro`, `Elo`, `Mir`, `Hiper`,
 * `Hipercard`, `Naranja` or `Verve`. The values match the card types of Braintree credit-card-type, so they suit icon
 * names.
 *
 * @example
 * ```ts
 * fpCardNumber({brands: [FpCardBrand.Visa, FpCardBrand.Mastercard]});
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpcardnumber
 */
export const FpCardBrand = {
  Visa: 'visa',
  Mastercard: 'mastercard',
  AmericanExpress: 'american-express',
  DinersClub: 'diners-club',
  Troy: 'troy',
  Discover: 'discover',
  Jcb: 'jcb',
  UnionPay: 'unionpay',
  Maestro: 'maestro',
  Elo: 'elo',
  Mir: 'mir',
  Hiper: 'hiper',
  Hipercard: 'hipercard',
  Naranja: 'naranja',
  Verve: 'verve'
} as const;

/**
 * Value of {@link FpCardBrand}.
 *
 * @example
 * ```ts
 * const brand: FpCardBrand = FpCardBrand.Visa;
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpcardnumber
 */
export type FpCardBrand = (typeof FpCardBrand)[keyof typeof FpCardBrand];
