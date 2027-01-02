import {FpLocale} from '../../../lib/core/fp-locale';
import type {FpLocalePack} from '../../../lib/core/fp-locale-pack';
import {FpCardBrand} from '../../../lib/enums/fp-card-brand';
import {FpCountry} from '../../../lib/enums/fp-country';
import {FpMatchSubject} from '../../../lib/enums/fp-match-subject';
import {FpUrlProtocol} from '../../../lib/enums/fp-url-protocol';
import {fpLocaleEs} from '../../../lib/locales/es/es';
import {cardBrandLengths} from '../../support/card-brand-lengths';

describe('fpLocaleEs', () => {
  it('declares the es locale', () => {
    expect(fpLocaleEs.locale).toBe(FpLocale.Es);
    expectTypeOf(fpLocaleEs.locale).toEqualTypeOf<typeof FpLocale.Es>();
  });

  it('satisfies FpLocalePack', () => {
    expectTypeOf(fpLocaleEs).toExtend<FpLocalePack>();
  });

  it('translates fpPostCode with an example', () => {
    expect(fpLocaleEs.messages.fpPostCode({country: FpCountry.UA, examples: ['01001']})).toBe('Introduce un código postal válido, por ejemplo 01001.');
  });

  it('translates fpPostCode without an example', () => {
    expect(fpLocaleEs.messages.fpPostCode({country: null, examples: []})).toBe('Introduce un código postal válido.');
  });

  it('translates fpEmail', () => {
    expect(fpLocaleEs.messages.fpEmail).toBe('Introduce un correo electrónico válido, por ejemplo name@example.com.');
  });

  it('translates fpRequired', () => {
    expect(fpLocaleEs.messages.fpRequired).toBe('Este campo es obligatorio.');
  });

  it('translates fpIban for a wrong length', () => {
    expect(fpLocaleEs.messages.fpIban({reason: 'length', country: null, length: 22})).toBe('Este IBAN debe tener 22 caracteres.');
  });

  it('translates fpIban for every other reason', () => {
    expect(fpLocaleEs.messages.fpIban({reason: 'characters', country: null, length: null})).toBe('Un IBAN solo contiene letras y números.');
    expect(fpLocaleEs.messages.fpIban({reason: 'checksum', country: null, length: null})).toBe('Este IBAN no es válido. Comprueba que cada carácter esté bien escrito.');
    expect(fpLocaleEs.messages.fpIban({reason: 'country', country: null, length: null})).toBe('Comprueba el código de país al inicio del IBAN.');
    expect(fpLocaleEs.messages.fpIban({reason: 'countryNotAllowed', country: null, length: null})).toBe('No se aceptan IBAN de este país.');
    expect(fpLocaleEs.messages.fpIban({reason: 'notation', country: null, length: null})).toBe('Introduce el IBAN sin espacios y en mayúsculas.');
    expect(fpLocaleEs.messages.fpIban({reason: 'structure', country: null, length: null})).toBe('Algunos caracteres de este IBAN no están en su sitio.');
  });

  it('translates fpMobilePhone with an example', () => {
    expect(fpLocaleEs.messages.fpMobilePhone({reason: 'length', country: null, example: '+380501234567'})).toBe('Este número tiene una cantidad de dígitos incorrecta, por ejemplo +380501234567.');
    expect(fpLocaleEs.messages.fpMobilePhone({reason: 'separator', country: null, example: '+380501234567'})).toBe('Este número contiene un separador no permitido, por ejemplo +380501234567.');
    expect(fpLocaleEs.messages.fpMobilePhone({reason: 'parentheses', country: null, example: '+380501234567'})).toBe('Introduce el número sin paréntesis, por ejemplo +380501234567.');
    expect(fpLocaleEs.messages.fpMobilePhone({reason: 'callingCode', country: null, example: '+380501234567'})).toBe('Introduce el número en el formato permitido, por ejemplo +380501234567.');
    expect(fpLocaleEs.messages.fpMobilePhone({reason: 'internationalPrefix', country: null, example: '+380501234567'})).toBe('Introduce el número en el formato permitido, por ejemplo +380501234567.');
    expect(fpLocaleEs.messages.fpMobilePhone({reason: 'nationalPrefix', country: null, example: '+380501234567'})).toBe('Introduce el número en el formato permitido, por ejemplo +380501234567.');
  });

  it('translates fpMobilePhone without an example', () => {
    expect(fpLocaleEs.messages.fpMobilePhone({reason: 'characters', country: null, example: null})).toBe('Un número de teléfono solo contiene dígitos, espacios, guiones, puntos, paréntesis y un + inicial.');
    expect(fpLocaleEs.messages.fpMobilePhone({reason: 'country', country: null, example: null})).toBe('No se aceptan móviles de este país.');
    expect(fpLocaleEs.messages.fpMobilePhone({reason: 'notMobile', country: null, example: null})).toBe('Este no es un número de móvil.');
    expect(fpLocaleEs.messages.fpMobilePhone({reason: 'callingCode', country: null, example: null})).toBe('Introduce el número en el formato permitido.');
  });

  it('translates fpUrl for a missing protocol', () => {
    expect(fpLocaleEs.messages.fpUrl({reason: 'protocol', protocols: [FpUrlProtocol.Https, FpUrlProtocol.Http]})).toBe('Empieza la dirección con https:// o http://.');
  });

  it('translates fpUrl for every other reason', () => {
    const protocols = [FpUrlProtocol.Https];
    expect(fpLocaleEs.messages.fpUrl({reason: 'credentials', protocols})).toBe('Quita el nombre de usuario y la contraseña de la dirección.');
    expect(fpLocaleEs.messages.fpUrl({reason: 'host', protocols})).toBe('Revisa el nombre del sitio, por ejemplo example.com.');
    expect(fpLocaleEs.messages.fpUrl({reason: 'port', protocols})).toBe('Introduce un puerto del 1 al 65535.');
    expect(fpLocaleEs.messages.fpUrl({reason: 'format', protocols})).toBe('Introduce una dirección web, por ejemplo https://example.com.');
  });

  it('translates fpPassword needs with plural forms', () => {
    const requirements = {minLength: 12, maxLength: 64, minLowercase: 1, minUppercase: 2, minDigits: 5, minSymbols: 1, maxRepeatedCharacters: null};
    expect(fpLocaleEs.messages.fpPassword({reasons: ['minLength', 'lowercase', 'uppercase', 'digit', 'symbol'], requirements})).toBe('Usa al menos 12 caracteres, 1 letra minúscula, 2 letras mayúsculas, 5 dígitos y 1 símbolo.');
  });

  it('translates every other fpPassword reason', () => {
    const requirements = {minLength: 8, maxLength: 64, minLowercase: 0, minUppercase: 0, minDigits: 0, minSymbols: 0, maxRepeatedCharacters: 3};
    expect(fpLocaleEs.messages.fpPassword({reasons: ['maxLength', 'whitespace', 'unicode', 'repeated', 'common'], requirements})).toBe('Usa como máximo 64 caracteres. Quita los espacios. Usa solo letras latinas, dígitos y símbolos. No repitas un carácter más de 3 veces seguidas. Esta contraseña es demasiado común, elige otra.');
    expect(fpLocaleEs.messages.fpPassword({reasons: ['format'], requirements})).toBe('Introduce una contraseña.');
  });

  it('translates fpMatch for every subject', () => {
    expect(fpLocaleEs.messages.fpMatch({subject: FpMatchSubject.Password})).toBe('Las contraseñas no coinciden.');
    expect(fpLocaleEs.messages.fpMatch({subject: FpMatchSubject.Email})).toBe('Las direcciones de correo electrónico no coinciden.');
    expect(fpLocaleEs.messages.fpMatch({subject: FpMatchSubject.Value})).toBe('Los valores no coinciden.');
  });

  it('translates fpCardNumber for every reason', () => {
    const acceptedBrands = [FpCardBrand.Visa, FpCardBrand.Mastercard, FpCardBrand.Mir];
    expect(fpLocaleEs.messages.fpCardNumber({reason: 'format', brand: null, lengths: [], acceptedBrands: []})).toBe('Introduce el número de tarjeta solo con dígitos.');
    expect(fpLocaleEs.messages.fpCardNumber({reason: 'brand', brand: FpCardBrand.AmericanExpress, lengths: cardBrandLengths(FpCardBrand.AmericanExpress), acceptedBrands})).toBe('Solo se aceptan tarjetas Visa, Mastercard y Mir.');
    expect(fpLocaleEs.messages.fpCardNumber({reason: 'length', brand: FpCardBrand.Visa, lengths: cardBrandLengths(FpCardBrand.Visa), acceptedBrands: []})).toBe('Los números de tarjeta Visa tienen 16, 18 o 19 dígitos.');
    expect(fpLocaleEs.messages.fpCardNumber({reason: 'length', brand: null, lengths: cardBrandLengths(null), acceptedBrands: []})).toBe('Los números de tarjeta tienen de 12 a 19 dígitos.');
    expect(fpLocaleEs.messages.fpCardNumber({reason: 'checksum', brand: FpCardBrand.Visa, lengths: cardBrandLengths(FpCardBrand.Visa), acceptedBrands: []})).toBe('Revisa el número de tarjeta por si hay algún error.');
  });
});
