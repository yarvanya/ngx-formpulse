import type {FpCardBrand} from '../../lib/enums/fp-card-brand';
import {CARD_BRAND_RULES, UNKNOWN_BRAND_LENGTHS} from '../../lib/validators/card-number/card-number.data';

export function cardBrandLengths(brand: FpCardBrand | null): readonly number[] {
  return brand === null ? UNKNOWN_BRAND_LENGTHS : CARD_BRAND_RULES.find((brand_rule) => brand_rule.brand === brand)?.lengths ?? [];
}
