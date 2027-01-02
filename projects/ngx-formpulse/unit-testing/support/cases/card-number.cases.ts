import type {FpCardBrand} from '../../../lib/enums/fp-card-brand';
import type {FpCardNumberErrorReason, FpCardNumberOptions} from '../../../lib/validators/card-number/card-number';

export type CardNumberCaseOptions = Omit<FpCardNumberOptions, 'locale' | 'message'>;

export interface CardNumberCase {
  readonly description: string;
  readonly value: string | number | null;
  readonly options: CardNumberCaseOptions;
  readonly reason: FpCardNumberErrorReason | null;
  readonly brand: FpCardBrand | null;
}

const NUMBER_VALUE = 4_111_111_111;
const DEFAULTS: CardNumberCaseOptions = {};
const STRICT: CardNumberCaseOptions = {strict: true};
const VISA_AND_MASTERCARD: CardNumberCaseOptions = {brands: ['visa', 'mastercard']};
const VISA_ONLY: CardNumberCaseOptions = {brands: ['visa']};

export const CARD_NUMBER_CASES: readonly CardNumberCase[] = [
  {description: 'an empty value', value: '', options: DEFAULTS, reason: null, brand: null},
  {description: 'null', value: null, options: DEFAULTS, reason: null, brand: null},
  {description: 'a number instead of text', value: NUMBER_VALUE, options: DEFAULTS, reason: 'format', brand: null},
  {description: 'spaces only', value: '   ', options: DEFAULTS, reason: 'format', brand: null},
  {description: 'a letter in the number', value: '4111 1111 1111 111O', options: DEFAULTS, reason: 'format', brand: null},
  {description: 'a leading hyphen', value: '-4111111111111111', options: DEFAULTS, reason: 'format', brand: null},
  {description: 'a trailing hyphen', value: '4111111111111111-', options: DEFAULTS, reason: 'format', brand: null},
  {description: 'a dot as a separator', value: '4111.1111.1111.1111', options: DEFAULTS, reason: 'format', brand: null},
  {description: 'a Visa card', value: '4111111111111111', options: DEFAULTS, reason: null, brand: 'visa'},
  {description: 'a Visa card in groups of four', value: '4111 1111 1111 1111', options: DEFAULTS, reason: null, brand: 'visa'},
  {description: 'a Visa card with hyphens and surrounding spaces', value: ' 4111-1111-1111-1111 ', options: DEFAULTS, reason: null, brand: 'visa'},
  {description: 'a Visa card with spaced hyphens between groups', value: '4111 - 1111 - 1111 - 1111', options: DEFAULTS, reason: null, brand: 'visa'},
  {description: 'a Visa card of 19 digits', value: '4111111111111111110', options: DEFAULTS, reason: null, brand: 'visa'},
  {description: 'a Visa card with a typo', value: '4111111111111112', options: DEFAULTS, reason: 'checksum', brand: 'visa'},
  {description: 'a Visa card of 15 digits', value: '411111111111111', options: DEFAULTS, reason: 'length', brand: 'visa'},
  {description: 'a Visa card of 20 digits', value: '41111111111111111111', options: DEFAULTS, reason: 'length', brand: 'visa'},
  {description: 'a Mastercard card', value: '5555555555554444', options: DEFAULTS, reason: null, brand: 'mastercard'},
  {description: 'a Mastercard card of the 2-series', value: '2223003122003222', options: DEFAULTS, reason: null, brand: 'mastercard'},
  {description: 'an American Express card', value: '378282246310005', options: DEFAULTS, reason: null, brand: 'american-express'},
  {description: 'an American Express card in groups of 4, 6 and 5', value: '3782 822463 10005', options: DEFAULTS, reason: null, brand: 'american-express'},
  {description: 'an American Express card of 16 digits', value: '3782822463100051', options: DEFAULTS, reason: 'length', brand: 'american-express'},
  {description: 'a Diners Club card of 14 digits', value: '36227206271667', options: DEFAULTS, reason: null, brand: 'diners-club'},
  {description: 'a Diners Club card of 16 digits', value: '3056930009020004', options: DEFAULTS, reason: null, brand: 'diners-club'},
  {description: 'a Discover card', value: '6011111111111117', options: DEFAULTS, reason: null, brand: 'discover'},
  {description: 'a Discover card of 19 digits', value: '6011000990139421112', options: DEFAULTS, reason: null, brand: 'discover'},
  {description: 'a JCB card', value: '3566002020360505', options: DEFAULTS, reason: null, brand: 'jcb'},
  {description: 'a UnionPay card', value: '6200000000000000', options: DEFAULTS, reason: null, brand: 'unionpay'},
  {description: 'a UnionPay card without a Luhn check digit', value: '6212345678901234', options: DEFAULTS, reason: null, brand: 'unionpay'},
  {description: 'a Maestro card of 12 digits', value: '675964982648', options: DEFAULTS, reason: null, brand: 'maestro'},
  {description: 'a Mir card', value: '2200000000000004', options: DEFAULTS, reason: null, brand: 'mir'},
  {description: 'an Elo card', value: '6362970000457013', options: DEFAULTS, reason: null, brand: 'elo'},
  {description: 'an Elo card in a Visa range', value: '4011780000000006', options: DEFAULTS, reason: null, brand: 'elo'},
  {description: 'a Hiper card', value: '6370950000000005', options: DEFAULTS, reason: null, brand: 'hiper'},
  {description: 'a Hipercard card', value: '6062825624254001', options: DEFAULTS, reason: null, brand: 'hipercard'},
  {description: 'a Naranja card', value: '5895620000000002', options: DEFAULTS, reason: null, brand: 'naranja'},
  {description: 'a Troy card', value: '9792030000000000', options: DEFAULTS, reason: null, brand: 'troy'},
  {description: 'a Verve card in a Maestro range', value: '5060990000000008', options: DEFAULTS, reason: null, brand: 'verve'},
  {description: 'a number of no known brand', value: '9999999999999995', options: DEFAULTS, reason: null, brand: null},
  {description: 'a number of no known brand with 11 digits', value: '99999999999', options: DEFAULTS, reason: 'length', brand: null},
  {description: 'a number of no known brand with a typo', value: '9999999999999996', options: DEFAULTS, reason: 'checksum', brand: null},
  {description: 'digits only with strict', value: '4111111111111111', options: STRICT, reason: null, brand: 'visa'},
  {description: 'groups of four with strict', value: '4111 1111 1111 1111', options: STRICT, reason: 'format', brand: null},
  {description: 'surrounding spaces with strict', value: ' 4111111111111111', options: STRICT, reason: 'format', brand: null},
  {description: 'an accepted Mastercard card', value: '5555555555554444', options: VISA_AND_MASTERCARD, reason: null, brand: 'mastercard'},
  {description: 'an American Express card when only Visa and Mastercard are accepted', value: '378282246310005', options: VISA_AND_MASTERCARD, reason: 'brand', brand: 'american-express'},
  {description: 'a short Mastercard card when only Visa is accepted', value: '5555', options: VISA_ONLY, reason: 'brand', brand: 'mastercard'},
  {description: 'a number of no known brand when only Visa is accepted', value: '9999999999999995', options: VISA_ONLY, reason: 'brand', brand: null},
  {description: 'an ambiguous short number (Mastercard or Maestro) when only Visa is accepted', value: '5', options: VISA_ONLY, reason: 'length', brand: null},
  {description: 'a Visa card with a typo when only Visa is accepted', value: '4111111111111112', options: VISA_ONLY, reason: 'checksum', brand: 'visa'}
];
