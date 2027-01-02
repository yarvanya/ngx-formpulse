# Changelog

All notable changes to `ngx-formpulse` are documented here. The project follows
[Semantic Versioning](https://semver.org/).

## Unreleased

### Changed

- FP-7: `FpCountry` and `FpLocale` are `as const` objects with same-name types instead of TypeScript enums, so a
  bundle contains the country and locale lists only when they are used (core 103 B instead of 1.37 KB gzip; fpEmail and
  fpRequired about 1.1 KB instead of 2.4 KB). `FpCountry.UA` keeps working, and the typed code `'UA'` is accepted too.
- FP-6: `FpCountry` includes `XK` (Kosovo); fpIban, fpPostCode and fpMobilePhone (`fpMobilePhoneXk`) validate it.
- FP-6: fpPostCode uses the current Google address metadata (CC BY 4.0) instead of outdated test data: 180 countries,
  e.g. South Korean five-digit codes and Irish Eircodes; a non-text value is invalid for every country; the country
  check runs only in development mode.
- FP-6: fpIban follows the IBAN Registry (89 countries: BI, DJ, FK, HN added; French overseas and Åland prefixes
  removed) and the SEPA zone (AL, MD, ME, MK, RS added); Czech and Slovak check digits use the full weighted sum;
  letters in a BBAN no longer cause a false `checksum`; new reason `notation` for spaces or lower case in strict
  mode; development warning for `sepa: true` with a country outside SEPA.
- FP-6: fpRequired treats typed arrays, `ArrayBuffer`, boxed values, collections from another frame and text of
  zero-width characters by their content; the Reactive Forms recipe for the required marker is
  `[fpRequired(), Validators.required]`.
- FP-6: wording: pt "Introduza", uk "правильний"/"правильну", "surrounding whitespace" in fpEmail docs.

### Added

- FP-11: `fpCardNumber` validator for Reactive Forms and Signal Forms: digits with spaces or hyphens (`strict` for
  digits only), 15 brands from Braintree credit-card-type (MIT) in `FpCardBrand`, the length per brand and the Luhn
  check digit (not for UnionPay); option `brands`; `reason`, detected `brand` and `lengths` in the error, messages in
  7 languages; `fpDetectCardBrand` and `fpCardBrandName` helpers.
- FP-10: `fpMatch` validator for Reactive Forms and Signal Forms: checks that a repeat field equals another field,
  reports the error on the repeat field and validates it again when the original field changes; exact comparison by
  default with `ignoreCase` and `ignoreWhitespace`; an empty repeat is valid; `FpMatchSubject` selects the message for
  passwords, email addresses or values, in 7 languages.
- FP-9: `fpPassword` validator for Reactive Forms and Signal Forms: 8 to 64 characters by default (NIST SP
  800-63B), counted in Unicode code points; options for character class counts, whitespace, ASCII only, repeated
  characters and forbidden passwords; every failed rule in `reasons` with `requirements` for a checklist; messages
  with plural forms in 7 locales. New entry `ngx-formpulse/common-passwords` with `fpCommonPasswords` (999 passwords
  from SecLists, MIT).
- FP-8: `fpUrl` validator for Reactive Forms and Signal Forms: `https` and `http` by default, other schemes from the
  `FpUrlProtocol` value set, never `javascript:` or credentials before the host; options for an address without the
  scheme, `localhost` and IP addresses; Unicode and punycode domains; `reason` of failure with messages in 7 locales.
- FP-5: `fpMobilePhone` validator for Reactive Forms and Signal Forms: mobile-number rules of 242 countries from
  Google libphonenumber as per-country exports in `ngx-formpulse/mobile-phones` (only imported countries are bundled),
  formatting options (calling code, +/00 prefix, separators, parentheses, national prefix), `reason` of failure with
  an example written the allowed way, messages in
  7 locales, and a sandbox page.
- FP-4: `fpIban` validator for Reactive Forms and Signal Forms: 97 IBAN Registry countries from ibantools (MIT),
  length, BBAN structure, mod 97 and national check digits for 17 countries, print notation, country / list / SEPA
  restriction, `reason` of failure with its own message in 7 locales, and a sandbox page.
- FP-3: `fpRequired` validator for Reactive Forms and Signal Forms: missing values per type (blank text,
  `NaN`, invalid dates, empty collections and file lists), `0` and `false` filled, `REQUIRED` metadata in Signal
  Forms, messages in 7 locales and a sandbox page with text, number, checkbox and multi-select examples.
- FP-2: `fpEmail` validator for Reactive Forms and Signal Forms: HTML5 grammar with RFC dot and length
  rules, required top-level domain, ASCII only, messages in 7 locales and a sandbox page with a comparison.
- FP-1: `fpPostCode` validator for Reactive Forms and Signal Forms with postal-code data for 174
  countries from Google libaddressinput, messages in 7 locales, sandbox page and validator generator.
- FP-0: workspace, validation core, Reactive Forms and Signal Forms adapters, locale packs
  (uk, es, pt, pl, de, fr), `provideFormPulse`, `FpLocale`, `FpCountry`, sandbox documentation site,
  quality gates and CI.
