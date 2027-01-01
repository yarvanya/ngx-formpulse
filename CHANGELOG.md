# Changelog

All notable changes to `ngx-formpulse` are documented here. The project follows
[Semantic Versioning](https://semver.org/).

## Unreleased

### Added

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
