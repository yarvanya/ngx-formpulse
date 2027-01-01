import {FpCountry} from '../../../lib/enums/fp-country';
import type {FpIbanCountries, FpIbanErrorReason} from '../../../lib/validators/iban/iban';

export interface IbanCase {
  readonly description: string;
  readonly value: string | number | null;
  readonly countries: FpIbanCountries;
  readonly strict: boolean;
  readonly sepa: boolean;
  readonly reason: FpIbanErrorReason | null;
}

const UNSUPPORTED_NUMBER_VALUE = 1001;

const ANY_COUNTRY = {countries: null, strict: false, sepa: false} as const;

export const IBAN_CASES: readonly IbanCase[] = [
  {description: 'Ukrainian IBAN', value: 'UA213223130000026007233566001', ...ANY_COUNTRY, reason: null},
  {description: 'Ukrainian IBAN in print notation', value: 'UA21 3223 1300 0002 6007 2335 6600 1', ...ANY_COUNTRY, reason: null},
  {description: 'Ukrainian IBAN in lower case', value: 'ua213223130000026007233566001', ...ANY_COUNTRY, reason: null},
  {description: 'IBAN with non-breaking spaces from a PDF', value: 'DE89 3704 0044 0532 0130 00', ...ANY_COUNTRY, reason: null},
  {description: 'IBAN with surrounding spaces', value: '  GB29NWBK60161331926819 ', ...ANY_COUNTRY, reason: null},
  {description: 'German IBAN', value: 'DE89370400440532013000', ...ANY_COUNTRY, reason: null},
  {description: 'British IBAN', value: 'GB29NWBK60161331926819', ...ANY_COUNTRY, reason: null},
  {description: 'Dutch IBAN', value: 'NL91ABNA0417164300', ...ANY_COUNTRY, reason: null},
  {description: 'Swiss IBAN', value: 'CH9300762011623852957', ...ANY_COUNTRY, reason: null},
  {description: 'Kosovo IBAN', value: 'XK051212012345678906', ...ANY_COUNTRY, reason: null},
  {description: 'Belgian IBAN with national check digits', value: 'BE68539007547034', ...ANY_COUNTRY, reason: null},
  {description: 'Spanish IBAN with national check digits', value: 'ES9121000418450200051332', ...ANY_COUNTRY, reason: null},
  {description: 'French IBAN with a letter in the account', value: 'FR1420041010050500013M02606', ...ANY_COUNTRY, reason: null},
  {description: 'Polish IBAN with national check digits', value: 'PL61109010140000071219812874', ...ANY_COUNTRY, reason: null},
  {description: 'Norwegian IBAN with national check digits', value: 'NO9386011117947', ...ANY_COUNTRY, reason: null},
  {description: 'Hungarian IBAN with national check digits', value: 'HU42117730161111101800000000', ...ANY_COUNTRY, reason: null},
  {description: 'Ukrainian IBAN with a typo', value: 'UA213223130000026007233566002', ...ANY_COUNTRY, reason: 'checksum'},
  {description: 'Belgian IBAN with wrong national check digits', value: 'BE41539007547035', ...ANY_COUNTRY, reason: 'checksum'},
  {description: 'Spanish IBAN with wrong national check digits', value: 'ES6421000418450200051333', ...ANY_COUNTRY, reason: 'checksum'},
  {description: 'French IBAN with a wrong RIB key', value: 'FR8420041010050500013M02607', ...ANY_COUNTRY, reason: 'checksum'},
  {description: 'Polish IBAN with a wrong national check digit', value: 'PL36109010150000071219812874', ...ANY_COUNTRY, reason: 'checksum'},
  {description: 'Portuguese IBAN with wrong national check digits', value: 'PT23000201231234567890155', ...ANY_COUNTRY, reason: 'checksum'},
  {description: 'IBAN with a hyphen', value: 'DE89-3704-0044-0532-0130-00', ...ANY_COUNTRY, reason: 'characters'},
  {description: 'IBAN with Cyrillic letters', value: 'UA21322313000002600723356600І', ...ANY_COUNTRY, reason: 'characters'},
  {description: 'unknown country code', value: 'QQ213223130000026007233566001', ...ANY_COUNTRY, reason: 'country'},
  {description: 'country without IBANs', value: 'US64SVBKUS6S3300958879', ...ANY_COUNTRY, reason: 'country'},
  {description: 'Ukrainian IBAN one character short', value: 'UA21322313000002600723356600', ...ANY_COUNTRY, reason: 'length'},
  {description: 'German IBAN with a letter in the account', value: 'DE89370400440532A13000', ...ANY_COUNTRY, reason: 'structure'},
  {description: 'IBAN with letters as check digits', value: 'DEAB370400440532013000', ...ANY_COUNTRY, reason: 'structure'},
  {description: 'print notation in strict mode', value: 'UA21 3223 1300 0002 6007 2335 6600 1', countries: null, strict: true, sepa: false, reason: 'notation'},
  {description: 'lower case in strict mode', value: 'ua213223130000026007233566001', countries: null, strict: true, sepa: false, reason: 'notation'},
  {description: 'hyphen in strict mode', value: 'UA21-3223-1300-0002-6007-2335-6600-1', countries: null, strict: true, sepa: false, reason: 'characters'},
  {description: 'electronic notation in strict mode', value: 'UA213223130000026007233566001', countries: null, strict: true, sepa: false, reason: null},
  {description: 'Ukrainian IBAN for Ukraine only', value: 'UA213223130000026007233566001', countries: FpCountry.UA, strict: false, sepa: false, reason: null},
  {description: 'German IBAN for Ukraine only', value: 'DE89370400440532013000', countries: FpCountry.UA, strict: false, sepa: false, reason: 'countryNotAllowed'},
  {description: 'German IBAN for Poland or Germany', value: 'DE89370400440532013000', countries: [FpCountry.PL, FpCountry.DE], strict: false, sepa: false, reason: null},
  {description: 'British IBAN for Poland or Germany', value: 'GB29NWBK60161331926819', countries: [FpCountry.PL, FpCountry.DE], strict: false, sepa: false, reason: 'countryNotAllowed'},
  {description: 'German IBAN in the SEPA zone', value: 'DE89370400440532013000', countries: null, strict: false, sepa: true, reason: null},
  {description: 'Ukrainian IBAN in the SEPA zone', value: 'UA213223130000026007233566001', countries: null, strict: false, sepa: true, reason: 'countryNotAllowed'},
  {description: 'Albanian IBAN in the SEPA zone', value: 'AL47212110090000000235698741', countries: null, strict: false, sepa: true, reason: null},
  {description: 'Burundian IBAN', value: 'BI4210000100010000332045181', ...ANY_COUNTRY, reason: null},
  {description: 'Djiboutian IBAN', value: 'DJ2100010000000154000100186', ...ANY_COUNTRY, reason: null},
  {description: 'Falkland Islands IBAN', value: 'FK88SC123456789012', ...ANY_COUNTRY, reason: null},
  {description: 'Honduran IBAN', value: 'HN88CABF00000000000250005469', ...ANY_COUNTRY, reason: null},
  {description: 'Kosovo IBAN for Kosovo only', value: 'XK051212012345678906', countries: FpCountry.XK, strict: false, sepa: false, reason: null},
  {description: 'French Guiana prefix outside the IBAN Registry', value: 'GF7630006000011234567890189', ...ANY_COUNTRY, reason: 'country'},
  {description: 'Czech IBAN', value: 'CZ6508000000192000145399', ...ANY_COUNTRY, reason: null},
  {description: 'Czech IBAN with a wrong account prefix check', value: 'CZ4108000003012000145399', ...ANY_COUNTRY, reason: 'checksum'},
  {description: 'North Macedonian IBAN with letters', value: 'MK07250ABC012345065', ...ANY_COUNTRY, reason: null},
  {description: 'spaces only', value: '   ', ...ANY_COUNTRY, reason: 'characters'},
  {description: 'an empty value', value: '', ...ANY_COUNTRY, reason: null},
  {description: 'null', value: null, ...ANY_COUNTRY, reason: null},
  {description: 'a number instead of text', value: UNSUPPORTED_NUMBER_VALUE, ...ANY_COUNTRY, reason: 'characters'}
];
