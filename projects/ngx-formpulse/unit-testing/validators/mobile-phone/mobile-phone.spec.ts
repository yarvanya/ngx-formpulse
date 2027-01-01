import {resetDevelopmentWarnings} from '../../../lib/core/development-warning';
import {FpLocale} from '../../../lib/core/fp-locale';
import {resetFormPulseConfig, setFormPulseConfig} from '../../../lib/core/form-pulse-registry';
import {FpCountry} from '../../../lib/enums/fp-country';
import {FpPhonePrefix, FpPhoneRequirement} from '../../../lib/enums/fp-phone-format';
import {fpLocaleUk} from '../../../lib/locales/uk/uk';
import {fpMobilePhoneAd, fpMobilePhonePl, fpMobilePhoneUa} from '../../../lib/mobile-phones/mobile-phones.data';
import {checkMobilePhone, type FpMobilePhoneError, type FpMobilePhoneErrorReason, toRuleList} from '../../../lib/validators/mobile-phone/mobile-phone';
import {MOBILE_PHONE_CASES} from '../../support/cases/mobile-phone.cases';

const UKRAINIAN_EXAMPLE = '+380501234567';

describe('checkMobilePhone', () => {
  beforeEach(() => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
  });

  afterEach(() => {
    resetFormPulseConfig();
    resetDevelopmentWarnings();
    vi.restoreAllMocks();
  });

  it.each(MOBILE_PHONE_CASES)('$description ($rulesLabel, $optionsLabel): reason is $reason', ({value, rules, options, reason}) => {
    expect(checkMobilePhone(value, rules, options)?.reason ?? null).toBe(reason);
  });

  it.each([
    {reason: 'characters', value: '+380 50 ABC', message: 'A phone number contains only digits, spaces, hyphens, dots, parentheses and a leading +.'},
    {reason: 'country', value: '+48 512 345 678', message: 'Mobile numbers of this country are not accepted.'},
    {reason: 'length', value: '+38050123456', message: `This number has a wrong number of digits, e.g. ${UKRAINIAN_EXAMPLE}.`},
    {reason: 'notMobile', value: '+380441234567', message: 'This is not a mobile number.'}
  ])('reports an English message for $reason', ({value, message}) => {
    expect(checkMobilePhone(value, fpMobilePhoneUa, {})?.message).toBe(message);
  });

  it.each([
    {reason: 'separator', value: '+380 50 123 45 67', options: {separators: []}, message: `This number contains a separator that is not allowed, e.g. ${UKRAINIAN_EXAMPLE}.`},
    {reason: 'parentheses', value: '+380 (50) 1234567', options: {parentheses: false}, message: `Enter the number without parentheses, e.g. ${UKRAINIAN_EXAMPLE}.`},
    {reason: 'callingCode', value: '0501234567', options: {callingCode: FpPhoneRequirement.Required}, message: `Enter the number in the allowed format, e.g. ${UKRAINIAN_EXAMPLE}.`},
    {reason: 'internationalPrefix', value: '+380501234567', options: {internationalPrefixes: [FpPhonePrefix.None]}, message: 'Enter the number in the allowed format, e.g. 380501234567.'},
    {reason: 'nationalPrefix', value: '0501234567', options: {nationalPrefix: FpPhoneRequirement.Forbidden}, message: `Enter the number in the allowed format, e.g. ${UKRAINIAN_EXAMPLE}.`}
  ])('reports an English message with an example written the allowed way for $reason', ({value, options, message}) => {
    expect(checkMobilePhone(value, fpMobilePhoneUa, options)?.message).toBe(message);
  });

  it.each([
    {description: 'with 00 only', options: {internationalPrefixes: [FpPhonePrefix.DoubleZero]}, example: '00380501234567'},
    {description: 'without the calling code', options: {callingCode: FpPhoneRequirement.Forbidden}, example: '0501234567'},
    {description: 'without the calling code and the national prefix', options: {callingCode: FpPhoneRequirement.Forbidden, nationalPrefix: FpPhoneRequirement.Forbidden}, example: '501234567'},
    {description: 'without the calling code when no international prefix is listed', options: {internationalPrefixes: []}, example: '0501234567'}
  ])('writes the example $description', ({options, example}) => {
    expect(checkMobilePhone('+380 50 ABC', fpMobilePhoneUa, options)?.example).toBe(example);
  });

  it('accepts a number without the national prefix of a country that has none', () => {
    expect(checkMobilePhone('690123456', fpMobilePhoneAd, {nationalPrefix: FpPhoneRequirement.Required})).toBeNull();
  });

  it('reports the country, its example and the reason', () => {
    expect(checkMobilePhone('+38050123456', fpMobilePhoneUa, {})).toEqual({
      reason: 'length',
      country: FpCountry.UA,
      example: UKRAINIAN_EXAMPLE,
      message: `This number has a wrong number of digits, e.g. ${UKRAINIAN_EXAMPLE}.`
    });
  });

  it('reports no country and no example when several countries leave it open', () => {
    expect(checkMobilePhone('050 123 45 67', [fpMobilePhoneUa, fpMobilePhonePl], {})).toEqual({
      reason: 'callingCode',
      country: null,
      example: null,
      message: 'Enter the number in the allowed format.'
    });
  });

  it('detects the country from the calling code among several countries', () => {
    expect(checkMobilePhone('+48 512 345', [fpMobilePhoneUa, fpMobilePhonePl], {})).toMatchObject({reason: 'length', country: FpCountry.PL});
  });

  it('warns once when no rules are passed and rejects every number', () => {
    expect(checkMobilePhone(UKRAINIAN_EXAMPLE, [], {})?.reason).toBe('country');
    checkMobilePhone(UKRAINIAN_EXAMPLE, [], {});
    expect(console.warn).toHaveBeenCalledExactlyOnceWith('[FormPulse] fpMobilePhone received no country rules, so no number is valid.');
  });

  it('warns once when the calling code is required but no international prefix is allowed', () => {
    const impossibleOptions = {callingCode: FpPhoneRequirement.Required, internationalPrefixes: []};
    expect(checkMobilePhone(UKRAINIAN_EXAMPLE, fpMobilePhoneUa, impossibleOptions)?.reason).toBe('internationalPrefix');
    checkMobilePhone(UKRAINIAN_EXAMPLE, fpMobilePhoneUa, impossibleOptions);
    expect(console.warn).toHaveBeenCalledExactlyOnceWith('[FormPulse] fpMobilePhone requires the calling code but allows no international prefix, so no number is valid.');
  });

  it('uses the locale pack of the inline locale', () => {
    setFormPulseConfig({locales: [fpLocaleUk]});
    expect(checkMobilePhone('+38050123456', fpMobilePhoneUa, {locale: FpLocale.Uk})?.message).toBe(`У номері неправильна кількість цифр, наприклад ${UKRAINIAN_EXAMPLE}.`);
  });

  it('passes the reason to a message function', () => {
    expect(checkMobilePhone('+380441234567', fpMobilePhoneUa, {message: ({reason}) => `Reason: ${reason}`})?.message).toBe('Reason: notMobile');
  });

  it('types the error and its reason', () => {
    expectTypeOf<FpMobilePhoneError['reason']>().toEqualTypeOf<FpMobilePhoneErrorReason>();
    expectTypeOf<FpMobilePhoneError['country']>().toEqualTypeOf<FpCountry | null>();
    expectTypeOf<FpMobilePhoneError['example']>().toEqualTypeOf<string | null>();
  });
});

describe('toRuleList', () => {
  it('turns one rule or a list into a list', () => {
    expect(toRuleList(fpMobilePhoneUa)).toEqual([fpMobilePhoneUa]);
    expect(toRuleList([fpMobilePhoneUa, fpMobilePhonePl])).toEqual([fpMobilePhoneUa, fpMobilePhonePl]);
  });
});
