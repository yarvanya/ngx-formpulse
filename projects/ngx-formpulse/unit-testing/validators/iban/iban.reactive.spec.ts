import {FormControl, type ValidatorFn} from '@angular/forms';
import {FpLocale} from '../../../lib/core/fp-locale';
import {FpCountry} from '../../../lib/enums/fp-country';
import type {FpIbanCountries, FpIbanOptions} from '../../../lib/validators/iban/iban';
import {fpIban} from '../../../lib/validators/iban/iban.reactive';
import {IBAN_CASES} from '../../support/cases/iban.cases';

const UKRAINIAN_IBAN_LENGTH = 29;

describe('fpIban (Reactive Forms)', () => {
  it.each(IBAN_CASES)('$description: reason is $reason', ({value, countries, strict, sepa, reason}) => {
    const control = new FormControl(value, [fpIban(countries, {strict, sepa})]);
    expect(control.valid).toBe(reason === null);
  });

  it('validates any registry country without arguments', () => {
    expect(new FormControl('UA213223130000026007233566002', [fpIban()]).errors).toEqual({
      fpIban: {reason: 'checksum', country: FpCountry.UA, length: UKRAINIAN_IBAN_LENGTH, message: 'This IBAN is not valid. Check that every character is entered correctly.'}
    });
  });

  it('accepts options without countries', () => {
    expect(new FormControl('UA213223130000026007233566001', [fpIban({sepa: true})]).hasError('fpIban')).toBe(true);
  });

  it('never changes the control value', () => {
    const control = new FormControl('ua21 3223 1300 0002 6007 2335 6600 1', [fpIban()]);
    expect(control.value).toBe('ua21 3223 1300 0002 6007 2335 6600 1');
  });

  it('accepts only FpCountry members, lists, null and typed options', () => {
    expectTypeOf(fpIban).toBeCallableWith();
    expectTypeOf(fpIban).toBeCallableWith(FpCountry.UA);
    expectTypeOf(fpIban).toBeCallableWith([FpCountry.PL, FpCountry.DE], {sepa: true});
    expectTypeOf(fpIban).toBeCallableWith(null, {strict: true, locale: FpLocale.Uk});
    expectTypeOf(fpIban).toBeCallableWith({message: 'Wrong IBAN.'});
    expectTypeOf<'UA'>().not.toExtend<FpIbanCountries | FpIbanOptions | undefined>();
    expectTypeOf<{sepa: 'yes'}>().not.toExtend<FpIbanOptions>();
    expectTypeOf(fpIban(FpCountry.UA)).toEqualTypeOf<ValidatorFn>();
  });
});
