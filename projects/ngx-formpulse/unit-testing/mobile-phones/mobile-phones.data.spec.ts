import {FpCountry} from '../../lib/enums/fp-country';
import {FpPhonePrefix, FpPhoneRequirement} from '../../lib/enums/fp-phone-format';
import {fpMobilePhoneAll, fpMobilePhoneUa, MOBILE_PHONE_DATA_SOURCE} from '../../lib/mobile-phones/mobile-phones.data';
import {checkMobilePhone, type FpMobilePhoneOptions} from '../../lib/validators/mobile-phone/mobile-phone';

const COUNTRY_COUNT = 242;
const INVALID_PHONE_TEXT = 'phone';
const UKRAINIAN_MOBILE_LENGTH = 9;
const COUNTRY_CODES = new Set<string>(Object.values(FpCountry));

describe('fpMobilePhoneAll', () => {
  it('holds one rule per FpCountry member with mobile numbers', () => {
    expect(fpMobilePhoneAll).toHaveLength(COUNTRY_COUNT);
    expect(new Set(fpMobilePhoneAll.map((mobile_rule) => mobile_rule.country)).size).toBe(fpMobilePhoneAll.length);
    expect(fpMobilePhoneAll.every((mobile_rule) => COUNTRY_CODES.has(mobile_rule.country))).toBe(true);
  });

  it('anchors every pattern and accepts its own example', () => {
    for (const mobileRule of fpMobilePhoneAll) {
      expect(mobileRule.pattern.source.startsWith('^(?:')).toBe(true);
      expect(mobileRule.pattern.source.endsWith(')$')).toBe(true);
      expect(mobileRule.pattern.test(mobileRule.example)).toBe(true);
      expect(mobileRule.lengths).toContain(mobileRule.example.length);
    }
  });
});

describe('fpMobilePhoneUa', () => {
  it('describes Ukrainian mobile numbers', () => {
    expect(fpMobilePhoneUa).toMatchObject({country: FpCountry.UA, callingCode: '380', nationalPrefix: '0', lengths: [UKRAINIAN_MOBILE_LENGTH], example: '501234567'});
  });
});

describe('MOBILE_PHONE_DATA_SOURCE', () => {
  it('records Google libphonenumber under Apache-2.0 at a pinned commit', () => {
    expect(MOBILE_PHONE_DATA_SOURCE).toMatchObject({name: 'Google libphonenumber', license: 'Apache-2.0', commit: 'befcd5e5539f992e3919d3eb1061ee3b63896b09'});
  });
});

describe('examples in errors', () => {
  const requirements = Object.values(FpPhoneRequirement);
  const prefixSets: readonly (readonly FpPhonePrefix[])[] = [[], [FpPhonePrefix.Plus], [FpPhonePrefix.DoubleZero], [FpPhonePrefix.None], [FpPhonePrefix.Plus, FpPhonePrefix.DoubleZero], [FpPhonePrefix.Plus, FpPhonePrefix.None], [FpPhonePrefix.DoubleZero, FpPhonePrefix.None]];
  const optionSets: readonly FpMobilePhoneOptions[] = requirements.flatMap((calling_code) => requirements.flatMap((national_prefix) => prefixSets
    .filter((prefix_set) => calling_code !== FpPhoneRequirement.Required || prefix_set.length > 0)
    .map((prefix_set) => ({callingCode: calling_code, nationalPrefix: national_prefix, internationalPrefixes: prefix_set, separators: [], parentheses: false}))));

  it('pass the options they were written for in every country', () => {
    const failedExamples = fpMobilePhoneAll.flatMap((mobile_rule) => optionSets.flatMap((phone_options) => {
      const example = checkMobilePhone(INVALID_PHONE_TEXT, mobile_rule, phone_options)?.example ?? '';
      return checkMobilePhone(example, mobile_rule, phone_options) === null ? [] : [`${mobile_rule.country} ${example} ${JSON.stringify(phone_options)}`];
    }));
    expect(failedExamples).toEqual([]);
  });
});
