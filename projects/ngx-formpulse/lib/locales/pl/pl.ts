import {FpLocale, type FpLocalePack, fpCardBrandName} from 'ngx-formpulse';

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
    fpPassword: ({reasons, requirements}) => {
      const pluralRules = new Intl.PluralRules('pl');
      const count = (amount: number | null, one_form: string, few_form: string, many_form: string): string => {
        const rule = pluralRules.select(Number(amount));
        return `${String(Number(amount))} ${new Map([['one', one_form], ['few', few_form]]).get(rule) ?? many_form}`;
      };
      const needTexts = {
        minLength: count(requirements.minLength, 'znak', 'znaki', 'znaków'),
        lowercase: count(requirements.minLowercase, 'małą literę', 'małe litery', 'małych liter'),
        uppercase: count(requirements.minUppercase, 'wielką literę', 'wielkie litery', 'wielkich liter'),
        digit: count(requirements.minDigits, 'cyfrę', 'cyfry', 'cyfr'),
        symbol: count(requirements.minSymbols, 'znak specjalny', 'znaki specjalne', 'znaków specjalnych')
      };
      const sentenceTexts = {
        format: 'Wpisz hasło.',
        maxLength: `Hasło może zawierać najwyżej ${count(requirements.maxLength, 'znak', 'znaki', 'znaków')}.`,
        whitespace: 'Usuń spacje.',
        unicode: 'Używaj tylko liter łacińskich, cyfr i znaków specjalnych.',
        repeated: `Nie powtarzaj znaku więcej niż ${count(requirements.maxRepeatedCharacters, 'raz', 'razy', 'razy')} z rzędu.`,
        common: 'To hasło jest zbyt popularne, wybierz inne.'
      };
      const needs = (['minLength', 'lowercase', 'uppercase', 'digit', 'symbol'] as const).filter((reason) => reasons.includes(reason)).map((reason) => needTexts[reason]);
      const needsSentences = needs.length === 0 ? [] : [`Hasło musi zawierać co najmniej ${new Intl.ListFormat('pl', {type: 'conjunction'}).format(needs)}.`];
      return [...needsSentences, ...(['format', 'maxLength', 'whitespace', 'unicode', 'repeated', 'common'] as const).filter((reason) => reasons.includes(reason)).map((reason) => sentenceTexts[reason])].join(' ');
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
          port: 'Wpisz port od 1 do 65535.'
        }[reason]),
    fpMatch: ({subject}) => ({
      password: 'Hasła nie są zgodne.',
      email: 'Adresy e-mail nie są zgodne.',
      value: 'Wartości nie są zgodne.'
    }[subject]),
    fpCardNumber: ({reason, brand, lengths, acceptedBrands}) => {
      const firstLength = Math.min(...lengths);
      const lastLength = Math.max(...lengths);
      const lengthsText = lastLength > firstLength + 1 && lastLength - firstLength === lengths.length - 1
        ? `od ${String(firstLength)} do ${String(lastLength)}`
        : new Intl.ListFormat('pl', {type: 'disjunction'}).format(lengths.map((length) => String(length)));
      const brandsText = new Intl.ListFormat('pl', {type: 'conjunction'}).format(acceptedBrands.map((accepted_brand) => fpCardBrandName(accepted_brand)));
      return {
        format: 'Wpisz numer karty, używając tylko cyfr.',
        brand: `Akceptowane są tylko karty ${brandsText}.`,
        length: brand === null ? `Numer karty ma ${lengthsText} cyfr.` : `Numer karty ${fpCardBrandName(brand)} ma ${lengthsText} cyfr.`,
        checksum: 'Sprawdź, czy w numerze karty nie ma literówki.'
      }[reason];
    }
  }
} as const satisfies FpLocalePack;
