import {FpLocale, type FpLocalePack} from 'ngx-formpulse';

/**
 * FormPulse locale pack: French messages for every validator.
 *
 * @example
 * ```ts
 * import {FpLocale, provideFormPulse} from 'ngx-formpulse';
 * import {fpLocaleFr} from 'ngx-formpulse/locales/fr';
 *
 * provideFormPulse({locale: FpLocale.Fr, locales: [fpLocaleFr]});
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#localization
 */
export const fpLocaleFr = {
  locale: FpLocale.Fr,
  messages: {
    fpIban: ({reason, length}) => (reason === 'length'
      ? `Cet IBAN doit comporter ${String(length)} caractères.`
      : {
          characters: 'Un IBAN ne contient que des lettres et des chiffres.',
          checksum: 'Cet IBAN n’est pas valide. Vérifiez que chaque caractère est correctement saisi.',
          country: 'Vérifiez le code pays au début de l’IBAN.',
          countryNotAllowed: 'Les IBAN de ce pays ne sont pas acceptés.',
          notation: 'Saisissez l’IBAN sans espaces, en majuscules.',
          structure: 'Certains caractères de cet IBAN ne sont pas à leur place.'
        }[reason]),
    fpMobilePhone: ({reason, example}) => {
      const exampleText = example === null ? '' : `, par exemple ${example}`;
      const formatText = `Saisissez le numéro dans le format autorisé${exampleText}.`;
      return {
        callingCode: formatText,
        characters: 'Un numéro de téléphone ne contient que des chiffres, des espaces, des tirets, des points, des parenthèses et un + initial.',
        country: 'Les numéros mobiles de ce pays ne sont pas acceptés.',
        internationalPrefix: formatText,
        length: `Ce numéro a un nombre de chiffres incorrect${exampleText}.`,
        nationalPrefix: formatText,
        notMobile: 'Ce n’est pas un numéro de mobile.',
        parentheses: `Saisissez le numéro sans parenthèses${exampleText}.`,
        separator: `Ce numéro contient un séparateur non autorisé${exampleText}.`
      }[reason];
    },
    fpPostCode: ({examples: [example]}) => (example === undefined
      ? 'Saisissez un code postal valide.'
      : `Saisissez un code postal valide, par exemple ${example}.`),
    fpEmail: 'Saisissez une adresse e-mail valide, par exemple name@example.com.',
    fpRequired: 'Ce champ est obligatoire.',
    fpUrl: ({reason, protocols}) => (reason === 'protocol'
      ? `Commencez l’adresse par ${new Intl.ListFormat('fr', {type: 'disjunction'}).format(protocols.map((protocol) => `${protocol}://`))}.`
      : {
          credentials: 'Retirez le nom d’utilisateur et le mot de passe de l’adresse.',
          format: 'Saisissez une adresse web, par exemple https://example.com.',
          host: 'Vérifiez le nom du site, par exemple example.com.',
          port: 'Le port est un nombre de 1 à 65535.'
        }[reason])
  }
} as const satisfies FpLocalePack;
