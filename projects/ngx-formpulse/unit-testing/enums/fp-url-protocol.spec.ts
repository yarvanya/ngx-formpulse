import {FpUrlProtocol} from '../../lib/enums/fp-url-protocol';

describe('FpUrlProtocol', () => {
  it('lists https, http, ftp, ftps, ws and wss', () => {
    expect(Object.values(FpUrlProtocol)).toEqual(['https', 'http', 'ftp', 'ftps', 'ws', 'wss']);
  });

  it('accepts only its schemes as values', () => {
    expectTypeOf<FpUrlProtocol>().toEqualTypeOf<'ftp' | 'ftps' | 'http' | 'https' | 'ws' | 'wss'>();
  });
});
