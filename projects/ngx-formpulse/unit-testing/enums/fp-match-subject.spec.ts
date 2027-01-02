import {FpMatchSubject} from '../../lib/enums/fp-match-subject';

describe('FpMatchSubject', () => {
  it('lists password, email and value', () => {
    expect(Object.values(FpMatchSubject)).toEqual(['password', 'email', 'value']);
  });

  it('accepts only its subjects as values', () => {
    expectTypeOf<FpMatchSubject>().toEqualTypeOf<'email' | 'password' | 'value'>();
  });
});
