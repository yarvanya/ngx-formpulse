import type {FpCardBrand} from '../../enums/fp-card-brand';

const CARD_BRAND_NAMES: Readonly<Record<FpCardBrand, string>> = {
  visa: 'Visa',
  mastercard: 'Mastercard',
  'american-express': 'American Express',
  'diners-club': 'Diners Club',
  troy: 'Troy',
  discover: 'Discover',
  jcb: 'JCB',
  unionpay: 'UnionPay',
  maestro: 'Maestro',
  elo: 'Elo',
  mir: 'Mir',
  hiper: 'Hiper',
  hipercard: 'Hipercard',
  naranja: 'Naranja',
  verve: 'Verve'
};

/**
 * Display name of a card brand, e.g. `American Express` for `FpCardBrand.AmericanExpress`, for messages and labels.
 * An unknown value is returned as it is.
 *
 * @param brand - Card brand.
 * @returns The display name of the brand.
 *
 * @example
 * ```ts
 * fpCardBrandName(FpCardBrand.Jcb); // 'JCB'
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpcardnumber
 */
export function fpCardBrandName(brand: FpCardBrand): string {
  return Object.hasOwn(CARD_BRAND_NAMES, brand) ? CARD_BRAND_NAMES[brand] : brand;
}
