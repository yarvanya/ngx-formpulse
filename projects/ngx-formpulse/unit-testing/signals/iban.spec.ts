import {signal} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {FormControl} from '@angular/forms';
import {form, type SchemaPath} from '@angular/forms/signals';
import {FpCountry} from '../../lib/enums/fp-country';
import {fpIban} from '../../lib/signals/iban';
import {isString} from '../../lib/utilities/core.utility';
import type {FpIbanCountries, FpIbanOptions} from '../../lib/validators/iban/iban';
import {fpIban as fpReactiveIban} from '../../lib/validators/iban/iban.reactive';
import {IBAN_CASES} from '../support/cases/iban.cases';

const UKRAINIAN_IBAN = 'UA213223130000026007233566001';
const GERMAN_IBAN = 'DE89370400440532013000';
const GERMAN_IBAN_LENGTH = 22;

function createIbanField(initial_value: string | null, apply_validator: (schema_path: SchemaPath<string | null>) => void) {
  const model = signal<{iban: string | null}>({iban: initial_value});
  const signalForm = TestBed.runInInjectionContext(() => form(model, (schema_path) => {
    apply_validator(schema_path.iban);
  }));
  return signalForm.iban;
}

const STRING_CASES = IBAN_CASES.filter((iban_case) => isString(iban_case.value) || iban_case.value === null);

describe('fpIban (Signal Forms)', () => {
  it.each(STRING_CASES)('$description: reason is $reason', ({value, countries, strict, sepa, reason}) => {
    const initialValue = isString(value) ? value : null;
    const ibanField = createIbanField(initialValue, (schema_path) => {
      fpIban(schema_path, countries, {strict, sepa});
    });
    expect(ibanField().errors().length === 0).toBe(reason === null);
  });

  it('validates any registry country without arguments', () => {
    const [validationError] = createIbanField('QQ213223130000026007233566001', (schema_path) => {
      fpIban(schema_path);
    })().errors();
    expect(validationError).toMatchObject({kind: 'fpIban', reason: 'country', country: null, length: null});
  });

  it('follows countries read from a signal', () => {
    const countries = signal<FpIbanCountries>(FpCountry.DE);
    const ibanField = createIbanField(UKRAINIAN_IBAN, (schema_path) => {
      fpIban(schema_path, () => countries());
    });
    expect(ibanField().errors()).toMatchObject([{reason: 'countryNotAllowed'}]);
    countries.set([FpCountry.DE, FpCountry.UA]);
    expect(ibanField().errors()).toEqual([]);
  });

  it('follows options read from a signal', () => {
    const isSepa = signal(false);
    const ibanField = createIbanField(UKRAINIAN_IBAN, (schema_path) => {
      fpIban(schema_path, () => ({sepa: isSepa()}));
    });
    expect(ibanField().errors()).toEqual([]);
    isSepa.set(true);
    expect(ibanField().errors()).toMatchObject([{reason: 'countryNotAllowed'}]);
  });

  it('accepts countries with options read from a signal', () => {
    const isStrict = signal(true);
    const ibanField = createIbanField('de89 3704 0044 0532 0130 00', (schema_path) => {
      fpIban(schema_path, FpCountry.DE, () => ({strict: isStrict()}));
    });
    expect(ibanField().errors()).toMatchObject([{reason: 'characters'}]);
    isStrict.set(false);
    expect(ibanField().errors()).toEqual([]);
  });

  it('reports the same payload as Reactive Forms', () => {
    const reactiveError: unknown = new FormControl(GERMAN_IBAN, [fpReactiveIban(FpCountry.UA)]).errors?.['fpIban'];
    const [validationError] = createIbanField(GERMAN_IBAN, (schema_path) => {
      fpIban(schema_path, FpCountry.UA);
    })().errors();
    const expectedError = {reason: 'countryNotAllowed', country: FpCountry.DE, length: GERMAN_IBAN_LENGTH, message: 'IBANs of this country are not accepted.'};
    expect(reactiveError).toEqual(expectedError);
    expect(validationError).toMatchObject({kind: 'fpIban', ...expectedError});
  });

  it('types the parameters', () => {
    expectTypeOf<Parameters<typeof fpIban<string>>[1]>().toEqualTypeOf<FpIbanCountries | (() => FpIbanCountries)>();
    expectTypeOf<Parameters<typeof fpIban<string>>[2]>().toEqualTypeOf<FpIbanOptions | (() => FpIbanOptions) | undefined>();
    expectTypeOf<'UA'>().not.toExtend<Parameters<typeof fpIban<string>>[1]>();
  });
});
