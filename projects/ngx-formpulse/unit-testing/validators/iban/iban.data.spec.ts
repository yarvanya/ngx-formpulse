import {IBAN_DATA_SOURCE, IBAN_RULES} from '../../../lib/validators/iban/iban.data';
import {IBAN_NATIONAL_CHECKS} from '../../../lib/validators/iban/iban-national-checks';

const SEPA_COUNTRIES = 'AD AL AT BE BG CH CY CZ DE DK EE ES FI FR GB GI GR HR HU IE IS IT LI LT LU LV MC MD ME MK MT NL NO PL PT RO RS SE SI SK SM VA';
const REGISTRY_COUNTRIES = 'AD AE AL AT AZ BA BE BG BH BI BR BY CH CR CY CZ DE DJ DK DO EE EG ES FI FK FO FR GB GE GI GL GR GT HN HR HU IE IL IQ IS IT JO KW KZ LB LC LI LT LU LV LY MC MD ME MK MN MR MT MU NI NL NO OM PK PL PS PT QA RO RS RU SA SC SD SE SI SK SM SO ST SV TL TN TR UA VA VG XK YE';
const COUNTRY_SEPARATOR = ' ';
const NATIONAL_CHECK_COUNTRY_COUNT = 17;
const COUNTRY_AND_CHECK_DIGITS_LENGTH = 4;
const COUNTRY_CODE = /^[A-Z]{2}$/;

const IBAN_RULE_ENTRIES = Object.entries(IBAN_RULES);

describe('IBAN_RULES', () => {
  it('covers the countries of the official IBAN Registry', () => {
    expect(IBAN_RULE_ENTRIES.map(([country_code]) => country_code)).toEqual(REGISTRY_COUNTRIES.split(COUNTRY_SEPARATOR));
    expect(IBAN_RULE_ENTRIES.every(([country_code]) => COUNTRY_CODE.test(country_code))).toBe(true);
  });

  it('marks the SEPA countries and the countries with national check digits', () => {
    expect(IBAN_RULE_ENTRIES.filter(([, iban_rule]) => iban_rule?.isSepa === true).map(([country_code]) => country_code)).toEqual(SEPA_COUNTRIES.split(COUNTRY_SEPARATOR));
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
