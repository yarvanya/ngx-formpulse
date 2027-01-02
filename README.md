# FormPulse

Strictly typed, zero-dependency validators for Angular **Reactive Forms** and **Signal Forms**.

> FormPulse is in active development. Nothing is published to npm before 1.0.0.

## Why FormPulse

- **One line per validator.** Import a function and add it to a control. No modules or providers.
- **Typed parameters and errors.** Enumerable parameters come from exported value sets (`FpCountry.UA`, or the
  typed code `'UA'`); any other string is a compile error. Every error is a typed object with a ready `message`.
- **Localized.** English out of the box; Ukrainian, Spanish, Portuguese, Polish, German and French
  as opt-in, tree-shakable locale packs.
- **Two form worlds, one validator.** The same validators work in Reactive Forms and Signal Forms
  with identical error shapes.
- **Zero runtime dependencies, SSR-safe.**

## Install

```bash
npm install ngx-formpulse
```

Requires Angular 22.

## Validators

### fpCardNumber

Payment card numbers with the brand, the length and the Luhn check digit, and a message that says what to fix.

```ts
import {FormControl} from '@angular/forms';
import {FpCardBrand, fpCardNumber} from 'ngx-formpulse';

const cardNumber = new FormControl('', [fpCardNumber()]);
const visaOrMastercard = new FormControl('', [fpCardNumber({brands: [FpCardBrand.Visa, FpCardBrand.Mastercard]})]);
```

```ts
import {form} from '@angular/forms/signals';
import {FpCardBrand, fpCardBrandName, fpDetectCardBrand} from 'ngx-formpulse';
import {fpCardNumber} from 'ngx-formpulse/signals';

form(model, (path) => {
  fpCardNumber(path.cardNumber, {brands: [FpCardBrand.Visa, FpCardBrand.Mastercard]});
});

fpDetectCardBrand('4111 1111'); // 'visa', e.g. for a brand icon while typing
fpCardBrandName(FpCardBrand.AmericanExpress); // 'American Express'
```

- Error `errors.fpCardNumber`: `{reason, brand, lengths, acceptedBrands, message}`; `reason` is the first failed check (`format`, `brand`, `length`, `checksum`), `brand` the detected brand or `null`, e.g. "Check the card number for typos.".
- Brands (`FpCardBrand`): Visa, Mastercard, American Express, Diners Club, Troy, Discover, JCB, UnionPay, Maestro, Elo, Mir, Hiper, Hipercard, Naranja and Verve, from Braintree credit-card-type (MIT). The brand whose prefix matches the most digits wins; on a tie the narrower range wins, so `506099`–`506198` is Verve, not Maestro (credit-card-type picks Maestro).
- `brands` limits the accepted brands; without it a number of no known brand is valid with 12 to 19 digits. The length must be one the brand uses, so legacy 13-digit Visa numbers are invalid.
- The last digit is the Luhn check digit; UnionPay numbers skip it, as not all of them use it.
- Surrounding whitespace and spaces or hyphens between digits are accepted; `strict: true` accepts digits only. A value that is not a string is invalid. Empty values are valid; the value is never modified.
- Checks the format, not the card: no bank request, no expiry date or security code. Prefer the fields of your payment provider when you can, and never log full card numbers.

### fpEmail

Validates an email address: the HTML5 `type=email` grammar tightened with the RFC rules.

```ts
import {FormControl} from '@angular/forms';
import {fpEmail} from 'ngx-formpulse';

new FormControl('', [fpEmail()]);
new FormControl('', [fpEmail({strict: true})]);
```

Signal Forms:

```ts
import {form} from '@angular/forms/signals';
import {fpEmail} from 'ngx-formpulse/signals';

form(model, (path) => {
  fpEmail(path.email);
});
```

- Error `errors.fpEmail`: `{message}`.
- Before `@`: 1–64 characters of RFC 5322 `atext`; dots only between characters.
- Domain: labels of letters, digits and inner hyphens (1–63 each); a top-level domain of 2+ letters or punycode (`xn--…`) is required, so `user@company` is invalid.
- The address has at most 254 characters. ASCII only; quoted parts, IP addresses and display names are invalid.
- Empty values are valid; a value of spaces only is invalid. Surrounding whitespace (spaces, tabs, line breaks) is ignored unless `strict: true`.
- Checks the format, not that the mailbox exists.

### fpIban

Validates an IBAN of the 89 countries of the official IBAN Registry (including XK, Kosovo): length, structure, mod 97 and, for 17 countries, national check digits. The error tells the reason.

```ts
import {FormControl} from '@angular/forms';
import {FpCountry, fpIban} from 'ngx-formpulse';

new FormControl('', [fpIban()]);
new FormControl('', [fpIban(FpCountry.UA)]);
new FormControl('', [fpIban([FpCountry.PL, FpCountry.DE], {strict: true})]);
new FormControl('', [fpIban({sepa: true})]);
```

