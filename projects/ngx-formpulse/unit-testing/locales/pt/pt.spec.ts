import {FpLocale} from '../../../lib/core/fp-locale';
import type {FpLocalePack} from '../../../lib/core/fp-locale-pack';
import {FpCountry} from '../../../lib/enums/fp-country';
import {fpLocalePt} from '../../../lib/locales/pt/pt';

describe('fpLocalePt', () => {
  it('declares the pt locale', () => {
    expect(fpLocalePt.locale).toBe(FpLocale.Pt);
    expectTypeOf(fpLocalePt.locale).toEqualTypeOf<FpLocale.Pt>();
  });

  it('satisfies FpLocalePack', () => {
    expectTypeOf(fpLocalePt).toExtend<FpLocalePack>();
  });

  it('translates fpPostCode with an example', () => {
    expect(fpLocalePt.messages.fpPostCode({country: FpCountry.UA, examples: ['01001']})).toBe('Insira um código postal válido, por exemplo 01001.');
  });

  it('translates fpPostCode without an example', () => {
    expect(fpLocalePt.messages.fpPostCode({country: null, examples: []})).toBe('Insira um código postal válido.');
  });

  it('translates fpEmail', () => {
    expect(fpLocalePt.messages.fpEmail).toBe('Insira um endereço de e-mail válido, por exemplo name@example.com.');
  });

  it('translates fpRequired', () => {
    expect(fpLocalePt.messages.fpRequired).toBe('Este campo é obrigatório.');
  });

  it('translates fpIban for a wrong length', () => {
    expect(fpLocalePt.messages.fpIban({reason: 'length', country: null, length: 22})).toBe('Este IBAN deve ter 22 caracteres.');
  });

  it('translates fpIban for every other reason', () => {
    expect(fpLocalePt.messages.fpIban({reason: 'characters', country: null, length: null})).toBe('Um IBAN contém apenas letras e algarismos.');
    expect(fpLocalePt.messages.fpIban({reason: 'checksum', country: null, length: null})).toBe('Este IBAN não é válido. Verifique se cada carácter foi introduzido corretamente.');
    expect(fpLocalePt.messages.fpIban({reason: 'country', country: null, length: null})).toBe('Verifique o código do país no início do IBAN.');
    expect(fpLocalePt.messages.fpIban({reason: 'countryNotAllowed', country: null, length: null})).toBe('Não são aceites IBAN deste país.');
    expect(fpLocalePt.messages.fpIban({reason: 'structure', country: null, length: null})).toBe('Alguns caracteres deste IBAN não estão no lugar certo.');
  });
});
