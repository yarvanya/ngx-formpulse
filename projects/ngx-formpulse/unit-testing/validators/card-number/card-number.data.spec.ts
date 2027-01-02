import {FpCardBrand} from '../../../lib/enums/fp-card-brand';
import {CARD_BRAND_DATA_SOURCE, CARD_BRAND_RULES, UNKNOWN_BRAND_LENGTHS} from '../../../lib/validators/card-number/card-number.data';
import {isNumber} from '../../../lib/utilities/core.utility';

const MIN_CARD_LENGTH = 12;
const MAX_CARD_LENGTH = 19;
const MAX_PREFIX_LENGTH = 8;

describe('CARD_BRAND_RULES', () => {
  it('has one rule per brand, in the order of FpCardBrand', () => {
    expect(CARD_BRAND_RULES.map((brand_rule) => brand_rule.brand)).toEqual(Object.values(FpCardBrand));
  });

  it('uses lengths of 12 to 19 digits and prefixes of at most 8 digits with bounds of the same length', () => {
    for (const brandRule of CARD_BRAND_RULES) {
      expect(brandRule.lengths.every((length) => length >= MIN_CARD_LENGTH && length <= MAX_CARD_LENGTH)).toBe(true);
      for (const prefix of brandRule.prefixes) {
        const [lowest, highest] = isNumber(prefix) ? [prefix, prefix] : prefix;
        expect(String(lowest)).toHaveLength(String(highest).length);
        expect(String(lowest).length).toBeLessThanOrEqual(MAX_PREFIX_LENGTH);
        expect(lowest).toBeLessThanOrEqual(highest);
      }
    }
  });

  it('skips the check digit only for UnionPay', () => {
    expect(CARD_BRAND_RULES.filter((brand_rule) => !brand_rule.hasCheckDigit).map((brand_rule) => brand_rule.brand)).toEqual(['unionpay']);
  });

  it('accepts 12 to 19 digits for a number of no known brand', () => {
    expect(UNKNOWN_BRAND_LENGTHS).toEqual(Array.from({length: MAX_CARD_LENGTH - MIN_CARD_LENGTH + 1}, (unused_value, offset) => MIN_CARD_LENGTH + offset));
  });

  it('names its source', () => {
    expect(CARD_BRAND_DATA_SOURCE).toMatchObject({name: 'credit-card-type', license: 'MIT', commit: 'b5130783e7ef172848965f97d145ae42640ca9b3'});
  });
});
