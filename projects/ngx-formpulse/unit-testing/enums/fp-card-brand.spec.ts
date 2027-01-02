import {FpCardBrand} from '../../lib/enums/fp-card-brand';

describe('FpCardBrand', () => {
  it('lists the 15 brands of the credit-card-type data in their order', () => {
    expect(Object.values(FpCardBrand)).toEqual(['visa', 'mastercard', 'american-express', 'diners-club', 'troy', 'discover', 'jcb', 'unionpay', 'maestro', 'elo', 'mir', 'hiper', 'hipercard', 'naranja', 'verve']);
  });

  it('accepts only its brands as values', () => {
    expectTypeOf<'visa'>().toExtend<FpCardBrand>();
    expectTypeOf<'amex'>().not.toExtend<FpCardBrand>();
  });
});
