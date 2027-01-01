import {signal} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {FormControl} from '@angular/forms';
import {form, type SchemaPath} from '@angular/forms/signals';
import {FpUrlProtocol} from '../../lib/enums/fp-url-protocol';
import {fpUrl} from '../../lib/signals/url';
import {isString} from '../../lib/utilities/core.utility';
import type {FpUrlOptions} from '../../lib/validators/url/url';
import {fpUrl as fpReactiveUrl} from '../../lib/validators/url/url.reactive';
import {URL_CASES} from '../support/cases/url.cases';

function createUrlField(initial_value: string | null, apply_validator: (schema_path: SchemaPath<string | null>) => void) {
  const model = signal<{website: string | null}>({website: initial_value});
  const signalForm = TestBed.runInInjectionContext(() => form(model, (schema_path) => {
    apply_validator(schema_path.website);
  }));
  return signalForm.website;
}

const STRING_CASES = URL_CASES.filter((url_case) => isString(url_case.value) || url_case.value === null);

describe('fpUrl (Signal Forms)', () => {
  it.each(STRING_CASES)('$description: reason is $reason', ({value, options, reason}) => {
    const urlField = createUrlField(isString(value) ? value : null, (schema_path) => {
      fpUrl(schema_path, options);
    });
    expect(urlField().errors().length === 0).toBe(reason === null);
  });

  it('validates without options', () => {
    const [validationError] = createUrlField('example.com', (schema_path) => {
      fpUrl(schema_path);
    })().errors();
    expect(validationError).toMatchObject({kind: 'fpUrl', reason: 'protocol'});
  });

  it('follows options read from a signal', () => {
    const allowLocalhost = signal(false);
    const urlField = createUrlField('http://localhost:4200', (schema_path) => {
      fpUrl(schema_path, () => ({allowLocalhost: allowLocalhost()}));
    });
    expect(urlField().errors()).toMatchObject([{reason: 'host'}]);
    allowLocalhost.set(true);
    expect(urlField().errors()).toEqual([]);
  });

  it('reports the same payload as Reactive Forms', () => {
    const options = {protocols: [FpUrlProtocol.Https]};
    const reactiveError: unknown = new FormControl('http://example.com', [fpReactiveUrl(options)]).errors?.['fpUrl'];
    const [validationError] = createUrlField('http://example.com', (schema_path) => {
      fpUrl(schema_path, options);
    })().errors();
    const expectedError = {reason: 'protocol', protocols: [FpUrlProtocol.Https], message: 'Start the address with https://.'};
    expect(reactiveError).toEqual(expectedError);
    expect(validationError).toMatchObject({kind: 'fpUrl', ...expectedError});
  });

  it('types the parameters', () => {
    expectTypeOf<Parameters<typeof fpUrl<string>>[1]>().toEqualTypeOf<FpUrlOptions | (() => FpUrlOptions) | undefined>();
  });
});