Signal Forms:

```ts
import {form} from '@angular/forms/signals';
import {fpIban} from 'ngx-formpulse/signals';

form(model, (path) => {
  fpIban(path.iban, () => model().payoutCountries);
});
```

- Error `errors.fpIban`: `{reason, country, length, message}`; `reason` is `characters`, `notation` (strict mode only), `country`, `countryNotAllowed`, `length`, `structure` or `checksum`.
- Accepts the print notation (`UA21 3223 1300 …`, non-breaking spaces, lower case); `strict: true` accepts only the electronic notation. Hyphens are always invalid.
- `countries`: one `FpCountry`, a list, or `null` for any registry country; `sepa: true` limits to the SEPA zone (41 countries and Gibraltar; a country outside it warns in development). In the EU, euro payees must accept IBANs of every SEPA country (SEPA Regulation 260/2012, Art. 9).
- Empty values are valid; a value of spaces only is invalid. Checks the format, not that the account exists.
- Data: [ibantools](https://github.com/Simplify/ibantools) (MIT) with registry and SEPA updates (BI, DJ, FK, HN added; French overseas and Åland prefixes removed; AL, MD, ME, MK, RS in SEPA), see `NOTICE`.

### fpMatch

Repeat fields such as "Repeat password" or "Repeat email": the validator sits on the repeat field, reports the error
there and checks it again whenever the original field changes.

```ts
import {FormControl, FormGroup} from '@angular/forms';
import {FpMatchSubject, fpMatch, fpPassword} from 'ngx-formpulse';

const signUpForm = new FormGroup({
  password: new FormControl('', [fpPassword()]),
  passwordConfirmation: new FormControl('', [fpMatch('password', {subject: FpMatchSubject.Password})])
});
```

```ts
import {form} from '@angular/forms/signals';
import {FpMatchSubject} from 'ngx-formpulse';
import {fpMatch} from 'ngx-formpulse/signals';

form(model, (path) => {
  fpMatch(path.passwordConfirmation, path.password, {subject: FpMatchSubject.Password});
  fpMatch(path.emailConfirmation, path.email, {subject: FpMatchSubject.Email, ignoreCase: true});
});
```

- Error `errors.fpMatch` on the repeat field: `{subject, message}`; `subject` (`FpMatchSubject.Password`, `Email` or `Value`, the default) selects the message, e.g. "The passwords do not match.". The error shows in `mat-error` without a custom error state matcher.
- Reactive Forms: pass the name or path of the original control in the same form group, or the control itself; the repeat control is validated again when the original control changes or is replaced with `setControl` or `addControl`. After changes with `emitEvent: false`, call `updateValueAndValidity()` on the repeat control. A name that does not resolve to a control warns once in development mode and the value is valid. Removing the validator or the repeat control stops the watching.
- Signal Forms: the original value is read with `valueOf`, so the error follows the original field.
- Strings are compared exactly: letter case, spaces and the Unicode form matter. `ignoreCase: true` compares without letter case (after NFC normalization, so `STRASSE` matches `straße`; the Turkish dotted İ stays distinct), `ignoreWhitespace: true` removes every Unicode whitespace character first (zero-width characters are not whitespace and stay). Values that are not both strings match only when they are the same value.
- An empty repeat field is valid; add `fpRequired` to require it. The values are never trimmed or modified.

### fpMobilePhone

Validates a mobile phone number of the countries whose rules you pass. Rules come from Google libphonenumber, one import per country, so only your countries reach the bundle.

```ts
import {FormControl} from '@angular/forms';
import {fpMobilePhone, FpPhonePrefix, FpPhoneRequirement, FpPhoneSeparator} from 'ngx-formpulse';
import {fpMobilePhonePl, fpMobilePhoneUa} from 'ngx-formpulse/mobile-phones';

new FormControl('', [fpMobilePhone(fpMobilePhoneUa)]);
new FormControl('', [fpMobilePhone([fpMobilePhoneUa, fpMobilePhonePl], {
  callingCode: FpPhoneRequirement.Required,
  internationalPrefixes: [FpPhonePrefix.Plus],
  separators: [FpPhoneSeparator.Space]
})]);
```

Signal Forms:

```ts
import {form} from '@angular/forms/signals';
import {fpMobilePhoneUa} from 'ngx-formpulse/mobile-phones';
import {fpMobilePhone} from 'ngx-formpulse/signals';

form(model, (path) => {
  fpMobilePhone(path.phone, fpMobilePhoneUa);
});
```

- Error `errors.fpMobilePhone`: `{reason, country, example, message}`; `reason` is `characters`, `separator`, `parentheses`, `callingCode`, `internationalPrefix`, `nationalPrefix`, `country`, `length` or `notMobile`; `example` is written the way the options allow.
- Mobile numbers only; landlines are invalid, except where mobile and landline numbers share ranges (North American Numbering Plan).
- Formatting, everything allowed by default: `callingCode` (`Required`, `Optional`, `Forbidden`), `internationalPrefixes` (`Plus` +380, `DoubleZero` 00380, `None` 380), `separators` (`Space`, `Hyphen`, `Dot`; `[]` = digits only), `parentheses` (`true` / `false`), `nationalPrefix` (the `0` in `050…`: `Required`, `Optional`, `Forbidden`).
- Bundle: core, `fpMobilePhone` and one country are about 3.6 KB gzip; `fpMobilePhoneAll` (every country) adds about 11 KB.
- Checks the format, not that the number is live. Data: [Google libphonenumber](https://github.com/google/libphonenumber) (Apache-2.0), see `NOTICE`.

### fpPassword

New passwords checked against your policy, with every unmet rule reported at once. Defaults follow
NIST SP 800-63B: 8 to 64 characters, every character accepted.

```ts
import {FormControl} from '@angular/forms';
import {fpPassword} from 'ngx-formpulse';
import {fpCommonPasswords} from 'ngx-formpulse/common-passwords';

const password = new FormControl('', [fpPassword()]);
const strictPassword = new FormControl('', [fpPassword({minLength: 12, minUppercase: 1, minDigits: 1, minSymbols: 1})]);
const safePassword = new FormControl('', [fpPassword({forbiddenPasswords: fpCommonPasswords})]);
```

```ts
import {form} from '@angular/forms/signals';
import {fpCommonPasswords} from 'ngx-formpulse/common-passwords';
import {fpPassword} from 'ngx-formpulse/signals';

form(model, (path) => {
  fpPassword(path.password, {forbiddenPasswords: fpCommonPasswords});
});
```

- Error `errors.fpPassword`: `{reasons, requirements, message}`; `reasons` lists every failed rule (`minLength`, `lowercase`, `uppercase`, `digit`, `symbol`, `maxLength`, `whitespace`, `unicode`, `repeated`, `common`, or `format` alone), `requirements` holds the resolved numbers for a checklist, and `message` joins what is missing, e.g. "Use at least 8 characters and 1 digit.".
- Length counts Unicode code points (a simple emoji is one character; a flag or a family emoji is several): `minLength` 8 and `maxLength` 64 by default.
- Character classes are off by default; `minLowercase`, `minUppercase`, `minDigits` and `minSymbols` require counts. Letters of any script count.
- `allowWhitespace: false` forbids spaces and other whitespace, `allowUnicode: false` allows only printable ASCII (whitespace follows `allowWhitespace` only), `maxRepeatedCharacters` limits repeats in a row.
- `forbiddenPasswords` rejects the whole password, compared without letter case (`toLowerCase`, so `STRASSE` does not match `straße`); pass a new array to change the list. `ngx-formpulse/common-passwords` exports `fpCommonPasswords`: the 999 most common passwords from SecLists (MIT), bundled only when imported.
- Empty values are valid; a value of only whitespace or invisible characters, or with a broken Unicode character, is invalid (`format`). Counts are whole numbers of 0 or more (`maxRepeatedCharacters` 1 or more); an invalid count warns in development and uses the default. The value is never trimmed or modified.
- Checks the policy, not breach databases over the network; no strength score.

### fpPostCode

Validates a postal code against the format of one country, or of any supported country.

```ts
import {FormControl} from '@angular/forms';
import {FpCountry, fpPostCode} from 'ngx-formpulse';

new FormControl('', [fpPostCode(FpCountry.UA)]);
new FormControl('', [fpPostCode(FpCountry.GB, {strict: true})]);
new FormControl('', [fpPostCode()]);
```

Signal Forms:

```ts
import {form} from '@angular/forms/signals';
import {FpCountry} from 'ngx-formpulse';
import {fpPostCode} from 'ngx-formpulse/signals';

form(model, (path) => {
  fpPostCode(path.postCode, FpCountry.UA);
});
```

- Error `errors.fpPostCode`: `{country, examples, message}`.
- Empty values are valid; a value of spaces only and a non-text value are invalid. A country without postal codes accepts any other text. A `{examples}` message template is empty for a country without examples.
- The country can be `null` (any country). In Signal Forms it can be a function, e.g. `() => model().country`, so the rule follows another field.
- Tolerant by default (surrounding spaces, letter case); `strict: true` matches exactly.
- Checks the format, not that the postal code exists.
- Data: [Google address metadata](https://github.com/google/libaddressinput/wiki/AddressValidationMetadata) (libaddressinput, CC BY 4.0), retrieved 2027-01-01, see `NOTICE`. Country codes are upper case `FpCountry` members.

### fpRequired

Requires a value of any type: text, numbers, checkboxes, lists, files and dates.

```ts
import {FormControl, Validators} from '@angular/forms';
import {fpRequired} from 'ngx-formpulse';

new FormControl('', [fpRequired()]);
new FormControl('', [fpRequired(), Validators.required]);
new FormControl<number | null>(null, [fpRequired({message: 'Enter a quantity.'})]);
```

Signal Forms (also marks the field as required, so the input gets the `required` attribute):

```ts
import {applyWhen, form} from '@angular/forms/signals';
import {fpRequired} from 'ngx-formpulse/signals';

form(model, (path) => {
  fpRequired(path.name);
  fpRequired(path.languages);
  applyWhen(path, ({value}) => value().isCompany, (company_path) => {
    fpRequired(company_path.companyName);
  });
});
```

- Error `errors.fpRequired`: `{message}`.
- Missing: `null`, `undefined`, empty text, text of spaces or zero-width characters only, `NaN` (also boxed), an invalid `Date`, an empty array, typed array, `ArrayBuffer`, `Set`, `Map` or `FileList` (also from another frame).
- Filled: every other value, including `0`, `false` and `{}`. An untouched checkbox (`null`) is missing; `false` is a real answer.
- Reactive Forms required marker: use `[fpRequired(), Validators.required]` with `fpRequired` first. Angular Material then shows the asterisk and sets `aria-required`, the message comes from `fpRequired`, and `Validators.required` never rejects `0` or `false`. Do not add the HTML `required` attribute.

### fpUrl

Validates a web address that can safely become a link: `https://` and `http://` by default, a real site name, and a reason with a message that says what to fix.

```ts
import {FormControl} from '@angular/forms';
import {FpUrlProtocol, fpUrl} from 'ngx-formpulse';

new FormControl('', [fpUrl()]);
new FormControl('', [fpUrl({protocols: [FpUrlProtocol.Https]})]);
new FormControl('', [fpUrl({requireProtocol: false})]);
```

Signal Forms:

```ts
import {form} from '@angular/forms/signals';
import {fpUrl} from 'ngx-formpulse/signals';

form(model, (path) => {
  fpUrl(path.website);
  fpUrl(path.callbackUrl, () => ({allowLocalhost: isDevelopment()}));
});
```

- Error `errors.fpUrl`: `{reason, protocols, message}`; `reason` is `protocol`, `credentials`, `host`, `port` or `format`.
- Schemes: `https` and `http` by default; `protocols` takes values of `FpUrlProtocol` (`Https`, `Http`, `Ftp`, `Ftps`, `Ws`, `Wss`). `javascript:`, `data:`, `mailto:` and `file:` are never valid.
- The scheme is required by default; `requireProtocol: false` accepts `example.com`. `//example.com` is always invalid. With `requireProtocol: false`, add `https://` to a value without a scheme before you use it as a link.
- A user name or password before the site name (`https://bank.example@evil.example`) is always invalid.
- Site name: a domain with a top-level domain of 2+ letters or punycode; Unicode domains such as `приклад.укр` are valid. `localhost` needs `allowLocalhost: true`, IPv4 and bracketed IPv6 addresses need `allowIpAddress: true`. Port 1–65535.
- The address has at most 2048 characters; spaces, control and invisible format characters and `` < > " ` { } | \ ^ `` are invalid, a `%` must start a valid escape.
- Empty values are valid; a value of spaces only is invalid. Surrounding whitespace is ignored unless `strict: true`. The control value is never modified.
- Checks the format, not that the site exists. Lookalike names that mix scripts (`аpple.com` with a Cyrillic `а`) are not detected.

## Configuration

Optional. Without configuration every message is English.

```ts
import {ApplicationConfig} from '@angular/core';
import {FpLocale, provideFormPulse} from 'ngx-formpulse';
import {fpLocaleUk} from 'ngx-formpulse/locales/uk';

export const appConfig: ApplicationConfig = {
  providers: [provideFormPulse({locale: FpLocale.Uk, locales: [fpLocaleUk]})]
};
```

### Localization

`locale` sets the default locale (English when omitted). `locales` registers the packs you need;
registering a pack never changes the default. Packs you do not import never reach your bundle.

### Messages

Every validator accepts `message`: a string, a string with `{parameterName}` placeholders, or a
function of the error parameters. Priority: inline message → `provideFormPulse({messages})` →
locale pack → English.

### Errors

Each failed validator reports an error under its own key (for example `errors.fpPostCode`), with
`message` and the validator-specific parameters.

### Options

Every validator takes an optional last argument with at least `locale` and `message`.

## Development

```bash
npm ci
npm start          # sandbox on http://localhost:1000
npm run verify     # every quality gate, in CI order
```

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT © Ivan Yarymovych
