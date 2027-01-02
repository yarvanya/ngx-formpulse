import {FpLocale} from '../../../lib/core/fp-locale';
import type {FpLocalePack} from '../../../lib/core/fp-locale-pack';
import {FpCardBrand} from '../../../lib/enums/fp-card-brand';
import {FpCountry} from '../../../lib/enums/fp-country';
import {FpMatchSubject} from '../../../lib/enums/fp-match-subject';
import {FpUrlProtocol} from '../../../lib/enums/fp-url-protocol';
import {fpLocalePt} from '../../../lib/locales/pt/pt';
import {cardBrandLengths} from '../../support/card-brand-lengths';

describe('fpLocalePt', () => {
  it('declares the pt locale', () => {
    expect(fpLocalePt.locale).toBe(FpLocale.Pt);
    expectTypeOf(fpLocalePt.locale).toEqualTypeOf<typeof FpLocale.Pt>();
  });

  it('satisfies FpLocalePack', () => {
    expectTypeOf(fpLocalePt).toExtend<FpLocalePack>();
  });

  it('translates fpPostCode with an example', () => {
    expect(fpLocalePt.messages.fpPostCode({country: FpCountry.UA, examples: ['01001']})).toBe('Introduza um código postal válido, por exemplo 01001.');
  });

  it('translates fpPostCode without an example', () => {
    expect(fpLocalePt.messages.fpPostCode({country: null, examples: []})).toBe('Introduza um código postal válido.');
  });

  it('translates fpEmail', () => {
    expect(fpLocalePt.messages.fpEmail).toBe('Introduza um endereço de e-mail válido, por exemplo name@example.com.');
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
    expect(fpLocalePt.messages.fpIban({reason: 'notation', country: null, length: null})).toBe('Introduza o IBAN sem espaços, em maiúsculas.');
    expect(fpLocalePt.messages.fpIban({reason: 'structure', country: null, length: null})).toBe('Alguns caracteres deste IBAN não estão no lugar certo.');
  });

  it('translates fpMobilePhone with an example', () => {
    expect(fpLocalePt.messages.fpMobilePhone({reason: 'length', country: null, example: '+380501234567'})).toBe('Este número tem uma quantidade de algarismos errada, por exemplo +380501234567.');
    expect(fpLocalePt.messages.fpMobilePhone({reason: 'separator', country: null, example: '+380501234567'})).toBe('Este número contém um separador não permitido, por exemplo +380501234567.');
    expect(fpLocalePt.messages.fpMobilePhone({reason: 'parentheses', country: null, example: '+380501234567'})).toBe('Introduza o número sem parênteses, por exemplo +380501234567.');
    expect(fpLocalePt.messages.fpMobilePhone({reason: 'callingCode', country: null, example: '+380501234567'})).toBe('Introduza o número no formato permitido, por exemplo +380501234567.');
    expect(fpLocalePt.messages.fpMobilePhone({reason: 'internationalPrefix', country: null, example: '+380501234567'})).toBe('Introduza o número no formato permitido, por exemplo +380501234567.');
    expect(fpLocalePt.messages.fpMobilePhone({reason: 'nationalPrefix', country: null, example: '+380501234567'})).toBe('Introduza o número no formato permitido, por exemplo +380501234567.');
  });

  it('translates fpMobilePhone without an example', () => {
    expect(fpLocalePt.messages.fpMobilePhone({reason: 'characters', country: null, example: null})).toBe('Um número de telefone contém apenas algarismos, espaços, hífenes, pontos, parênteses e um + inicial.');
    expect(fpLocalePt.messages.fpMobilePhone({reason: 'country', country: null, example: null})).toBe('Não são aceites telemóveis deste país.');
    expect(fpLocalePt.messages.fpMobilePhone({reason: 'notMobile', country: null, example: null})).toBe('Este não é um número de telemóvel.');
    expect(fpLocalePt.messages.fpMobilePhone({reason: 'callingCode', country: null, example: null})).toBe('Introduza o número no formato permitido.');
  });

  it('translates fpUrl for a missing protocol', () => {
    expect(fpLocalePt.messages.fpUrl({reason: 'protocol', protocols: [FpUrlProtocol.Https, FpUrlProtocol.Http]})).toBe('Comece o endereço por https:// ou http://.');
  });

  it('translates fpUrl for every other reason', () => {
    const protocols = [FpUrlProtocol.Https];
    expect(fpLocalePt.messages.fpUrl({reason: 'credentials', protocols})).toBe('Remova o nome de utilizador e a palavra-passe do endereço.');
    expect(fpLocalePt.messages.fpUrl({reason: 'host', protocols})).toBe('Verifique o nome do site, por exemplo example.com.');
    expect(fpLocalePt.messages.fpUrl({reason: 'port', protocols})).toBe('Introduza uma porta de 1 a 65535.');
    expect(fpLocalePt.messages.fpUrl({reason: 'format', protocols})).toBe('Introduza um endereço web, por exemplo https://example.com.');
  });

  it('translates fpPassword needs with plural forms', () => {
    const requirements = {minLength: 12, maxLength: 64, minLowercase: 1, minUppercase: 2, minDigits: 5, minSymbols: 1, maxRepeatedCharacters: null};
    expect(fpLocalePt.messages.fpPassword({reasons: ['minLength', 'lowercase', 'uppercase', 'digit', 'symbol'], requirements})).toBe('Utilize pelo menos 12 caracteres, 1 letra minúscula, 2 letras maiúsculas, 5 dígitos e 1 símbolo.');
  });

  it('translates every other fpPassword reason', () => {
    const requirements = {minLength: 8, maxLength: 64, minLowercase: 0, minUppercase: 0, minDigits: 0, minSymbols: 0, maxRepeatedCharacters: 3};
    expect(fpLocalePt.messages.fpPassword({reasons: ['maxLength', 'whitespace', 'unicode', 'repeated', 'common'], requirements})).toBe('Utilize no máximo 64 caracteres. Remova os espaços. Utilize apenas letras latinas, dígitos e símbolos. Não repita um carácter mais de 3 vezes seguidas. Esta palavra-passe é demasiado comum, escolha outra.');
    expect(fpLocalePt.messages.fpPassword({reasons: ['format'], requirements})).toBe('Introduza uma palavra-passe.');
  });

  it('translates fpMatch for every subject', () => {
    expect(fpLocalePt.messages.fpMatch({subject: FpMatchSubject.Password})).toBe('As palavras-passe não coincidem.');
    expect(fpLocalePt.messages.fpMatch({subject: FpMatchSubject.Email})).toBe('Os endereços de e-mail não coincidem.');
    expect(fpLocalePt.messages.fpMatch({subject: FpMatchSubject.Value})).toBe('Os valores não coincidem.');
  });

  it('translates fpCardNumber for every reason', () => {
    const acceptedBrands = [FpCardBrand.Visa, FpCardBrand.Mastercard, FpCardBrand.Mir];
    expect(fpLocalePt.messages.fpCardNumber({reason: 'format', brand: null, lengths: [], acceptedBrands: []})).toBe('Introduza o número do cartão apenas com dígitos.');
    expect(fpLocalePt.messages.fpCardNumber({reason: 'brand', brand: FpCardBrand.AmericanExpress, lengths: cardBrandLengths(FpCardBrand.AmericanExpress), acceptedBrands})).toBe('Apenas são aceites cartões Visa, Mastercard e Mir.');
    expect(fpLocalePt.messages.fpCardNumber({reason: 'length', brand: FpCardBrand.Visa, lengths: cardBrandLengths(FpCardBrand.Visa), acceptedBrands: []})).toBe('Os números de cartão Visa têm 16, 18 ou 19 dígitos.');
    expect(fpLocalePt.messages.fpCardNumber({reason: 'length', brand: null, lengths: cardBrandLengths(null), acceptedBrands: []})).toBe('Os números de cartão têm de 12 a 19 dígitos.');
    expect(fpLocalePt.messages.fpCardNumber({reason: 'checksum', brand: FpCardBrand.Visa, lengths: cardBrandLengths(FpCardBrand.Visa), acceptedBrands: []})).toBe('Verifique se o número do cartão tem algum erro.');
  });
});
