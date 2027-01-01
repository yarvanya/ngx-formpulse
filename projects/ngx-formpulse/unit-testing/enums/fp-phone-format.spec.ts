import {FpPhonePrefix, FpPhoneRequirement, FpPhoneSeparator} from '../../lib/enums/fp-phone-format';

describe('FpPhoneRequirement', () => {
  it('lists required, optional and forbidden', () => {
    expect(Object.values(FpPhoneRequirement)).toEqual(['required', 'optional', 'forbidden']);
  });
});

describe('FpPhonePrefix', () => {
  it('lists plus, double zero and none', () => {
    expect(Object.values(FpPhonePrefix)).toEqual(['plus', 'doubleZero', 'none']);
  });
});

describe('FpPhoneSeparator', () => {
  it('lists space, hyphen and dot', () => {
    expect(Object.values(FpPhoneSeparator)).toEqual(['space', 'hyphen', 'dot']);
  });
});
