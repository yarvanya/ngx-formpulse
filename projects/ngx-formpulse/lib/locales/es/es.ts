import {FpLocale, type FpLocalePack} from 'ngx-formpulse';

/**
 * FormPulse locale pack: Spanish messages for every validator.
 *
 * @example
 * ```ts
 * import {FpLocale, provideFormPulse} from 'ngx-formpulse';
 * import {fpLocaleEs} from 'ngx-formpulse/locales/es';
 *
 * provideFormPulse({locale: FpLocale.Es, locales: [fpLocaleEs]});
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#localization
 */
export const fpLocaleEs = {
  locale: FpLocale.Es,
  messages: {
    fpIban: ({reason, length}) => (reason === 'length'
      ? `Este IBAN debe tener ${String(length)} caracteres.`
      : {
          characters: 'Un IBAN solo contiene letras y números.',
          checksum: 'Este IBAN no es válido. Comprueba que cada carácter esté bien escrito.',
          country: 'Comprueba el código de país al inicio del IBAN.',
          countryNotAllowed: 'No se aceptan IBAN de este país.',
          structure: 'Algunos caracteres de este IBAN no están en su sitio.'
        }[reason]),
    fpPostCode: ({examples: [example]}) => (example === undefined
      ? 'Introduce un código postal válido.'
      : `Introduce un código postal válido, por ejemplo ${example}.`),
    fpEmail: 'Introduce un correo electrónico válido, por ejemplo name@example.com.',
    fpRequired: 'Este campo es obligatorio.'
  }
} as const satisfies FpLocalePack;
