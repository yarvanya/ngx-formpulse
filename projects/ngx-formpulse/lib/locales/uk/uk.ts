import {FpLocale, type FpLocalePack} from 'ngx-formpulse';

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
          port: 'Порт має бути числом від 1 до 65535.'
        }[reason])
  }
} as const satisfies FpLocalePack;
