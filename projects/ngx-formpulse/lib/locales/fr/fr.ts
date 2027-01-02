import {FpLocale, type FpLocalePack, fpCardBrandName} from 'ngx-formpulse';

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
    fpPassword: ({reasons, requirements}) => {
      const pluralRules = new Intl.PluralRules('fr');
      const count = (amount: number | null, one_form: string, other_form: string): string => `${String(Number(amount))} ${pluralRules.select(Number(amount)) === 'one' ? one_form : other_form}`;
      const needTexts = {
        minLength: count(requirements.minLength, 'caractère', 'caractères'),
        lowercase: count(requirements.minLowercase, 'lettre minuscule', 'lettres minuscules'),
        uppercase: count(requirements.minUppercase, 'lettre majuscule', 'lettres majuscules'),
        digit: count(requirements.minDigits, 'chiffre', 'chiffres'),
        symbol: count(requirements.minSymbols, 'symbole', 'symboles')
      };
      const sentenceTexts = {
        format: 'Saisissez un mot de passe.',
        maxLength: `Utilisez au plus ${count(requirements.maxLength, 'caractère', 'caractères')}.`,
        whitespace: 'Supprimez les espaces.',
        unicode: 'Utilisez uniquement des lettres latines, des chiffres et des symboles.',
        repeated: `Ne répétez pas un caractère plus de ${count(requirements.maxRepeatedCharacters, 'fois', 'fois')} de suite.`,
        common: 'Ce mot de passe est trop courant, choisissez-en un autre.'
      };
      const needs = (['minLength', 'lowercase', 'uppercase', 'digit', 'symbol'] as const).filter((reason) => reasons.includes(reason)).map((reason) => needTexts[reason]);
      const needsSentences = needs.length === 0 ? [] : [`Utilisez au moins ${new Intl.ListFormat('fr', {type: 'conjunction'}).format(needs)}.`];
      return [...needsSentences, ...(['format', 'maxLength', 'whitespace', 'unicode', 'repeated', 'common'] as const).filter((reason) => reasons.includes(reason)).map((reason) => sentenceTexts[reason])].join(' ');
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
          port: 'Saisissez un port de 1 à 65535.'
        }[reason]),
    fpMatch: ({subject}) => ({
      password: 'Les mots de passe ne correspondent pas.',
      email: 'Les adresses e-mail ne correspondent pas.',
      value: 'Les valeurs ne correspondent pas.'
    }[subject]),
    fpCardNumber: ({reason, brand, lengths, acceptedBrands}) => {
      const firstLength = Math.min(...lengths);
      const lastLength = Math.max(...lengths);
      const lengthsText = lastLength > firstLength + 1 && lastLength - firstLength === lengths.length - 1
        ? `de ${String(firstLength)} à ${String(lastLength)}`
        : new Intl.ListFormat('fr', {type: 'disjunction'}).format(lengths.map((length) => String(length)));
      const brandsText = new Intl.ListFormat('fr', {type: 'conjunction'}).format(acceptedBrands.map((accepted_brand) => fpCardBrandName(accepted_brand)));
      return {
        format: 'Saisissez le numéro de carte uniquement avec des chiffres.',
        brand: `Seules les cartes ${brandsText} sont acceptées.`,
        length: brand === null ? `Les numéros de carte comportent ${lengthsText} chiffres.` : `Les numéros de carte ${fpCardBrandName(brand)} comportent ${lengthsText} chiffres.`,
        checksum: 'Vérifiez que le numéro de carte ne contient pas de faute de frappe.'
      }[reason];
    }
  }
} as const satisfies FpLocalePack;
