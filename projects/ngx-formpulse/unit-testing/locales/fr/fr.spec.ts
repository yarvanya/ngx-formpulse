import {FpLocale} from '../../../lib/core/fp-locale';
import type {FpLocalePack} from '../../../lib/core/fp-locale-pack';
import {FpCountry} from '../../../lib/enums/fp-country';
import {fpLocaleFr} from '../../../lib/locales/fr/fr';

describe('fpLocaleFr', () => {
  it('declares the fr locale', () => {
    expect(fpLocaleFr.locale).toBe(FpLocale.Fr);
    expectTypeOf(fpLocaleFr.locale).toEqualTypeOf<FpLocale.Fr>();
  });

  it('satisfies FpLocalePack', () => {
    expectTypeOf(fpLocaleFr).toExtend<FpLocalePack>();
  });

  it('translates fpPostCode with an example', () => {
    expect(fpLocaleFr.messages.fpPostCode({country: FpCountry.UA, examples: ['01001']})).toBe('Saisissez un code postal valide, par exemple 01001.');
  });

  it('translates fpPostCode without an example', () => {
    expect(fpLocaleFr.messages.fpPostCode({country: null, examples: []})).toBe('Saisissez un code postal valide.');
  });

  it('translates fpEmail', () => {
    expect(fpLocaleFr.messages.fpEmail).toBe('Saisissez une adresse e-mail valide, par exemple name@example.com.');
  });

  it('translates fpRequired', () => {
    expect(fpLocaleFr.messages.fpRequired).toBe('Ce champ est obligatoire.');
  });

  it('translates fpIban for a wrong length', () => {
    expect(fpLocaleFr.messages.fpIban({reason: 'length', country: null, length: 22})).toBe('Cet IBAN doit comporter 22 caractères.');
  });

  it('translates fpIban for every other reason', () => {
    expect(fpLocaleFr.messages.fpIban({reason: 'characters', country: null, length: null})).toBe('Un IBAN ne contient que des lettres et des chiffres.');
    expect(fpLocaleFr.messages.fpIban({reason: 'checksum', country: null, length: null})).toBe('Cet IBAN n’est pas valide. Vérifiez que chaque caractère est correctement saisi.');
    expect(fpLocaleFr.messages.fpIban({reason: 'country', country: null, length: null})).toBe('Vérifiez le code pays au début de l’IBAN.');
    expect(fpLocaleFr.messages.fpIban({reason: 'countryNotAllowed', country: null, length: null})).toBe('Les IBAN de ce pays ne sont pas acceptés.');
    expect(fpLocaleFr.messages.fpIban({reason: 'structure', country: null, length: null})).toBe('Certains caractères de cet IBAN ne sont pas à leur place.');
  });
});
