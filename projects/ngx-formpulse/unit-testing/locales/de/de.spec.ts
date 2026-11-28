import {FpLocale} from '../../../lib/core/fp-locale';
import type {FpLocalePack} from '../../../lib/core/fp-locale-pack';
import {FpCountry} from '../../../lib/enums/fp-country';
import {fpLocaleDe} from '../../../lib/locales/de/de';

describe('fpLocaleDe', () => {
  it('declares the de locale', () => {
    expect(fpLocaleDe.locale).toBe(FpLocale.De);
    expectTypeOf(fpLocaleDe.locale).toEqualTypeOf<FpLocale.De>();
  });

  it('satisfies FpLocalePack', () => {
    expectTypeOf(fpLocaleDe).toExtend<FpLocalePack>();
  });

  it('translates fpPostCode with an example', () => {
    expect(fpLocaleDe.messages.fpPostCode({country: FpCountry.UA, examples: ['01001']})).toBe('Geben Sie eine gültige Postleitzahl ein, z. B. 01001.');
  });

  it('translates fpPostCode without an example', () => {
    expect(fpLocaleDe.messages.fpPostCode({country: null, examples: []})).toBe('Geben Sie eine gültige Postleitzahl ein.');
  });

  it('translates fpEmail', () => {
    expect(fpLocaleDe.messages.fpEmail).toBe('Geben Sie eine gültige E-Mail-Adresse ein, z. B. name@example.com.');
  });

  it('translates fpRequired', () => {
    expect(fpLocaleDe.messages.fpRequired).toBe('Dieses Feld ist erforderlich.');
  });

  it('translates fpIban for a wrong length', () => {
    expect(fpLocaleDe.messages.fpIban({reason: 'length', country: null, length: 22})).toBe('Diese IBAN muss 22 Zeichen lang sein.');
  });

  it('translates fpIban for every other reason', () => {
    expect(fpLocaleDe.messages.fpIban({reason: 'characters', country: null, length: null})).toBe('Eine IBAN enthält nur Buchstaben und Ziffern.');
    expect(fpLocaleDe.messages.fpIban({reason: 'checksum', country: null, length: null})).toBe('Diese IBAN ist ungültig. Prüfen Sie, ob jedes Zeichen richtig eingegeben ist.');
    expect(fpLocaleDe.messages.fpIban({reason: 'country', country: null, length: null})).toBe('Prüfen Sie den Ländercode am Anfang der IBAN.');
    expect(fpLocaleDe.messages.fpIban({reason: 'countryNotAllowed', country: null, length: null})).toBe('IBANs aus diesem Land werden nicht akzeptiert.');
    expect(fpLocaleDe.messages.fpIban({reason: 'structure', country: null, length: null})).toBe('Einige Zeichen dieser IBAN stehen an der falschen Stelle.');
  });
});
