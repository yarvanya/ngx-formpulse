import {FpLocale} from '../../../lib/core/fp-locale';
import type {FpLocalePack} from '../../../lib/core/fp-locale-pack';
import {FpCardBrand} from '../../../lib/enums/fp-card-brand';
import {FpCountry} from '../../../lib/enums/fp-country';
import {FpMatchSubject} from '../../../lib/enums/fp-match-subject';
import {FpUrlProtocol} from '../../../lib/enums/fp-url-protocol';
import {fpLocalePl} from '../../../lib/locales/pl/pl';
import {cardBrandLengths} from '../../support/card-brand-lengths';

describe('fpLocalePl', () => {
  it('declares the pl locale', () => {
    expect(fpLocalePl.locale).toBe(FpLocale.Pl);
    expectTypeOf(fpLocalePl.locale).toEqualTypeOf<typeof FpLocale.Pl>();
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
    expect(fpLocalePl.messages.fpIban({reason: 'notation', country: null, length: null})).toBe('Wpisz IBAN bez spacji, wielkimi literami.');
    expect(fpLocalePl.messages.fpIban({reason: 'structure', country: null, length: null})).toBe('Niektóre znaki tego numeru IBAN są w niewłaściwym miejscu.');
  });

  it('translates fpMobilePhone with an example', () => {
    expect(fpLocalePl.messages.fpMobilePhone({reason: 'length', country: null, example: '+380501234567'})).toBe('Ten numer ma nieprawidłową liczbę cyfr, np. +380501234567.');
    expect(fpLocalePl.messages.fpMobilePhone({reason: 'separator', country: null, example: '+380501234567'})).toBe('Ten numer zawiera niedozwolony separator, np. +380501234567.');
    expect(fpLocalePl.messages.fpMobilePhone({reason: 'parentheses', country: null, example: '+380501234567'})).toBe('Wpisz numer bez nawiasów, np. +380501234567.');
    expect(fpLocalePl.messages.fpMobilePhone({reason: 'callingCode', country: null, example: '+380501234567'})).toBe('Wpisz numer w dozwolonym formacie, np. +380501234567.');
    expect(fpLocalePl.messages.fpMobilePhone({reason: 'internationalPrefix', country: null, example: '+380501234567'})).toBe('Wpisz numer w dozwolonym formacie, np. +380501234567.');
    expect(fpLocalePl.messages.fpMobilePhone({reason: 'nationalPrefix', country: null, example: '+380501234567'})).toBe('Wpisz numer w dozwolonym formacie, np. +380501234567.');
  });

  it('translates fpMobilePhone without an example', () => {
    expect(fpLocalePl.messages.fpMobilePhone({reason: 'characters', country: null, example: null})).toBe('Numer telefonu zawiera tylko cyfry, spacje, myślniki, kropki, nawiasy i + na początku.');
    expect(fpLocalePl.messages.fpMobilePhone({reason: 'country', country: null, example: null})).toBe('Numery komórkowe z tego kraju nie są akceptowane.');
    expect(fpLocalePl.messages.fpMobilePhone({reason: 'notMobile', country: null, example: null})).toBe('To nie jest numer komórkowy.');
    expect(fpLocalePl.messages.fpMobilePhone({reason: 'callingCode', country: null, example: null})).toBe('Wpisz numer w dozwolonym formacie.');
  });

  it('translates fpUrl for a missing protocol', () => {
    expect(fpLocalePl.messages.fpUrl({reason: 'protocol', protocols: [FpUrlProtocol.Https, FpUrlProtocol.Http]})).toBe('Zacznij adres od https:// lub http://.');
  });

  it('translates fpUrl for every other reason', () => {
    const protocols = [FpUrlProtocol.Https];
    expect(fpLocalePl.messages.fpUrl({reason: 'credentials', protocols})).toBe('Usuń z adresu nazwę użytkownika i hasło.');
    expect(fpLocalePl.messages.fpUrl({reason: 'host', protocols})).toBe('Sprawdź nazwę witryny, np. example.com.');
    expect(fpLocalePl.messages.fpUrl({reason: 'port', protocols})).toBe('Wpisz port od 1 do 65535.');
    expect(fpLocalePl.messages.fpUrl({reason: 'format', protocols})).toBe('Wpisz adres internetowy, np. https://example.com.');
  });

  it('translates fpPassword needs with plural forms', () => {
    const requirements = {minLength: 12, maxLength: 64, minLowercase: 1, minUppercase: 2, minDigits: 5, minSymbols: 1, maxRepeatedCharacters: null};
    expect(fpLocalePl.messages.fpPassword({reasons: ['minLength', 'lowercase', 'uppercase', 'digit', 'symbol'], requirements})).toBe('Hasło musi zawierać co najmniej 12 znaków, 1 małą literę, 2 wielkie litery, 5 cyfr i 1 znak specjalny.');
  });

  it('translates every other fpPassword reason', () => {
    const requirements = {minLength: 8, maxLength: 64, minLowercase: 0, minUppercase: 0, minDigits: 0, minSymbols: 0, maxRepeatedCharacters: 3};
    expect(fpLocalePl.messages.fpPassword({reasons: ['maxLength', 'whitespace', 'unicode', 'repeated', 'common'], requirements})).toBe('Hasło może zawierać najwyżej 64 znaki. Usuń spacje. Używaj tylko liter łacińskich, cyfr i znaków specjalnych. Nie powtarzaj znaku więcej niż 3 razy z rzędu. To hasło jest zbyt popularne, wybierz inne.');
    expect(fpLocalePl.messages.fpPassword({reasons: ['format'], requirements})).toBe('Wpisz hasło.');
  });

  it('translates fpMatch for every subject', () => {
    expect(fpLocalePl.messages.fpMatch({subject: FpMatchSubject.Password})).toBe('Hasła nie są zgodne.');
    expect(fpLocalePl.messages.fpMatch({subject: FpMatchSubject.Email})).toBe('Adresy e-mail nie są zgodne.');
    expect(fpLocalePl.messages.fpMatch({subject: FpMatchSubject.Value})).toBe('Wartości nie są zgodne.');
  });

  it('translates fpCardNumber for every reason', () => {
    const acceptedBrands = [FpCardBrand.Visa, FpCardBrand.Mastercard, FpCardBrand.Mir];
    expect(fpLocalePl.messages.fpCardNumber({reason: 'format', brand: null, lengths: [], acceptedBrands: []})).toBe('Wpisz numer karty, używając tylko cyfr.');
    expect(fpLocalePl.messages.fpCardNumber({reason: 'brand', brand: FpCardBrand.AmericanExpress, lengths: cardBrandLengths(FpCardBrand.AmericanExpress), acceptedBrands})).toBe('Akceptowane są tylko karty Visa, Mastercard i Mir.');
    expect(fpLocalePl.messages.fpCardNumber({reason: 'length', brand: FpCardBrand.Visa, lengths: cardBrandLengths(FpCardBrand.Visa), acceptedBrands: []})).toBe('Numer karty Visa ma 16, 18 lub 19 cyfr.');
    expect(fpLocalePl.messages.fpCardNumber({reason: 'length', brand: null, lengths: cardBrandLengths(null), acceptedBrands: []})).toBe('Numer karty ma od 12 do 19 cyfr.');
    expect(fpLocalePl.messages.fpCardNumber({reason: 'checksum', brand: FpCardBrand.Visa, lengths: cardBrandLengths(FpCardBrand.Visa), acceptedBrands: []})).toBe('Sprawdź, czy w numerze karty nie ma literówki.');
  });
});
