import {FpLocale, type FpLocalePack, fpCardBrandName} from 'ngx-formpulse';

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
    fpPassword: ({reasons, requirements}) => {
      const pluralRules = new Intl.PluralRules('es');
      const count = (amount: number | null, one_form: string, other_form: string): string => `${String(Number(amount))} ${pluralRules.select(Number(amount)) === 'one' ? one_form : other_form}`;
      const needTexts = {
        minLength: count(requirements.minLength, 'carácter', 'caracteres'),
        lowercase: count(requirements.minLowercase, 'letra minúscula', 'letras minúsculas'),
        uppercase: count(requirements.minUppercase, 'letra mayúscula', 'letras mayúsculas'),
        digit: count(requirements.minDigits, 'dígito', 'dígitos'),
        symbol: count(requirements.minSymbols, 'símbolo', 'símbolos')
      };
      const sentenceTexts = {
        format: 'Introduce una contraseña.',
        maxLength: `Usa como máximo ${count(requirements.maxLength, 'carácter', 'caracteres')}.`,
        whitespace: 'Quita los espacios.',
        unicode: 'Usa solo letras latinas, dígitos y símbolos.',
        repeated: `No repitas un carácter más de ${count(requirements.maxRepeatedCharacters, 'vez seguida', 'veces seguidas')}.`,
        common: 'Esta contraseña es demasiado común, elige otra.'
      };
      const needs = (['minLength', 'lowercase', 'uppercase', 'digit', 'symbol'] as const).filter((reason) => reasons.includes(reason)).map((reason) => needTexts[reason]);
      const needsSentences = needs.length === 0 ? [] : [`Usa al menos ${new Intl.ListFormat('es', {type: 'conjunction'}).format(needs)}.`];
      return [...needsSentences, ...(['format', 'maxLength', 'whitespace', 'unicode', 'repeated', 'common'] as const).filter((reason) => reasons.includes(reason)).map((reason) => sentenceTexts[reason])].join(' ');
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
          port: 'Introduce un puerto del 1 al 65535.'
        }[reason]),
    fpMatch: ({subject}) => ({
      password: 'Las contraseñas no coinciden.',
      email: 'Las direcciones de correo electrónico no coinciden.',
      value: 'Los valores no coinciden.'
    }[subject]),
    fpCardNumber: ({reason, brand, lengths, acceptedBrands}) => {
      const firstLength = Math.min(...lengths);
      const lastLength = Math.max(...lengths);
      const lengthsText = lastLength > firstLength + 1 && lastLength - firstLength === lengths.length - 1
        ? `de ${String(firstLength)} a ${String(lastLength)}`
        : new Intl.ListFormat('es', {type: 'disjunction'}).format(lengths.map((length) => String(length)));
      const brandsText = new Intl.ListFormat('es', {type: 'conjunction'}).format(acceptedBrands.map((accepted_brand) => fpCardBrandName(accepted_brand)));
      return {
        format: 'Introduce el número de tarjeta solo con dígitos.',
        brand: `Solo se aceptan tarjetas ${brandsText}.`,
        length: brand === null ? `Los números de tarjeta tienen ${lengthsText} dígitos.` : `Los números de tarjeta ${fpCardBrandName(brand)} tienen ${lengthsText} dígitos.`,
        checksum: 'Revisa el número de tarjeta por si hay algún error.'
      }[reason];
    }
  }
} as const satisfies FpLocalePack;
