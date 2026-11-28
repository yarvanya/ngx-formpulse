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
          structure: 'Einige Zeichen dieser IBAN stehen an der falschen Stelle.'
        }[reason]),
    fpPostCode: ({examples: [example]}) => (example === undefined
      ? 'Geben Sie eine gültige Postleitzahl ein.'
      : `Geben Sie eine gültige Postleitzahl ein, z. B. ${example}.`),
    fpEmail: 'Geben Sie eine gültige E-Mail-Adresse ein, z. B. name@example.com.',
    fpRequired: 'Dieses Feld ist erforderlich.'
  }
} as const satisfies FpLocalePack;
