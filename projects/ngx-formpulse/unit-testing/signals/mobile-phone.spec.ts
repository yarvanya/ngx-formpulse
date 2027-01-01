import {signal} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {FormControl} from '@angular/forms';
import {form, type SchemaPath} from '@angular/forms/signals';
import {FpCountry} from '../../lib/enums/fp-country';
import {FpPhoneRequirement} from '../../lib/enums/fp-phone-format';
import {fpMobilePhonePl, fpMobilePhoneUa} from '../../lib/mobile-phones/mobile-phones.data';
import {fpMobilePhone} from '../../lib/signals/mobile-phone';
import {isString} from '../../lib/utilities/core.utility';
import type {FpMobilePhoneOptions, FpMobilePhoneRules} from '../../lib/validators/mobile-phone/mobile-phone';
import {fpMobilePhone as fpReactiveMobilePhone} from '../../lib/validators/mobile-phone/mobile-phone.reactive';
import {MOBILE_PHONE_CASES} from '../support/cases/mobile-phone.cases';

const POLISH_MOBILE = '+48 512 345 678';

function createPhoneField(initial_value: string | null, apply_validator: (schema_path: SchemaPath<string | null>) => void) {
  const model = signal<{phone: string | null}>({phone: initial_value});
  const signalForm = TestBed.runInInjectionContext(() => form(model, (schema_path) => {
    apply_validator(schema_path.phone);
  }));
  return signalForm.phone;
}

const STRING_CASES = MOBILE_PHONE_CASES.filter((phone_case) => isString(phone_case.value) || phone_case.value === null);

describe('fpMobilePhone (Signal Forms)', () => {
  it.each(STRING_CASES)('$description ($rulesLabel, $optionsLabel): reason is $reason', ({value, rules, options, reason}) => {
    const initialValue = isString(value) ? value : null;
    const phoneField = createPhoneField(initialValue, (schema_path) => {
      fpMobilePhone(schema_path, rules, options);
    });
    expect(phoneField().errors().length === 0).toBe(reason === null);
  });

  it('validates without options', () => {
    expect(createPhoneField('+380441234567', (schema_path) => {
      fpMobilePhone(schema_path, fpMobilePhoneUa);
    })().errors()).toMatchObject([{kind: 'fpMobilePhone', reason: 'notMobile'}]);
  });

  it('follows rules read from a signal', () => {
    const rules = signal<FpMobilePhoneRules>(fpMobilePhoneUa);
    const phoneField = createPhoneField(POLISH_MOBILE, (schema_path) => {
      fpMobilePhone(schema_path, () => rules());
    });
    expect(phoneField().errors()).toMatchObject([{reason: 'country'}]);
    rules.set([fpMobilePhoneUa, fpMobilePhonePl]);
    expect(phoneField().errors()).toEqual([]);
  });

  it('follows options read from a signal', () => {
    const callingCode = signal<FpPhoneRequirement>(FpPhoneRequirement.Required);
    const phoneField = createPhoneField('050 123 45 67', (schema_path) => {
      fpMobilePhone(schema_path, fpMobilePhoneUa, () => ({callingCode: callingCode()}));
    });
    expect(phoneField().errors()).toMatchObject([{reason: 'callingCode'}]);
    callingCode.set(FpPhoneRequirement.Optional);
    expect(phoneField().errors()).toEqual([]);
  });

  it('reports the same payload as Reactive Forms', () => {
    const reactiveError: unknown = new FormControl(POLISH_MOBILE, [fpReactiveMobilePhone(fpMobilePhoneUa)]).errors?.['fpMobilePhone'];
    const [validationError] = createPhoneField(POLISH_MOBILE, (schema_path) => {
      fpMobilePhone(schema_path, fpMobilePhoneUa);
    })().errors();
    const expectedError = {reason: 'country', country: FpCountry.UA, example: '+380501234567', message: 'Mobile numbers of this country are not accepted.'};
    expect(reactiveError).toEqual(expectedError);
    expect(validationError).toMatchObject({kind: 'fpMobilePhone', ...expectedError});
  });

  it('types the parameters', () => {
    expectTypeOf<Parameters<typeof fpMobilePhone<string>>[1]>().toEqualTypeOf<FpMobilePhoneRules | (() => FpMobilePhoneRules)>();
    expectTypeOf<Parameters<typeof fpMobilePhone<string>>[2]>().toEqualTypeOf<FpMobilePhoneOptions | (() => FpMobilePhoneOptions) | undefined>();
  });
});
