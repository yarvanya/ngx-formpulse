import {FpLocale, type FpLocalePack, fpCardBrandName} from 'ngx-formpulse';

/**
 * FormPulse locale pack: German messages for every validator.
 *
 * @example
 * ```ts
 * import {FpLocale, provideFormPulse} from 'ngx-formpulse';
 * import {fpLocaleDe} from 'ngx-formpulse/locales/de';
 *
 * provideFormPulse({locale: FpLocale.De, locales: [fpLocaleDe]});
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#localization
 */
export const fpLocaleDe = {
  locale: FpLocale.De,
  messages: {
    fpIban: ({reason, length}) => (reason === 'length'
      ? `Diese IBAN muss ${String(length)} Zeichen lang sein.`
      : {
          characters: 'Eine IBAN enthält nur Buchstaben und Ziffern.',
          checksum: 'Diese IBAN ist ungültig. Prüfen Sie, ob jedes Zeichen richtig eingegeben ist.',
          country: 'Prüfen Sie den Ländercode am Anfang der IBAN.',
          countryNotAllowed: 'IBANs aus diesem Land werden nicht akzeptiert.',
          notation: 'Geben Sie die IBAN ohne Leerzeichen und in Großbuchstaben ein.',
          structure: 'Einige Zeichen dieser IBAN stehen an der falschen Stelle.'
        }[reason]),
    fpMobilePhone: ({reason, example}) => {
      const exampleText = example === null ? '' : `, z. B. ${example}`;
      const formatText = `Geben Sie die Nummer im erlaubten Format ein${exampleText}.`;
      return {
        callingCode: formatText,
        characters: 'Eine Telefonnummer enthält nur Ziffern, Leerzeichen, Bindestriche, Punkte, Klammern und ein führendes +.',
        country: 'Mobilnummern aus diesem Land werden nicht akzeptiert.',
        internationalPrefix: formatText,
        length: `Diese Nummer hat eine falsche Anzahl von Ziffern${exampleText}.`,
        nationalPrefix: formatText,
        notMobile: 'Das ist keine Mobilnummer.',
        parentheses: `Geben Sie die Nummer ohne Klammern ein${exampleText}.`,
        separator: `Diese Nummer enthält ein nicht erlaubtes Trennzeichen${exampleText}.`
      }[reason];
    },
    fpPassword: ({reasons, requirements}) => {
      const pluralRules = new Intl.PluralRules('de');
      const count = (amount: number | null, one_form: string, other_form: string): string => `${String(Number(amount))} ${pluralRules.select(Number(amount)) === 'one' ? one_form : other_form}`;
      const needTexts = {
        minLength: count(requirements.minLength, 'Zeichen', 'Zeichen'),
        lowercase: count(requirements.minLowercase, 'Kleinbuchstaben', 'Kleinbuchstaben'),
        uppercase: count(requirements.minUppercase, 'Großbuchstaben', 'Großbuchstaben'),
        digit: count(requirements.minDigits, 'Ziffer', 'Ziffern'),
        symbol: count(requirements.minSymbols, 'Sonderzeichen', 'Sonderzeichen')
      };
      const sentenceTexts = {
        format: 'Geben Sie ein Passwort ein.',
        maxLength: `Verwenden Sie höchstens ${count(requirements.maxLength, 'Zeichen', 'Zeichen')}.`,
        whitespace: 'Entfernen Sie die Leerzeichen.',
        unicode: 'Verwenden Sie nur lateinische Buchstaben, Ziffern und Sonderzeichen.',
        repeated: `Wiederholen Sie ein Zeichen nicht mehr als ${count(requirements.maxRepeatedCharacters, 'Mal', 'Mal')} hintereinander.`,
        common: 'Dieses Passwort wird zu häufig verwendet, wählen Sie ein anderes.'
      };
      const needs = (['minLength', 'lowercase', 'uppercase', 'digit', 'symbol'] as const).filter((reason) => reasons.includes(reason)).map((reason) => needTexts[reason]);
      const needsSentences = needs.length === 0 ? [] : [`Verwenden Sie mindestens ${new Intl.ListFormat('de', {type: 'conjunction'}).format(needs)}.`];
      return [...needsSentences, ...(['format', 'maxLength', 'whitespace', 'unicode', 'repeated', 'common'] as const).filter((reason) => reasons.includes(reason)).map((reason) => sentenceTexts[reason])].join(' ');
    },
    fpPostCode: ({examples: [example]}) => (example === undefined
      ? 'Geben Sie eine gültige Postleitzahl ein.'
      : `Geben Sie eine gültige Postleitzahl ein, z. B. ${example}.`),
    fpEmail: 'Geben Sie eine gültige E-Mail-Adresse ein, z. B. name@example.com.',
    fpRequired: 'Dieses Feld ist erforderlich.',
    fpUrl: ({reason, protocols}) => (reason === 'protocol'
      ? `Beginnen Sie die Adresse mit ${new Intl.ListFormat('de', {type: 'disjunction'}).format(protocols.map((protocol) => `${protocol}://`))}.`
      : {
          credentials: 'Entfernen Sie Benutzername und Passwort aus der Adresse.',
          format: 'Geben Sie eine Webadresse ein, z. B. https://example.com.',
          host: 'Prüfen Sie den Namen der Website, z. B. example.com.',
          port: 'Geben Sie einen Port von 1 bis 65535 ein.'
        }[reason]),
    fpMatch: ({subject}) => ({
      password: 'Die Passwörter stimmen nicht überein.',
      email: 'Die E-Mail-Adressen stimmen nicht überein.',
      value: 'Die Werte stimmen nicht überein.'
    }[subject]),
    fpCardNumber: ({reason, brand, lengths, acceptedBrands}) => {
      const firstLength = Math.min(...lengths);
      const lastLength = Math.max(...lengths);
      const lengthsText = lastLength > firstLength + 1 && lastLength - firstLength === lengths.length - 1
        ? `${String(firstLength)} bis ${String(lastLength)}`
        : new Intl.ListFormat('de', {type: 'disjunction'}).format(lengths.map((length) => String(length)));
      const brandsText = new Intl.ListFormat('de', {type: 'conjunction'}).format(acceptedBrands.map((accepted_brand) => fpCardBrandName(accepted_brand)));
      return {
        format: 'Geben Sie die Kartennummer nur mit Ziffern ein.',
        brand: `Akzeptiert werden nur Karten von ${brandsText}.`,
        length: brand === null ? `Kartennummern haben ${lengthsText} Ziffern.` : `Kartennummern von ${fpCardBrandName(brand)} haben ${lengthsText} Ziffern.`,
        checksum: 'Prüfen Sie die Kartennummer auf Tippfehler.'
      }[reason];
    }
  }
} as const satisfies FpLocalePack;
