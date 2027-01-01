import {FpLocale, type FpLocalePack} from 'ngx-formpulse';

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
        }[reason])
  }
} as const satisfies FpLocalePack;
