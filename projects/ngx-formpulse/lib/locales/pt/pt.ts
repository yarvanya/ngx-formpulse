import {FpLocale, type FpLocalePack, fpCardBrandName} from 'ngx-formpulse';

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
          notation: 'Introduza o IBAN sem espaços, em maiúsculas.',
          structure: 'Alguns caracteres deste IBAN não estão no lugar certo.'
        }[reason]),
    fpMobilePhone: ({reason, example}) => {
      const exampleText = example === null ? '' : `, por exemplo ${example}`;
      const formatText = `Introduza o número no formato permitido${exampleText}.`;
      return {
        callingCode: formatText,
        characters: 'Um número de telefone contém apenas algarismos, espaços, hífenes, pontos, parênteses e um + inicial.',
        country: 'Não são aceites telemóveis deste país.',
        internationalPrefix: formatText,
        length: `Este número tem uma quantidade de algarismos errada${exampleText}.`,
        nationalPrefix: formatText,
        notMobile: 'Este não é um número de telemóvel.',
        parentheses: `Introduza o número sem parênteses${exampleText}.`,
        separator: `Este número contém um separador não permitido${exampleText}.`
      }[reason];
    },
    fpPassword: ({reasons, requirements}) => {
      const pluralRules = new Intl.PluralRules('pt');
      const count = (amount: number | null, one_form: string, other_form: string): string => `${String(Number(amount))} ${pluralRules.select(Number(amount)) === 'one' ? one_form : other_form}`;
      const needTexts = {
        minLength: count(requirements.minLength, 'carácter', 'caracteres'),
        lowercase: count(requirements.minLowercase, 'letra minúscula', 'letras minúsculas'),
        uppercase: count(requirements.minUppercase, 'letra maiúscula', 'letras maiúsculas'),
        digit: count(requirements.minDigits, 'dígito', 'dígitos'),
        symbol: count(requirements.minSymbols, 'símbolo', 'símbolos')
      };
      const sentenceTexts = {
        format: 'Introduza uma palavra-passe.',
        maxLength: `Utilize no máximo ${count(requirements.maxLength, 'carácter', 'caracteres')}.`,
        whitespace: 'Remova os espaços.',
        unicode: 'Utilize apenas letras latinas, dígitos e símbolos.',
        repeated: `Não repita um carácter mais de ${count(requirements.maxRepeatedCharacters, 'vez seguida', 'vezes seguidas')}.`,
        common: 'Esta palavra-passe é demasiado comum, escolha outra.'
      };
      const needs = (['minLength', 'lowercase', 'uppercase', 'digit', 'symbol'] as const).filter((reason) => reasons.includes(reason)).map((reason) => needTexts[reason]);
      const needsSentences = needs.length === 0 ? [] : [`Utilize pelo menos ${new Intl.ListFormat('pt', {type: 'conjunction'}).format(needs)}.`];
      return [...needsSentences, ...(['format', 'maxLength', 'whitespace', 'unicode', 'repeated', 'common'] as const).filter((reason) => reasons.includes(reason)).map((reason) => sentenceTexts[reason])].join(' ');
    },
    fpPostCode: ({examples: [example]}) => (example === undefined
      ? 'Introduza um código postal válido.'
      : `Introduza um código postal válido, por exemplo ${example}.`),
    fpEmail: 'Introduza um endereço de e-mail válido, por exemplo name@example.com.',
    fpRequired: 'Este campo é obrigatório.',
    fpUrl: ({reason, protocols}) => (reason === 'protocol'
      ? `Comece o endereço por ${new Intl.ListFormat('pt', {type: 'disjunction'}).format(protocols.map((protocol) => `${protocol}://`))}.`
      : {
          credentials: 'Remova o nome de utilizador e a palavra-passe do endereço.',
          format: 'Introduza um endereço web, por exemplo https://example.com.',
          host: 'Verifique o nome do site, por exemplo example.com.',
          port: 'Introduza uma porta de 1 a 65535.'
        }[reason]),
    fpMatch: ({subject}) => ({
      password: 'As palavras-passe não coincidem.',
      email: 'Os endereços de e-mail não coincidem.',
      value: 'Os valores não coincidem.'
    }[subject]),
    fpCardNumber: ({reason, brand, lengths, acceptedBrands}) => {
      const firstLength = Math.min(...lengths);
      const lastLength = Math.max(...lengths);
      const lengthsText = lastLength > firstLength + 1 && lastLength - firstLength === lengths.length - 1
        ? `de ${String(firstLength)} a ${String(lastLength)}`
        : new Intl.ListFormat('pt', {type: 'disjunction'}).format(lengths.map((length) => String(length)));
      const brandsText = new Intl.ListFormat('pt', {type: 'conjunction'}).format(acceptedBrands.map((accepted_brand) => fpCardBrandName(accepted_brand)));
      return {
        format: 'Introduza o número do cartão apenas com dígitos.',
        brand: `Apenas são aceites cartões ${brandsText}.`,
        length: brand === null ? `Os números de cartão têm ${lengthsText} dígitos.` : `Os números de cartão ${fpCardBrandName(brand)} têm ${lengthsText} dígitos.`,
        checksum: 'Verifique se o número do cartão tem algum erro.'
      }[reason];
    }
  }
} as const satisfies FpLocalePack;
