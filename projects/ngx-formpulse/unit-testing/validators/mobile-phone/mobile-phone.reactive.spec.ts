import {FormControl, type ValidatorFn} from '@angular/forms';
import {FpLocale} from '../../../lib/core/fp-locale';
import {FpCountry} from '../../../lib/enums/fp-country';
import {FpPhonePrefix, FpPhoneRequirement} from '../../../lib/enums/fp-phone-format';
import {fpMobilePhonePl, fpMobilePhoneUa} from '../../../lib/mobile-phones/mobile-phones.data';
import type {FpMobilePhoneOptions, FpMobilePhoneRules} from '../../../lib/validators/mobile-phone/mobile-phone';
import {fpMobilePhone} from '../../../lib/validators/mobile-phone/mobile-phone.reactive';
import {MOBILE_PHONE_CASES} from '../../support/cases/mobile-phone.cases';

describe('fpMobilePhone (Reactive Forms)', () => {
  it.each(MOBILE_PHONE_CASES)('$description ($rulesLabel, $optionsLabel): reason is $reason', ({value, rules, options, reason}) => {
    expect(new FormControl(value, [fpMobilePhone(rules, options)]).valid).toBe(reason === null);
  });

  it('reports the error under fpMobilePhone', () => {
    expect(new FormControl('+380441234567', [fpMobilePhone(fpMobilePhoneUa)]).errors).toEqual({
      fpMobilePhone: {reason: 'notMobile', country: FpCountry.UA, example: '+380501234567', message: 'This is not a mobile number.'}
    });
  });

  it('never changes the control value', () => {
    const control = new FormControl('050 123 45 67', [fpMobilePhone(fpMobilePhoneUa)]);
    expect(control.value).toBe('050 123 45 67');
  });

  it('accepts rules and typed options only', () => {
    expectTypeOf(fpMobilePhone).toBeCallableWith(fpMobilePhoneUa);
    expectTypeOf(fpMobilePhone).toBeCallableWith([fpMobilePhoneUa, fpMobilePhonePl], {callingCode: FpPhoneRequirement.Required, internationalPrefixes: [FpPhonePrefix.Plus], separators: [], parentheses: false, locale: FpLocale.Uk});
    expectTypeOf<'UA'>().not.toExtend<FpMobilePhoneRules>();
    expectTypeOf<{callingCode: 'sometimes'}>().not.toExtend<FpMobilePhoneOptions>();
    expectTypeOf(fpMobilePhone(fpMobilePhoneUa)).toEqualTypeOf<ValidatorFn>();
  });
});
