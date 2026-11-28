import {FpLocale} from '../../../lib/core/fp-locale';
import type {FpLocalePack} from '../../../lib/core/fp-locale-pack';
import {FpCountry} from '../../../lib/enums/fp-country';
import {fpLocalePl} from '../../../lib/locales/pl/pl';

describe('fpLocalePl', () => {
  it('declares the pl locale', () => {
    expect(fpLocalePl.locale).toBe(FpLocale.Pl);
    expectTypeOf(fpLocalePl.locale).toEqualTypeOf<FpLocale.Pl>();
  });

  it('satisfies FpLocalePack', () => {
    expectTypeOf(fpLocalePl).toExtend<FpLocalePack>();
  });

  it('translates fpPostCode with an example', () => {
    expect(fpLocalePl.messages.fpPostCode({country: FpCountry.UA, examples: ['01001']})).toBe('Wpisz poprawny kod pocztowy, np. 01001.');
  });

  it('translates fpPostCode without an example', () => {
    expect(fpLocalePl.messages.fpPostCode({country: null, examples: []})).toBe('Wpisz poprawny kod pocztowy.');
  });

  it('translates fpEmail', () => {
    expect(fpLocalePl.messages.fpEmail).toBe('Wpisz poprawny adres e-mail, np. name@example.com.');
  });

  it('translates fpRequired', () => {
    expect(fpLocalePl.messages.fpRequired).toBe('To pole jest wymagane.');
  });

  it('translates fpIban for a wrong length', () => {
    expect(fpLocalePl.messages.fpIban({reason: 'length', country: null, length: 22})).toBe('Liczba znaków tego numeru IBAN musi wynosić 22.');
  });

  it('translates fpIban for every other reason', () => {
    expect(fpLocalePl.messages.fpIban({reason: 'characters', country: null, length: null})).toBe('IBAN zawiera tylko litery i cyfry.');
    expect(fpLocalePl.messages.fpIban({reason: 'checksum', country: null, length: null})).toBe('Ten numer IBAN jest nieprawidłowy. Sprawdź, czy każdy znak został wpisany poprawnie.');
    expect(fpLocalePl.messages.fpIban({reason: 'country', country: null, length: null})).toBe('Sprawdź kod kraju na początku numeru IBAN.');
    expect(fpLocalePl.messages.fpIban({reason: 'countryNotAllowed', country: null, length: null})).toBe('Numery IBAN z tego kraju nie są akceptowane.');
    expect(fpLocalePl.messages.fpIban({reason: 'structure', country: null, length: null})).toBe('Niektóre znaki tego numeru IBAN są w niewłaściwym miejscu.');
  });
});
