import {FpLocale, type FpLocalePack, fpCardBrandName} from 'ngx-formpulse';

/**
 * FormPulse locale pack: Ukrainian messages for every validator.
 *
 * @example
 * ```ts
 * import {FpLocale, provideFormPulse} from 'ngx-formpulse';
 * import {fpLocaleUk} from 'ngx-formpulse/locales/uk';
 *
 * provideFormPulse({locale: FpLocale.Uk, locales: [fpLocaleUk]});
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#localization
 */
export const fpLocaleUk = {
  locale: FpLocale.Uk,
  messages: {
    fpIban: ({reason, length}) => (reason === 'length'
      ? `Кількість символів у цьому IBAN має бути ${String(length)}.`
      : {
          characters: 'IBAN містить лише латинські літери та цифри.',
          checksum: 'Цей IBAN недійсний. Перевірте, чи правильно введено кожен символ.',
          country: 'Перевірте код країни на початку IBAN.',
          countryNotAllowed: 'IBAN цієї країни не приймається.',
          notation: 'Введіть IBAN без пробілів, великими літерами.',
          structure: 'Деякі символи цього IBAN стоять не на своєму місці.'
        }[reason]),
    fpMobilePhone: ({reason, example}) => {
      const exampleText = example === null ? '' : `, наприклад ${example}`;
      const formatText = `Введіть номер у дозволеному форматі${exampleText}.`;
      return {
        callingCode: formatText,
        characters: 'Номер телефону містить лише цифри, пробіли, дефіси, крапки, дужки та + на початку.',
        country: 'Мобільні номери цієї країни не приймаються.',
        internationalPrefix: formatText,
        length: `У номері неправильна кількість цифр${exampleText}.`,
        nationalPrefix: formatText,
        notMobile: 'Це не мобільний номер.',
        parentheses: `Введіть номер без дужок${exampleText}.`,
        separator: `Номер містить недозволений роздільник${exampleText}.`
      }[reason];
    },
    fpPassword: ({reasons, requirements}) => {
      const pluralRules = new Intl.PluralRules('uk');
      const count = (amount: number | null, one_form: string, few_form: string, many_form: string): string => {
        const rule = pluralRules.select(Number(amount));
        return `${String(Number(amount))} ${new Map([['one', one_form], ['few', few_form]]).get(rule) ?? many_form}`;
      };
      const needTexts = {
        minLength: count(requirements.minLength, 'символ', 'символи', 'символів'),
        lowercase: count(requirements.minLowercase, 'малу літеру', 'малі літери', 'малих літер'),
        uppercase: count(requirements.minUppercase, 'велику літеру', 'великі літери', 'великих літер'),
        digit: count(requirements.minDigits, 'цифру', 'цифри', 'цифр'),
        symbol: count(requirements.minSymbols, 'спецсимвол', 'спецсимволи', 'спецсимволів')
      };
      const sentenceTexts = {
        format: 'Введіть пароль.',
        maxLength: `Використайте не більше ніж ${count(requirements.maxLength, 'символ', 'символи', 'символів')}.`,
        whitespace: 'Приберіть пробіли.',
        unicode: 'Використовуйте лише латинські літери, цифри та спецсимволи.',
        repeated: `Не повторюйте символ більше ніж ${count(requirements.maxRepeatedCharacters, 'раз', 'рази', 'разів')} поспіль.`,
        common: 'Цей пароль надто поширений, оберіть інший.'
      };
      const needs = (['minLength', 'lowercase', 'uppercase', 'digit', 'symbol'] as const).filter((reason) => reasons.includes(reason)).map((reason) => needTexts[reason]);
      const needsSentences = needs.length === 0 ? [] : [`Використайте щонайменше ${new Intl.ListFormat('uk', {type: 'conjunction'}).format(needs)}.`];
      return [...needsSentences, ...(['format', 'maxLength', 'whitespace', 'unicode', 'repeated', 'common'] as const).filter((reason) => reasons.includes(reason)).map((reason) => sentenceTexts[reason])].join(' ');
    },
    fpPostCode: ({examples: [example]}) => (example === undefined
      ? 'Введіть правильний поштовий індекс.'
      : `Введіть правильний поштовий індекс, наприклад ${example}.`),
    fpEmail: 'Введіть правильну адресу електронної пошти, наприклад name@example.com.',
    fpRequired: 'Це поле обов’язкове.',
    fpUrl: ({reason, protocols}) => (reason === 'protocol'
      ? `Почніть адресу з ${new Intl.ListFormat('uk', {type: 'disjunction'}).format(protocols.map((protocol) => `${protocol}://`))}.`
      : {
          credentials: 'Приберіть з адреси ім’я користувача та пароль.',
          format: 'Введіть вебадресу, наприклад https://example.com.',
          host: 'Перевірте назву сайту, наприклад example.com.',
          port: 'Введіть порт від 1 до 65535.'
        }[reason]),
    fpMatch: ({subject}) => ({
      password: 'Паролі не збігаються.',
      email: 'Адреси електронної пошти не збігаються.',
      value: 'Значення не збігаються.'
    }[subject]),
    fpCardNumber: ({reason, brand, lengths, acceptedBrands}) => {
      const firstLength = Math.min(...lengths);
      const lastLength = Math.max(...lengths);
      const lengthsText = lastLength > firstLength + 1 && lastLength - firstLength === lengths.length - 1
        ? `від ${String(firstLength)} до ${String(lastLength)}`
        : new Intl.ListFormat('uk', {type: 'disjunction'}).format(lengths.map((length) => String(length)));
      const brandsText = new Intl.ListFormat('uk', {type: 'conjunction'}).format(acceptedBrands.map((accepted_brand) => fpCardBrandName(accepted_brand)));
      return {
        format: 'Введіть номер картки лише цифрами.',
        brand: `Приймаються лише картки ${brandsText}.`,
        length: brand === null ? `Номер картки має ${lengthsText} цифр.` : `Номер картки ${fpCardBrandName(brand)} має ${lengthsText} цифр.`,
        checksum: 'Перевірте номер картки: можливо, у ньому помилка.'
      }[reason];
    }
  }
} as const satisfies FpLocalePack;
