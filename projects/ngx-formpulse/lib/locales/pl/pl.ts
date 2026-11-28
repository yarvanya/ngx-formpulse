import {FpLocale, type FpLocalePack} from 'ngx-formpulse';

/**
 * FormPulse locale pack: Polish messages for every validator.
 *
 * @example
 * ```ts
 * import {FpLocale, provideFormPulse} from 'ngx-formpulse';
 * import {fpLocalePl} from 'ngx-formpulse/locales/pl';
 *
 * provideFormPulse({locale: FpLocale.Pl, locales: [fpLocalePl]});
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#localization
 */
export const fpLocalePl = {
  locale: FpLocale.Pl,
  messages: {
    fpIban: ({reason, length}) => (reason === 'length'
      ? `Liczba znaków tego numeru IBAN musi wynosić ${String(length)}.`
      : {
          characters: 'IBAN zawiera tylko litery i cyfry.',
          checksum: 'Ten numer IBAN jest nieprawidłowy. Sprawdź, czy każdy znak został wpisany poprawnie.',
          country: 'Sprawdź kod kraju na początku numeru IBAN.',
          countryNotAllowed: 'Numery IBAN z tego kraju nie są akceptowane.',
          structure: 'Niektóre znaki tego numeru IBAN są w niewłaściwym miejscu.'
        }[reason]),
    fpPostCode: ({examples: [example]}) => (example === undefined
      ? 'Wpisz poprawny kod pocztowy.'
      : `Wpisz poprawny kod pocztowy, np. ${example}.`),
    fpEmail: 'Wpisz poprawny adres e-mail, np. name@example.com.',
    fpRequired: 'To pole jest wymagane.'
  }
} as const satisfies FpLocalePack;
