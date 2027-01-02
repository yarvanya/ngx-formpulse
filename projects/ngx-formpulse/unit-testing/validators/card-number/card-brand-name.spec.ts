import {FpCardBrand} from '../../../lib/enums/fp-card-brand';
import {fpCardBrandName} from '../../../lib/validators/card-number/card-brand-name';

describe('fpCardBrandName', () => {
  it('names every brand', () => {
    expect(Object.values(FpCardBrand).map((brand) => fpCardBrandName(brand))).toEqual(['Visa', 'Mastercard', 'American Express', 'Diners Club', 'Troy', 'Discover', 'JCB', 'UnionPay', 'Maestro', 'Elo', 'Mir', 'Hiper', 'Hipercard', 'Naranja', 'Verve']);
  });

  it('returns an unknown value as it is', () => {
    const requestedBrands: string[] = ['amex', 'toString'];
    const brands = requestedBrands as FpCardBrand[];
    expect(brands.map((brand) => fpCardBrandName(brand))).toEqual(['amex', 'toString']);
  });
});
