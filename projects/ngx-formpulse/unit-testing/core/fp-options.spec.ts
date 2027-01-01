import type {FpLocale} from '../../lib/core/fp-locale';
import type {FpBaseOptions} from '../../lib/core/fp-options';

describe('FpBaseOptions', () => {
  it('accepts only FpLocale values as locale', () => {
    expectTypeOf<FpBaseOptions['locale']>().toEqualTypeOf<FpLocale | undefined>();
    expectTypeOf<'ua'>().not.toExtend<FpLocale>();
  });

  it('keeps every option optional', () => {
    expectTypeOf({}).toExtend<FpBaseOptions>();
  });
});
