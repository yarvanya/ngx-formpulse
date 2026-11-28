import {FpLocale, type FpLocalePack} from 'ngx-formpulse';

/**
 * FormPulse locale pack: Portuguese messages for every validator.
 *
 * @example
 * ```ts
 * import {FpLocale, provideFormPulse} from 'ngx-formpulse';
 * import {fpLocalePt} from 'ngx-formpulse/locales/pt';
 *
 * provideFormPulse({locale: FpLocale.Pt, locales: [fpLocalePt]});
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#localization
 */
export const fpLocalePt = {
  locale: FpLocale.Pt,
  messages: {
    fpIban: ({reason, length}) => (reason === 'length'
      ? `Este IBAN deve ter ${String(length)} caracteres.`
      : {
          characters: 'Um IBAN contém apenas letras e algarismos.',
          checksum: 'Este IBAN não é válido. Verifique se cada carácter foi introduzido corretamente.',
          country: 'Verifique o código do país no início do IBAN.',
          countryNotAllowed: 'Não são aceites IBAN deste país.',
          structure: 'Alguns caracteres deste IBAN não estão no lugar certo.'
        }[reason]),
    fpPostCode: ({examples: [example]}) => (example === undefined
      ? 'Insira um código postal válido.'
      : `Insira um código postal válido, por exemplo ${example}.`),
    fpEmail: 'Insira um endereço de e-mail válido, por exemplo name@example.com.',
    fpRequired: 'Este campo é obrigatório.'
  }
} as const satisfies FpLocalePack;
