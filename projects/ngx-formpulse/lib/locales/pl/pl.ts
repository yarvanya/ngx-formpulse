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
          notation: 'Wpisz IBAN bez spacji, wielkimi literami.',
          structure: 'Niektóre znaki tego numeru IBAN są w niewłaściwym miejscu.'
        }[reason]),
    fpMobilePhone: ({reason, example}) => {
      const exampleText = example === null ? '' : `, np. ${example}`;
      const formatText = `Wpisz numer w dozwolonym formacie${exampleText}.`;
      return {
        callingCode: formatText,
        characters: 'Numer telefonu zawiera tylko cyfry, spacje, myślniki, kropki, nawiasy i + na początku.',
        country: 'Numery komórkowe z tego kraju nie są akceptowane.',
        internationalPrefix: formatText,
        length: `Ten numer ma nieprawidłową liczbę cyfr${exampleText}.`,
        nationalPrefix: formatText,
        notMobile: 'To nie jest numer komórkowy.',
        parentheses: `Wpisz numer bez nawiasów${exampleText}.`,
        separator: `Ten numer zawiera niedozwolony separator${exampleText}.`
      }[reason];
    },
    fpPostCode: ({examples: [example]}) => (example === undefined
      ? 'Wpisz poprawny kod pocztowy.'
      : `Wpisz poprawny kod pocztowy, np. ${example}.`),
    fpEmail: 'Wpisz poprawny adres e-mail, np. name@example.com.',
    fpRequired: 'To pole jest wymagane.',
    fpUrl: ({reason, protocols}) => (reason === 'protocol'
      ? `Zacznij adres od ${new Intl.ListFormat('pl', {type: 'disjunction'}).format(protocols.map((protocol) => `${protocol}://`))}.`
      : {
          credentials: 'Usuń z adresu nazwę użytkownika i hasło.',
          format: 'Wpisz adres internetowy, np. https://example.com.',
          host: 'Sprawdź nazwę witryny, np. example.com.',
          port: 'Port to liczba od 1 do 65535.'
        }[reason])
  }
} as const satisfies FpLocalePack;
