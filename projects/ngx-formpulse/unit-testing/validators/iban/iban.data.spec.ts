import {IBAN_DATA_SOURCE, IBAN_RULES} from '../../../lib/validators/iban/iban.data';
import {IBAN_NATIONAL_CHECKS} from '../../../lib/validators/iban/iban-national-checks';

const REGISTRY_COUNTRY_COUNT = 97;
const SEPA_COUNTRY_COUNT = 37;
const NATIONAL_CHECK_COUNTRY_COUNT = 17;
const COUNTRY_AND_CHECK_DIGITS_LENGTH = 4;
const COUNTRY_CODE = /^[A-Z]{2}$/;

const IBAN_RULE_ENTRIES = Object.entries(IBAN_RULES);

describe('IBAN_RULES', () => {
  it('covers the countries of the official IBAN Registry', () => {
    expect(IBAN_RULE_ENTRIES).toHaveLength(REGISTRY_COUNTRY_COUNT);
    expect(IBAN_RULE_ENTRIES.every(([country_code]) => COUNTRY_CODE.test(country_code))).toBe(true);
  });

  it('marks the SEPA countries and the countries with national check digits', () => {
    expect(IBAN_RULE_ENTRIES.filter(([, iban_rule]) => iban_rule?.isSepa === true)).toHaveLength(SEPA_COUNTRY_COUNT);
    expect(IBAN_RULE_ENTRIES.filter(([, iban_rule]) => iban_rule?.nationalCheck !== undefined)).toHaveLength(NATIONAL_CHECK_COUNTRY_COUNT);
  });

  it('anchors every BBAN pattern and uses known national checks', () => {
    for (const [, ibanRule] of IBAN_RULE_ENTRIES) {
      expect(ibanRule?.bban.source.startsWith('^(?:')).toBe(true);
      expect(ibanRule?.bban.source.endsWith(')$')).toBe(true);
      expect(ibanRule?.nationalCheck === undefined || ibanRule.nationalCheck in IBAN_NATIONAL_CHECKS).toBe(true);
    }
  });

  it('keeps the IBAN length longer than the country code and check digits', () => {
    for (const [, ibanRule] of IBAN_RULE_ENTRIES) {
      expect(ibanRule?.length).toBeGreaterThan(COUNTRY_AND_CHECK_DIGITS_LENGTH);
    }
  });
});

describe('IBAN_DATA_SOURCE', () => {
  it('records ibantools under MIT at a pinned commit', () => {
    expect(IBAN_DATA_SOURCE).toMatchObject({name: 'ibantools', license: 'MIT', commit: 'd42c8af6f6dd8ee29033bc98cc41baf8323b0744'});
  });
});
