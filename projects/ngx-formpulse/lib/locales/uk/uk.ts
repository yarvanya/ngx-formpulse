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
          structure: 'Деякі символи цього IBAN стоять не на своєму місці.'
        }[reason]),
    fpPostCode: ({examples: [example]}) => (example === undefined
      ? 'Введіть коректний поштовий індекс.'
      : `Введіть коректний поштовий індекс, наприклад ${example}.`),
    fpEmail: 'Введіть коректну адресу електронної пошти, наприклад name@example.com.',
    fpRequired: 'Це поле обов’язкове.'
  }
} as const satisfies FpLocalePack;
