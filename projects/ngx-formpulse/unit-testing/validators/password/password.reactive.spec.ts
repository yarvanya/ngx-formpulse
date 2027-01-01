import {FormControl, type ValidatorFn} from '@angular/forms';
import {FpLocale} from '../../../lib/core/fp-locale';
import type {FpPasswordOptions} from '../../../lib/validators/password/password';
import {fpPassword} from '../../../lib/validators/password/password.reactive';
import {PASSWORD_CASES} from '../../support/cases/password.cases';

describe('fpPassword (Reactive Forms)', () => {
  beforeEach(() => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(PASSWORD_CASES)('$description: reasons are $reasons', ({value, options, reasons}) => {
    expect(new FormControl(value, [fpPassword(options)]).valid).toBe(reasons.length === 0);
  });

  it('validates without options', () => {
    expect(new FormControl('abc', [fpPassword()]).errors).toEqual({
      fpPassword: {
        reasons: ['minLength'],
        requirements: {minLength: 8, maxLength: 64, minLowercase: 0, minUppercase: 0, minDigits: 0, minSymbols: 0, maxRepeatedCharacters: null},
        message: 'Use at least 8 characters.'
      }
    });
  });

  it('never changes the control value', () => {
    const control = new FormControl(' secret phrase ', [fpPassword()]);
    expect(control.valid).toBe(true);
    expect(control.value).toBe(' secret phrase ');
  });

  it('accepts only typed options', () => {
    expectTypeOf(fpPassword).toBeCallableWith();
    expectTypeOf(fpPassword).toBeCallableWith({minLength: 12, maxLength: 128, minLowercase: 1, minUppercase: 1, minDigits: 1, minSymbols: 1});
    expectTypeOf(fpPassword).toBeCallableWith({allowWhitespace: false, allowUnicode: false, maxRepeatedCharacters: 3, forbiddenPasswords: ['acme2027']});
    expectTypeOf(fpPassword).toBeCallableWith({locale: FpLocale.Uk, message: 'Choose a stronger password.'});
    expectTypeOf<{minLength: '8'}>().not.toExtend<FpPasswordOptions>();
    expectTypeOf<{forbiddenPasswords: 'password'}>().not.toExtend<FpPasswordOptions>();
    expectTypeOf(fpPassword()).toEqualTypeOf<ValidatorFn>();
  });
});
