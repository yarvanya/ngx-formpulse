import {FormControl, type ValidatorFn} from '@angular/forms';
import {FpLocale} from '../../../lib/core/fp-locale';
import {FpUrlProtocol} from '../../../lib/enums/fp-url-protocol';
import type {FpUrlOptions} from '../../../lib/validators/url/url';
import {fpUrl} from '../../../lib/validators/url/url.reactive';
import {URL_CASES} from '../../support/cases/url.cases';

describe('fpUrl (Reactive Forms)', () => {
  it.each(URL_CASES)('$description: reason is $reason', ({value, options, reason}) => {
    expect(new FormControl(value, [fpUrl(options)]).valid).toBe(reason === null);
  });

  it('validates without options', () => {
    expect(new FormControl('https://user@example.com', [fpUrl()]).errors).toEqual({
      fpUrl: {reason: 'credentials', protocols: [FpUrlProtocol.Https, FpUrlProtocol.Http], message: 'Remove the user name and password from the address.'}
    });
  });

  it('never changes the control value', () => {
    const control = new FormControl('  example.com ', [fpUrl({requireProtocol: false})]);
    expect(control.valid).toBe(true);
    expect(control.value).toBe('  example.com ');
  });

  it('accepts only typed options', () => {
    expectTypeOf(fpUrl).toBeCallableWith();
    expectTypeOf(fpUrl).toBeCallableWith({protocols: [FpUrlProtocol.Https], requireProtocol: false});
    expectTypeOf(fpUrl).toBeCallableWith({allowLocalhost: true, allowIpAddress: true, strict: true, locale: FpLocale.Uk});
    expectTypeOf(fpUrl).toBeCallableWith({message: 'Wrong address.'});
    expectTypeOf<{protocols: ['gopher']}>().not.toExtend<FpUrlOptions>();
    expectTypeOf<{requireProtocol: 'yes'}>().not.toExtend<FpUrlOptions>();
    expectTypeOf(fpUrl()).toEqualTypeOf<ValidatorFn>();
  });
});
