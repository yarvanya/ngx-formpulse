import {signal} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {FormControl} from '@angular/forms';
import {form, type SchemaPath} from '@angular/forms/signals';
import {fpPassword} from '../../lib/signals/password';
import {isString} from '../../lib/utilities/core.utility';
import type {FpPasswordOptions} from '../../lib/validators/password/password';
import {fpPassword as fpReactivePassword} from '../../lib/validators/password/password.reactive';
import {PASSWORD_CASES} from '../support/cases/password.cases';

function createPasswordField(initial_value: string | null, apply_validator: (schema_path: SchemaPath<string | null>) => void) {
  const model = signal<{password: string | null}>({password: initial_value});
  const signalForm = TestBed.runInInjectionContext(() => form(model, (schema_path) => {
    apply_validator(schema_path.password);
  }));
  return signalForm.password;
}

const STRING_CASES = PASSWORD_CASES.filter((password_case) => isString(password_case.value) || password_case.value === null);

describe('fpPassword (Signal Forms)', () => {
  beforeEach(() => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(STRING_CASES)('$description: reasons are $reasons', ({value, options, reasons}) => {
    const passwordField = createPasswordField(isString(value) ? value : null, (schema_path) => {
      fpPassword(schema_path, options);
    });
    expect(passwordField().errors().length === 0).toBe(reasons.length === 0);
  });

  it('validates without options', () => {
    const [validationError] = createPasswordField('abc', (schema_path) => {
      fpPassword(schema_path);
    })().errors();
    expect(validationError).toMatchObject({kind: 'fpPassword', reasons: ['minLength']});
  });

  it('follows options read from a signal', () => {
    const minDigits = signal(0);
    const passwordField = createPasswordField('abcdefgh', (schema_path) => {
      fpPassword(schema_path, () => ({minDigits: minDigits()}));
    });
    expect(passwordField().errors()).toEqual([]);
    minDigits.set(1);
    expect(passwordField().errors()).toMatchObject([{reasons: ['digit']}]);
  });

  it('reports the same payload as Reactive Forms', () => {
    const options = {minUppercase: 1, forbiddenPasswords: ['qwerty']};
    const reactiveError: unknown = new FormControl('qwerty', [fpReactivePassword(options)]).errors?.['fpPassword'];
    const [validationError] = createPasswordField('qwerty', (schema_path) => {
      fpPassword(schema_path, options);
    })().errors();
    const expectedError = {
      reasons: ['minLength', 'uppercase', 'common'],
      requirements: {minLength: 8, maxLength: 64, minLowercase: 0, minUppercase: 1, minDigits: 0, minSymbols: 0, maxRepeatedCharacters: null},
      message: 'Use at least 8 characters and 1 uppercase letter. This password is too common, choose another one.'
    };
    expect(reactiveError).toEqual(expectedError);
    expect(validationError).toMatchObject({kind: 'fpPassword', ...expectedError});
  });

  it('types the parameters', () => {
    expectTypeOf<Parameters<typeof fpPassword<string>>[1]>().toEqualTypeOf<FpPasswordOptions | (() => FpPasswordOptions) | undefined>();
  });
});
