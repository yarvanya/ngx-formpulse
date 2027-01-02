import {resetDevelopmentWarnings} from '../../../lib/core/development-warning';
import {FpLocale} from '../../../lib/core/fp-locale';
import {resetFormPulseConfig, setFormPulseConfig} from '../../../lib/core/form-pulse-registry';
import {FpCardBrand} from '../../../lib/enums/fp-card-brand';
import {fpLocaleUk} from '../../../lib/locales/uk/uk';
import {checkCardNumber, type FpCardNumberError, type FpCardNumberOptions, fpDetectCardBrand} from '../../../lib/validators/card-number/card-number';
import {CARD_NUMBER_CASES} from '../../support/cases/card-number.cases';
import {cardBrandLengths} from '../../support/card-brand-lengths';

const LONG_INPUT_LENGTH = 1_000_000;
const LONG_INPUT_TIME_LIMIT = 200;

describe('checkCardNumber', () => {
  beforeEach(() => {
    resetDevelopmentWarnings();
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
  });

  afterEach(() => {
    resetFormPulseConfig();
    vi.restoreAllMocks();
  });

  it.each(CARD_NUMBER_CASES)('$description: reason is $reason', ({value, options, reason, brand}) => {
    const validationError = checkCardNumber(value, options);
    expect(validationError?.reason ?? null).toBe(reason);
    expect(validationError?.brand ?? (reason === null ? fpDetectCardBrand(String(value ?? '')) : null)).toBe(brand);
  });

  it('accepts undefined', () => {
    expect(checkCardNumber(undefined, {})).toBeNull();
  });

  it('reports a message for every reason', () => {
    expect(checkCardNumber('4111-1111-1111-111a', {})).toEqual({reason: 'format', brand: null, lengths: [], acceptedBrands: [], message: 'Enter the card number using digits only.'});
    expect(checkCardNumber('378282246310005', {brands: [FpCardBrand.Visa, FpCardBrand.Mastercard, FpCardBrand.Mir]})).toEqual({
      reason: 'brand',
      brand: 'american-express',
      lengths: cardBrandLengths(FpCardBrand.AmericanExpress),
      acceptedBrands: ['visa', 'mastercard', 'mir'],
      message: 'Only Visa, Mastercard, and Mir cards are accepted.'
    });
    expect(checkCardNumber('41111', {})?.message).toBe('Visa card numbers have 16, 18, or 19 digits.');
    expect(checkCardNumber('37828', {})?.message).toBe('American Express card numbers have 15 digits.');
    expect(checkCardNumber('62000', {})?.message).toBe('UnionPay card numbers have 14 to 19 digits.');
    expect(checkCardNumber('99999', {})?.message).toBe('Card numbers have 12 to 19 digits.');
    expect(checkCardNumber('305693000902000', {})?.message).toBe('Diners Club card numbers have 14, 16, or 19 digits.');
    expect(checkCardNumber('601100', {})?.message).toBe('Discover card numbers have 16 or 19 digits.');
    expect(checkCardNumber('4111111111111112', {})?.message).toBe('Check the card number for typos.');
  });

  it('warns once about unsupported brands and ignores them', () => {
    const requestedBrands: string[] = [FpCardBrand.Visa, 'amex', FpCardBrand.Visa];
    const brands = requestedBrands as FpCardBrand[];
    expect(checkCardNumber('378282246310005', {brands})?.acceptedBrands).toEqual(['visa']);
    checkCardNumber('378282246310005', {brands});
    expect(console.warn).toHaveBeenCalledExactlyOnceWith('[FormPulse] fpCardNumber accepts only visa, mastercard, american-express, diners-club, troy, discover, jcb, unionpay, maestro, elo, mir, hiper, hipercard, naranja, verve, so it ignores amex.');
  });

  it('warns and accepts every brand for a list without supported brands', () => {
    expect(checkCardNumber('378282246310005', {brands: []})).toBeNull();
    expect(console.warn).toHaveBeenCalledWith('[FormPulse] fpCardNumber received no supported brands, so it accepts every brand.');
  });

  it('never warns without brands', () => {
    checkCardNumber('4111111111111111', {});
    expect(console.warn).not.toHaveBeenCalled();
  });

  it('never changes the value', () => {
    const value = ' 4111 1111 1111 1111 ';
    expect(checkCardNumber(value, {})).toBeNull();
    expect(value).toBe(' 4111 1111 1111 1111 ');
  });

  it('checks a very long value quickly', () => {
    const startTime = performance.now();
    expect(checkCardNumber('4'.repeat(LONG_INPUT_LENGTH), {})?.reason).toBe('length');
    expect(checkCardNumber(`4${' '.repeat(LONG_INPUT_LENGTH)}x`, {})?.reason).toBe('format');
    expect(performance.now() - startTime).toBeLessThan(LONG_INPUT_TIME_LIMIT);
  });

  it('uses a registered locale pack', () => {
    setFormPulseConfig({locale: FpLocale.Uk, locales: [fpLocaleUk]});
    expect(checkCardNumber('4111111111111112', {})?.message).toBe('Перевірте номер картки: можливо, у ньому помилка.');
  });

  it('uses a custom message with the error parameters', () => {
    expect(checkCardNumber('4111111111111112', {message: 'Check the {brand} card ({reason}).'})?.message).toBe('Check the visa card (checksum).');
    expect(checkCardNumber('41', {message: (error_parameters) => `Lengths: ${error_parameters.lengths.join('/')}.`})?.message).toBe('Lengths: 16/18/19.');
  });

  it('types the error and the options', () => {
    expectTypeOf<FpCardNumberError['reason']>().toEqualTypeOf<'brand' | 'checksum' | 'format' | 'length'>();
    expectTypeOf<FpCardNumberError['brand']>().toEqualTypeOf<FpCardBrand | null>();
    expectTypeOf<{brands: ['amex']}>().not.toExtend<FpCardNumberOptions>();
    expectTypeOf<{strict: 'yes'}>().not.toExtend<FpCardNumberOptions>();
  });
});

