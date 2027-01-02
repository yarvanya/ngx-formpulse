import {FpLocale} from '../../../lib/core/fp-locale';
import type {FpLocalePack} from '../../../lib/core/fp-locale-pack';
import {FpCountry} from '../../../lib/enums/fp-country';
import {FpMatchSubject} from '../../../lib/enums/fp-match-subject';
import {FpUrlProtocol} from '../../../lib/enums/fp-url-protocol';
import {fpLocaleDe} from '../../../lib/locales/de/de';

describe('fpLocaleDe', () => {
  it('declares the de locale', () => {
    expect(fpLocaleDe.locale).toBe(FpLocale.De);
    expectTypeOf(fpLocaleDe.locale).toEqualTypeOf<typeof FpLocale.De>();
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
    expect(fpLocaleDe.messages.fpIban({reason: 'notation', country: null, length: null})).toBe('Geben Sie die IBAN ohne Leerzeichen und in Großbuchstaben ein.');
    expect(fpLocaleDe.messages.fpIban({reason: 'structure', country: null, length: null})).toBe('Einige Zeichen dieser IBAN stehen an der falschen Stelle.');
  });

  it('translates fpMobilePhone with an example', () => {
    expect(fpLocaleDe.messages.fpMobilePhone({reason: 'length', country: null, example: '+380501234567'})).toBe('Diese Nummer hat eine falsche Anzahl von Ziffern, z. B. +380501234567.');
    expect(fpLocaleDe.messages.fpMobilePhone({reason: 'separator', country: null, example: '+380501234567'})).toBe('Diese Nummer enthält ein nicht erlaubtes Trennzeichen, z. B. +380501234567.');
    expect(fpLocaleDe.messages.fpMobilePhone({reason: 'parentheses', country: null, example: '+380501234567'})).toBe('Geben Sie die Nummer ohne Klammern ein, z. B. +380501234567.');
    expect(fpLocaleDe.messages.fpMobilePhone({reason: 'callingCode', country: null, example: '+380501234567'})).toBe('Geben Sie die Nummer im erlaubten Format ein, z. B. +380501234567.');
    expect(fpLocaleDe.messages.fpMobilePhone({reason: 'internationalPrefix', country: null, example: '+380501234567'})).toBe('Geben Sie die Nummer im erlaubten Format ein, z. B. +380501234567.');
    expect(fpLocaleDe.messages.fpMobilePhone({reason: 'nationalPrefix', country: null, example: '+380501234567'})).toBe('Geben Sie die Nummer im erlaubten Format ein, z. B. +380501234567.');
  });

  it('translates fpMobilePhone without an example', () => {
    expect(fpLocaleDe.messages.fpMobilePhone({reason: 'characters', country: null, example: null})).toBe('Eine Telefonnummer enthält nur Ziffern, Leerzeichen, Bindestriche, Punkte, Klammern und ein führendes +.');
    expect(fpLocaleDe.messages.fpMobilePhone({reason: 'country', country: null, example: null})).toBe('Mobilnummern aus diesem Land werden nicht akzeptiert.');
    expect(fpLocaleDe.messages.fpMobilePhone({reason: 'notMobile', country: null, example: null})).toBe('Das ist keine Mobilnummer.');
    expect(fpLocaleDe.messages.fpMobilePhone({reason: 'callingCode', country: null, example: null})).toBe('Geben Sie die Nummer im erlaubten Format ein.');
  });

  it('translates fpUrl for a missing protocol', () => {
    expect(fpLocaleDe.messages.fpUrl({reason: 'protocol', protocols: [FpUrlProtocol.Https, FpUrlProtocol.Http]})).toBe('Beginnen Sie die Adresse mit https:// oder http://.');
  });

  it('translates fpUrl for every other reason', () => {
    const protocols = [FpUrlProtocol.Https];
    expect(fpLocaleDe.messages.fpUrl({reason: 'credentials', protocols})).toBe('Entfernen Sie Benutzername und Passwort aus der Adresse.');
    expect(fpLocaleDe.messages.fpUrl({reason: 'host', protocols})).toBe('Prüfen Sie den Namen der Website, z. B. example.com.');
    expect(fpLocaleDe.messages.fpUrl({reason: 'port', protocols})).toBe('Geben Sie einen Port von 1 bis 65535 ein.');
    expect(fpLocaleDe.messages.fpUrl({reason: 'format', protocols})).toBe('Geben Sie eine Webadresse ein, z. B. https://example.com.');
  });

  it('translates fpPassword needs with plural forms', () => {
    const requirements = {minLength: 12, maxLength: 64, minLowercase: 1, minUppercase: 2, minDigits: 5, minSymbols: 1, maxRepeatedCharacters: null};
    expect(fpLocaleDe.messages.fpPassword({reasons: ['minLength', 'lowercase', 'uppercase', 'digit', 'symbol'], requirements})).toBe('Verwenden Sie mindestens 12 Zeichen, 1 Kleinbuchstaben, 2 Großbuchstaben, 5 Ziffern und 1 Sonderzeichen.');
  });

  it('translates every other fpPassword reason', () => {
    const requirements = {minLength: 8, maxLength: 64, minLowercase: 0, minUppercase: 0, minDigits: 0, minSymbols: 0, maxRepeatedCharacters: 3};
    expect(fpLocaleDe.messages.fpPassword({reasons: ['maxLength', 'whitespace', 'unicode', 'repeated', 'common'], requirements})).toBe('Verwenden Sie höchstens 64 Zeichen. Entfernen Sie die Leerzeichen. Verwenden Sie nur lateinische Buchstaben, Ziffern und Sonderzeichen. Wiederholen Sie ein Zeichen nicht mehr als 3 Mal hintereinander. Dieses Passwort wird zu häufig verwendet, wählen Sie ein anderes.');
    expect(fpLocaleDe.messages.fpPassword({reasons: ['format'], requirements})).toBe('Geben Sie ein Passwort ein.');
  });

  it('translates fpMatch for every subject', () => {
    expect(fpLocaleDe.messages.fpMatch({subject: FpMatchSubject.Password})).toBe('Die Passwörter stimmen nicht überein.');
    expect(fpLocaleDe.messages.fpMatch({subject: FpMatchSubject.Email})).toBe('Die E-Mail-Adressen stimmen nicht überein.');
    expect(fpLocaleDe.messages.fpMatch({subject: FpMatchSubject.Value})).toBe('Die Werte stimmen nicht überein.');
  });
});
