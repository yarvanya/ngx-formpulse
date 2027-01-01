import {resetDevelopmentWarnings} from '../../../lib/core/development-warning';
import {FpLocale} from '../../../lib/core/fp-locale';
import {resetFormPulseConfig, setFormPulseConfig} from '../../../lib/core/form-pulse-registry';
import {FpCountry} from '../../../lib/enums/fp-country';
import {fpLocaleUk} from '../../../lib/locales/uk/uk';
import {checkIban, type FpIbanError, type FpIbanErrorReason, readIbanArguments, toCountryList} from '../../../lib/validators/iban/iban';
import {IBAN_CASES} from '../../support/cases/iban.cases';

const UKRAINIAN_IBAN = 'UA213223130000026007233566001';
const UKRAINIAN_IBAN_LENGTH = 29;
const KOSOVO_IBAN_LENGTH = 20;
const UKRAINIAN_LENGTH_MESSAGE = `This IBAN must have ${String(UKRAINIAN_IBAN_LENGTH)} characters.`;

describe('checkIban', () => {
  beforeEach(() => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
  });

  afterEach(() => {
    resetFormPulseConfig();
    resetDevelopmentWarnings();
    vi.restoreAllMocks();
  });

  it.each(IBAN_CASES)('$description: reason is $reason', ({value, countries, strict, sepa, reason}) => {
    expect(checkIban(value, countries, {strict, sepa})?.reason ?? null).toBe(reason);
  });

  it.each([
    {reason: 'characters', value: 'DE89-3704', message: 'An IBAN contains only letters and digits.'},
    {reason: 'country', value: 'QQ21', message: 'Check the country code at the start of the IBAN.'},
    {reason: 'length', value: 'UA2132231300000260072335660', message: UKRAINIAN_LENGTH_MESSAGE},
    {reason: 'structure', value: 'DE89370400440532A13000', message: 'Some characters of this IBAN are not in the right place.'},
    {reason: 'checksum', value: 'UA213223130000026007233566002', message: 'This IBAN is not valid. Check that every character is entered correctly.'}
  ])('reports an English message for $reason', ({value, message}) => {
    expect(checkIban(value, null, {})?.message).toBe(message);
  });

  it('reports the country, its length and the reason', () => {
    expect(checkIban('UA2132231300000260072335660', null, {})).toEqual({
      reason: 'length',
      country: FpCountry.UA,
      length: UKRAINIAN_IBAN_LENGTH,
      message: UKRAINIAN_LENGTH_MESSAGE
    });
  });

  it('reports a country that is not accepted', () => {
    expect(checkIban(UKRAINIAN_IBAN, FpCountry.PL, {})).toEqual({
      reason: 'countryNotAllowed',
      country: FpCountry.UA,
      length: UKRAINIAN_IBAN_LENGTH,
      message: 'IBANs of this country are not accepted.'
    });
  });

  it('reports no country and no length for an unknown country code', () => {
    expect(checkIban('QQ213223130000026007233566001', null, {})).toMatchObject({reason: 'country', country: null, length: null});
  });

  it('reports Kosovo for a Kosovo IBAN outside the allowed countries', () => {
    expect(checkIban('XK051212012345678906', FpCountry.DE, {})).toMatchObject({reason: 'countryNotAllowed', country: FpCountry.XK, length: KOSOVO_IBAN_LENGTH});
  });

  it('treats an empty list as any country', () => {
    expect(checkIban(UKRAINIAN_IBAN, [], {})).toBeNull();
  });

  it('combines a country list with the SEPA zone', () => {
    expect(checkIban(UKRAINIAN_IBAN, [FpCountry.UA, FpCountry.DE], {sepa: true})?.reason).toBe('countryNotAllowed');
    expect(checkIban('DE89370400440532013000', [FpCountry.UA, FpCountry.DE], {sepa: true})).toBeNull();
  });

  it('warns once about a requested country outside the SEPA zone when sepa is set', () => {
    expect(checkIban(UKRAINIAN_IBAN, FpCountry.UA, {sepa: true})?.reason).toBe('countryNotAllowed');
    checkIban(UKRAINIAN_IBAN, FpCountry.UA, {sepa: true});
    expect(console.warn).toHaveBeenCalledExactlyOnceWith('[FormPulse] fpIban received UA with sepa: true, but UA is outside the SEPA zone, so no IBAN of it is valid.');
  });

  it('reports the notation reason with the country in strict mode', () => {
    expect(checkIban('UA21 3223 1300 0002 6007 2335 6600 1', null, {strict: true})).toMatchObject({reason: 'notation', country: FpCountry.UA, message: 'Enter the IBAN without spaces, in capital letters.'});
  });

  it('warns once about a requested country without IBANs and rejects every value', () => {
    expect(checkIban(UKRAINIAN_IBAN, FpCountry.US, {})?.reason).toBe('countryNotAllowed');
    checkIban(UKRAINIAN_IBAN, FpCountry.US, {});
    expect(console.warn).toHaveBeenCalledExactlyOnceWith('[FormPulse] fpIban received US, which has no IBAN in the IBAN Registry, so no IBAN of it is valid.');
  });

  it('never throws for a prototype key as country code', () => {
    expect(checkIban('__proto__1234', null, {})?.reason).toBe('characters');
    expect(checkIban('TOSTRING12345', null, {})?.reason).toBe('country');
  });

  it('uses the locale pack of the inline locale', () => {
    setFormPulseConfig({locales: [fpLocaleUk]});
    expect(checkIban('UA2132231300000260072335660', null, {locale: FpLocale.Uk})?.message).toBe(`Кількість символів у цьому IBAN має бути ${String(UKRAINIAN_IBAN_LENGTH)}.`);
  });

  it('passes the reason to a message function', () => {
    expect(checkIban('UA213223130000026007233566002', null, {message: ({reason}) => `Reason: ${reason}`})?.message).toBe('Reason: checksum');
  });

  it('types the error and its reason', () => {
    expectTypeOf<FpIbanError['reason']>().toEqualTypeOf<FpIbanErrorReason>();
    expectTypeOf<FpIbanError['country']>().toEqualTypeOf<FpCountry | null>();
    expectTypeOf<FpIbanError['length']>().toEqualTypeOf<number | null>();
  });
});

describe('toCountryList', () => {
  it('turns one country, a list, null or nothing into a list', () => {
    expect(toCountryList(FpCountry.UA)).toEqual([FpCountry.UA]);
    expect(toCountryList([FpCountry.PL, FpCountry.DE])).toEqual([FpCountry.PL, FpCountry.DE]);
    expect(toCountryList(null)).toEqual([]);
    expect(toCountryList(undefined)).toEqual([]);
  });
});

describe('readIbanArguments', () => {
  it('reads countries with options', () => {
    expect(readIbanArguments(FpCountry.UA, {strict: true})).toEqual([FpCountry.UA, {strict: true}]);
    expect(readIbanArguments([FpCountry.UA], undefined)).toEqual([[FpCountry.UA], {}]);
    expect(readIbanArguments(null, {sepa: true})).toEqual([null, {sepa: true}]);
  });

  it('reads options without countries', () => {
    expect(readIbanArguments({sepa: true}, undefined)).toEqual([null, {sepa: true}]);
    expect(readIbanArguments(undefined, {strict: true})).toEqual([null, {strict: true}]);
    expect(readIbanArguments(undefined, undefined)).toEqual([null, {}]);
  });
});
