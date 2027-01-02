import {FpLocale} from '../../../lib/core/fp-locale';
import type {FpLocalePack} from '../../../lib/core/fp-locale-pack';
import {FpCardBrand} from '../../../lib/enums/fp-card-brand';
import {FpCountry} from '../../../lib/enums/fp-country';
import {FpMatchSubject} from '../../../lib/enums/fp-match-subject';
import {FpUrlProtocol} from '../../../lib/enums/fp-url-protocol';
import {fpLocaleFr} from '../../../lib/locales/fr/fr';
import {cardBrandLengths} from '../../support/card-brand-lengths';

describe('fpLocaleFr', () => {
  it('declares the fr locale', () => {
    expect(fpLocaleFr.locale).toBe(FpLocale.Fr);
    expectTypeOf(fpLocaleFr.locale).toEqualTypeOf<typeof FpLocale.Fr>();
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
    expect(fpLocaleFr.messages.fpIban({reason: 'notation', country: null, length: null})).toBe('Saisissez l’IBAN sans espaces, en majuscules.');
    expect(fpLocaleFr.messages.fpIban({reason: 'structure', country: null, length: null})).toBe('Certains caractères de cet IBAN ne sont pas à leur place.');
  });

  it('translates fpMobilePhone with an example', () => {
    expect(fpLocaleFr.messages.fpMobilePhone({reason: 'length', country: null, example: '+380501234567'})).toBe('Ce numéro a un nombre de chiffres incorrect, par exemple +380501234567.');
    expect(fpLocaleFr.messages.fpMobilePhone({reason: 'separator', country: null, example: '+380501234567'})).toBe('Ce numéro contient un séparateur non autorisé, par exemple +380501234567.');
    expect(fpLocaleFr.messages.fpMobilePhone({reason: 'parentheses', country: null, example: '+380501234567'})).toBe('Saisissez le numéro sans parenthèses, par exemple +380501234567.');
    expect(fpLocaleFr.messages.fpMobilePhone({reason: 'callingCode', country: null, example: '+380501234567'})).toBe('Saisissez le numéro dans le format autorisé, par exemple +380501234567.');
    expect(fpLocaleFr.messages.fpMobilePhone({reason: 'internationalPrefix', country: null, example: '+380501234567'})).toBe('Saisissez le numéro dans le format autorisé, par exemple +380501234567.');
    expect(fpLocaleFr.messages.fpMobilePhone({reason: 'nationalPrefix', country: null, example: '+380501234567'})).toBe('Saisissez le numéro dans le format autorisé, par exemple +380501234567.');
  });

  it('translates fpMobilePhone without an example', () => {
    expect(fpLocaleFr.messages.fpMobilePhone({reason: 'characters', country: null, example: null})).toBe('Un numéro de téléphone ne contient que des chiffres, des espaces, des tirets, des points, des parenthèses et un + initial.');
    expect(fpLocaleFr.messages.fpMobilePhone({reason: 'country', country: null, example: null})).toBe('Les numéros mobiles de ce pays ne sont pas acceptés.');
    expect(fpLocaleFr.messages.fpMobilePhone({reason: 'notMobile', country: null, example: null})).toBe('Ce n’est pas un numéro de mobile.');
    expect(fpLocaleFr.messages.fpMobilePhone({reason: 'callingCode', country: null, example: null})).toBe('Saisissez le numéro dans le format autorisé.');
  });

  it('translates fpUrl for a missing protocol', () => {
    expect(fpLocaleFr.messages.fpUrl({reason: 'protocol', protocols: [FpUrlProtocol.Https, FpUrlProtocol.Http]})).toBe('Commencez l’adresse par https:// ou http://.');
  });

  it('translates fpUrl for every other reason', () => {
    const protocols = [FpUrlProtocol.Https];
    expect(fpLocaleFr.messages.fpUrl({reason: 'credentials', protocols})).toBe('Retirez le nom d’utilisateur et le mot de passe de l’adresse.');
    expect(fpLocaleFr.messages.fpUrl({reason: 'host', protocols})).toBe('Vérifiez le nom du site, par exemple example.com.');
    expect(fpLocaleFr.messages.fpUrl({reason: 'port', protocols})).toBe('Saisissez un port de 1 à 65535.');
    expect(fpLocaleFr.messages.fpUrl({reason: 'format', protocols})).toBe('Saisissez une adresse web, par exemple https://example.com.');
  });

  it('translates fpPassword needs with plural forms', () => {
    const requirements = {minLength: 12, maxLength: 64, minLowercase: 1, minUppercase: 2, minDigits: 5, minSymbols: 1, maxRepeatedCharacters: null};
    expect(fpLocaleFr.messages.fpPassword({reasons: ['minLength', 'lowercase', 'uppercase', 'digit', 'symbol'], requirements})).toBe('Utilisez au moins 12 caractères, 1 lettre minuscule, 2 lettres majuscules, 5 chiffres et 1 symbole.');
  });

  it('translates every other fpPassword reason', () => {
    const requirements = {minLength: 8, maxLength: 64, minLowercase: 0, minUppercase: 0, minDigits: 0, minSymbols: 0, maxRepeatedCharacters: 3};
    expect(fpLocaleFr.messages.fpPassword({reasons: ['maxLength', 'whitespace', 'unicode', 'repeated', 'common'], requirements})).toBe('Utilisez au plus 64 caractères. Supprimez les espaces. Utilisez uniquement des lettres latines, des chiffres et des symboles. Ne répétez pas un caractère plus de 3 fois de suite. Ce mot de passe est trop courant, choisissez-en un autre.');
    expect(fpLocaleFr.messages.fpPassword({reasons: ['format'], requirements})).toBe('Saisissez un mot de passe.');
  });

  it('translates fpMatch for every subject', () => {
    expect(fpLocaleFr.messages.fpMatch({subject: FpMatchSubject.Password})).toBe('Les mots de passe ne correspondent pas.');
    expect(fpLocaleFr.messages.fpMatch({subject: FpMatchSubject.Email})).toBe('Les adresses e-mail ne correspondent pas.');
    expect(fpLocaleFr.messages.fpMatch({subject: FpMatchSubject.Value})).toBe('Les valeurs ne correspondent pas.');
  });

  it('translates fpCardNumber for every reason', () => {
    const acceptedBrands = [FpCardBrand.Visa, FpCardBrand.Mastercard, FpCardBrand.Mir];
    expect(fpLocaleFr.messages.fpCardNumber({reason: 'format', brand: null, lengths: [], acceptedBrands: []})).toBe('Saisissez le numéro de carte uniquement avec des chiffres.');
    expect(fpLocaleFr.messages.fpCardNumber({reason: 'brand', brand: FpCardBrand.AmericanExpress, lengths: cardBrandLengths(FpCardBrand.AmericanExpress), acceptedBrands})).toBe('Seules les cartes Visa, Mastercard et Mir sont acceptées.');
    expect(fpLocaleFr.messages.fpCardNumber({reason: 'length', brand: FpCardBrand.Visa, lengths: cardBrandLengths(FpCardBrand.Visa), acceptedBrands: []})).toBe('Les numéros de carte Visa comportent 16, 18 ou 19 chiffres.');
    expect(fpLocaleFr.messages.fpCardNumber({reason: 'length', brand: null, lengths: cardBrandLengths(null), acceptedBrands: []})).toBe('Les numéros de carte comportent de 12 à 19 chiffres.');
    expect(fpLocaleFr.messages.fpCardNumber({reason: 'checksum', brand: FpCardBrand.Visa, lengths: cardBrandLengths(FpCardBrand.Visa), acceptedBrands: []})).toBe('Vérifiez que le numéro de carte ne contient pas de faute de frappe.');
  });
});
