import {FpLocale} from '../../../lib/core/fp-locale';
import type {FpLocalePack} from '../../../lib/core/fp-locale-pack';
import {FpCountry} from '../../../lib/enums/fp-country';
import {fpLocaleUk} from '../../../lib/locales/uk/uk';

describe('fpLocaleUk', () => {
  it('declares the uk locale', () => {
    expect(fpLocaleUk.locale).toBe(FpLocale.Uk);
    expectTypeOf(fpLocaleUk.locale).toEqualTypeOf<FpLocale.Uk>();
  });

  it('satisfies FpLocalePack', () => {
    expectTypeOf(fpLocaleUk).toExtend<FpLocalePack>();
  });

  it('translates fpPostCode with an example', () => {
    expect(fpLocaleUk.messages.fpPostCode({country: FpCountry.UA, examples: ['01001']})).toBe('Введіть коректний поштовий індекс, наприклад 01001.');
  });

  it('translates fpPostCode without an example', () => {
    expect(fpLocaleUk.messages.fpPostCode({country: null, examples: []})).toBe('Введіть коректний поштовий індекс.');
  });

  it('translates fpEmail', () => {
    expect(fpLocaleUk.messages.fpEmail).toBe('Введіть коректну адресу електронної пошти, наприклад name@example.com.');
  });

  it('translates fpRequired', () => {
    expect(fpLocaleUk.messages.fpRequired).toBe('Це поле обов’язкове.');
  });

  it('translates fpIban for a wrong length', () => {
    expect(fpLocaleUk.messages.fpIban({reason: 'length', country: null, length: 22})).toBe('Кількість символів у цьому IBAN має бути 22.');
  });

  it('translates fpIban for every other reason', () => {
    expect(fpLocaleUk.messages.fpIban({reason: 'characters', country: null, length: null})).toBe('IBAN містить лише латинські літери та цифри.');
    expect(fpLocaleUk.messages.fpIban({reason: 'checksum', country: null, length: null})).toBe('Цей IBAN недійсний. Перевірте, чи правильно введено кожен символ.');
    expect(fpLocaleUk.messages.fpIban({reason: 'country', country: null, length: null})).toBe('Перевірте код країни на початку IBAN.');
    expect(fpLocaleUk.messages.fpIban({reason: 'countryNotAllowed', country: null, length: null})).toBe('IBAN цієї країни не приймається.');
    expect(fpLocaleUk.messages.fpIban({reason: 'structure', country: null, length: null})).toBe('Деякі символи цього IBAN стоять не на своєму місці.');
  });
});
