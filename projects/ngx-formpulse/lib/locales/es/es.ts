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
          notation: 'Introduce el IBAN sin espacios y en mayúsculas.',
          structure: 'Algunos caracteres de este IBAN no están en su sitio.'
        }[reason]),
    fpMobilePhone: ({reason, example}) => {
      const exampleText = example === null ? '' : `, por ejemplo ${example}`;
      const formatText = `Introduce el número en el formato permitido${exampleText}.`;
      return {
        callingCode: formatText,
        characters: 'Un número de teléfono solo contiene dígitos, espacios, guiones, puntos, paréntesis y un + inicial.',
        country: 'No se aceptan móviles de este país.',
        internationalPrefix: formatText,
        length: `Este número tiene una cantidad de dígitos incorrecta${exampleText}.`,
        nationalPrefix: formatText,
        notMobile: 'Este no es un número de móvil.',
        parentheses: `Introduce el número sin paréntesis${exampleText}.`,
        separator: `Este número contiene un separador no permitido${exampleText}.`
      }[reason];
    },
    fpPostCode: ({examples: [example]}) => (example === undefined
      ? 'Introduce un código postal válido.'
      : `Introduce un código postal válido, por ejemplo ${example}.`),
    fpEmail: 'Introduce un correo electrónico válido, por ejemplo name@example.com.',
    fpRequired: 'Este campo es obligatorio.',
    fpUrl: ({reason, protocols}) => (reason === 'protocol'
      ? `Empieza la dirección con ${new Intl.ListFormat('es', {type: 'disjunction'}).format(protocols.map((protocol) => `${protocol}://`))}.`
      : {
          credentials: 'Quita el nombre de usuario y la contraseña de la dirección.',
          format: 'Introduce una dirección web, por ejemplo https://example.com.',
          host: 'Revisa el nombre del sitio, por ejemplo example.com.',
          port: 'El puerto es un número del 1 al 65535.'
        }[reason])
  }
} as const satisfies FpLocalePack;