describe('fpDetectCardBrand', () => {
  it('detects the brand of full and partial numbers', () => {
    expect(fpDetectCardBrand('4111 1111')).toBe('visa');
    expect(fpDetectCardBrand('41')).toBe('visa');
    expect(fpDetectCardBrand('51')).toBe('mastercard');
    expect(fpDetectCardBrand('2221')).toBe('mastercard');
    expect(fpDetectCardBrand('37')).toBe('american-express');
    expect(fpDetectCardBrand('2200-00')).toBe('mir');
    expect(fpDetectCardBrand('6011')).toBe('discover');
    expect(fpDetectCardBrand('18')).toBe('jcb');
    expect(fpDetectCardBrand('5060990000000008')).toBe('verve');
    expect(fpDetectCardBrand('650923')).toBe('troy');
  });

  it('returns null while several brands are possible or none is known', () => {
    expect(fpDetectCardBrand('4')).toBeNull();
    expect(fpDetectCardBrand('5')).toBeNull();
    expect(fpDetectCardBrand('6')).toBeNull();
    expect(fpDetectCardBrand('9999')).toBeNull();
    expect(fpDetectCardBrand('650')).toBeNull();
    expect(fpDetectCardBrand('0')).toBeNull();
  });

  it('returns null for empty or non-digit values', () => {
    expect(fpDetectCardBrand('')).toBeNull();
    expect(fpDetectCardBrand('   ')).toBeNull();
    expect(fpDetectCardBrand('4111a')).toBeNull();
  });

  it('returns null for null, undefined and misplaced separators', () => {
    expect(fpDetectCardBrand(null)).toBeNull();
    expect(fpDetectCardBrand(undefined)).toBeNull();
    expect(fpDetectCardBrand('-41')).toBeNull();
    expect(fpDetectCardBrand('41--')).toBeNull();
  });
});
