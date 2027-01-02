import {FormControl, type ValidatorFn} from '@angular/forms';
import {FpLocale} from '../../../lib/core/fp-locale';
import {FpCardBrand} from '../../../lib/enums/fp-card-brand';
import type {FpCardNumberOptions} from '../../../lib/validators/card-number/card-number';
import {fpCardNumber} from '../../../lib/validators/card-number/card-number.reactive';
import {CARD_NUMBER_CASES} from '../../support/cases/card-number.cases';
import {cardBrandLengths} from '../../support/card-brand-lengths';

describe('fpCardNumber (Reactive Forms)', () => {
  beforeEach(() => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(CARD_NUMBER_CASES)('$description: reason is $reason', ({value, options, reason}) => {
    expect(new FormControl(value, [fpCardNumber(options)]).valid).toBe(reason === null);
  });

  it('validates without options', () => {
    expect(new FormControl('4111111111111112', [fpCardNumber()]).errors).toEqual({
      fpCardNumber: {reason: 'checksum', brand: 'visa', lengths: cardBrandLengths(FpCardBrand.Visa), acceptedBrands: [], message: 'Check the card number for typos.'}
    });
  });

  it('never changes the control value', () => {
    const control = new FormControl(' 4111 1111 1111 1111 ', [fpCardNumber()]);
    expect(control.valid).toBe(true);
    expect(control.value).toBe(' 4111 1111 1111 1111 ');
  });

  it('accepts only typed options', () => {
    expectTypeOf(fpCardNumber).toBeCallableWith();
    expectTypeOf(fpCardNumber).toBeCallableWith({brands: [FpCardBrand.Visa, FpCardBrand.Mastercard], strict: true});
    expectTypeOf(fpCardNumber).toBeCallableWith({locale: FpLocale.Uk, message: 'Check the card number.'});
    expectTypeOf<{brands: 'visa'}>().not.toExtend<FpCardNumberOptions>();
    expectTypeOf(fpCardNumber()).toEqualTypeOf<ValidatorFn>();
  });
});
