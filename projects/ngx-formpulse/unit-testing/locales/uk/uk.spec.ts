import {FpLocale} from '../../../lib/core/fp-locale';
import type {FpLocalePack} from '../../../lib/core/fp-locale-pack';
import {FpCardBrand} from '../../../lib/enums/fp-card-brand';
import {FpCountry} from '../../../lib/enums/fp-country';
import {FpMatchSubject} from '../../../lib/enums/fp-match-subject';
import {FpUrlProtocol} from '../../../lib/enums/fp-url-protocol';
import {fpLocaleUk} from '../../../lib/locales/uk/uk';
import {cardBrandLengths} from '../../support/card-brand-lengths';

describe('fpLocaleUk', () => {
  it('declares the uk locale', () => {
    expect(fpLocaleUk.locale).toBe(FpLocale.Uk);
    expectTypeOf(fpLocaleUk.locale).toEqualTypeOf<typeof FpLocale.Uk>();
  });

  it('satisfies FpLocalePack', () => {
    expectTypeOf(fpLocaleUk).toExtend<FpLocalePack>();
  });

  it('translates fpPostCode with an example', () => {
    expect(fpLocaleUk.messages.fpPostCode({country: FpCountry.UA, examples: ['01001']})).toBe('Введіть правильний поштовий індекс, наприклад 01001.');
  });

  it('translates fpPostCode without an example', () => {
    expect(fpLocaleUk.messages.fpPostCode({country: null, examples: []})).toBe('Введіть правильний поштовий індекс.');
  });

  it('translates fpEmail', () => {
    expect(fpLocaleUk.messages.fpEmail).toBe('Введіть правильну адресу електронної пошти, наприклад name@example.com.');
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
    expect(fpLocaleUk.messages.fpIban({reason: 'notation', country: null, length: null})).toBe('Введіть IBAN без пробілів, великими літерами.');
    expect(fpLocaleUk.messages.fpIban({reason: 'structure', country: null, length: null})).toBe('Деякі символи цього IBAN стоять не на своєму місці.');
  });

  it('translates fpMobilePhone with an example', () => {
    expect(fpLocaleUk.messages.fpMobilePhone({reason: 'length', country: null, example: '+380501234567'})).toBe('У номері неправильна кількість цифр, наприклад +380501234567.');
    expect(fpLocaleUk.messages.fpMobilePhone({reason: 'separator', country: null, example: '+380501234567'})).toBe('Номер містить недозволений роздільник, наприклад +380501234567.');
    expect(fpLocaleUk.messages.fpMobilePhone({reason: 'parentheses', country: null, example: '+380501234567'})).toBe('Введіть номер без дужок, наприклад +380501234567.');
    expect(fpLocaleUk.messages.fpMobilePhone({reason: 'callingCode', country: null, example: '+380501234567'})).toBe('Введіть номер у дозволеному форматі, наприклад +380501234567.');
    expect(fpLocaleUk.messages.fpMobilePhone({reason: 'internationalPrefix', country: null, example: '+380501234567'})).toBe('Введіть номер у дозволеному форматі, наприклад +380501234567.');
    expect(fpLocaleUk.messages.fpMobilePhone({reason: 'nationalPrefix', country: null, example: '+380501234567'})).toBe('Введіть номер у дозволеному форматі, наприклад +380501234567.');
  });

  it('translates fpMobilePhone without an example', () => {
    expect(fpLocaleUk.messages.fpMobilePhone({reason: 'characters', country: null, example: null})).toBe('Номер телефону містить лише цифри, пробіли, дефіси, крапки, дужки та + на початку.');
    expect(fpLocaleUk.messages.fpMobilePhone({reason: 'country', country: null, example: null})).toBe('Мобільні номери цієї країни не приймаються.');
    expect(fpLocaleUk.messages.fpMobilePhone({reason: 'notMobile', country: null, example: null})).toBe('Це не мобільний номер.');
    expect(fpLocaleUk.messages.fpMobilePhone({reason: 'callingCode', country: null, example: null})).toBe('Введіть номер у дозволеному форматі.');
  });

  it('translates fpUrl for a missing protocol', () => {
    expect(fpLocaleUk.messages.fpUrl({reason: 'protocol', protocols: [FpUrlProtocol.Https, FpUrlProtocol.Http]})).toBe('Почніть адресу з https:// або http://.');
  });

  it('translates fpUrl for every other reason', () => {
    const protocols = [FpUrlProtocol.Https];
    expect(fpLocaleUk.messages.fpUrl({reason: 'credentials', protocols})).toBe('Приберіть з адреси ім’я користувача та пароль.');
    expect(fpLocaleUk.messages.fpUrl({reason: 'host', protocols})).toBe('Перевірте назву сайту, наприклад example.com.');
    expect(fpLocaleUk.messages.fpUrl({reason: 'port', protocols})).toBe('Введіть порт від 1 до 65535.');
    expect(fpLocaleUk.messages.fpUrl({reason: 'format', protocols})).toBe('Введіть вебадресу, наприклад https://example.com.');
  });

  it('translates fpPassword needs with plural forms', () => {
    const requirements = {minLength: 12, maxLength: 64, minLowercase: 1, minUppercase: 2, minDigits: 5, minSymbols: 1, maxRepeatedCharacters: null};
    expect(fpLocaleUk.messages.fpPassword({reasons: ['minLength', 'lowercase', 'uppercase', 'digit', 'symbol'], requirements})).toBe('Використайте щонайменше 12 символів, 1 малу літеру, 2 великі літери, 5 цифр і 1 спецсимвол.');
  });

  it('translates every other fpPassword reason', () => {
    const requirements = {minLength: 8, maxLength: 64, minLowercase: 0, minUppercase: 0, minDigits: 0, minSymbols: 0, maxRepeatedCharacters: 3};
    expect(fpLocaleUk.messages.fpPassword({reasons: ['maxLength', 'whitespace', 'unicode', 'repeated', 'common'], requirements})).toBe('Використайте не більше ніж 64 символи. Приберіть пробіли. Використовуйте лише латинські літери, цифри та спецсимволи. Не повторюйте символ більше ніж 3 рази поспіль. Цей пароль надто поширений, оберіть інший.');
    expect(fpLocaleUk.messages.fpPassword({reasons: ['format'], requirements})).toBe('Введіть пароль.');
  });

  it('translates fpMatch for every subject', () => {
    expect(fpLocaleUk.messages.fpMatch({subject: FpMatchSubject.Password})).toBe('Паролі не збігаються.');
    expect(fpLocaleUk.messages.fpMatch({subject: FpMatchSubject.Email})).toBe('Адреси електронної пошти не збігаються.');
    expect(fpLocaleUk.messages.fpMatch({subject: FpMatchSubject.Value})).toBe('Значення не збігаються.');
  });

  it('translates fpCardNumber for every reason', () => {
    const acceptedBrands = [FpCardBrand.Visa, FpCardBrand.Mastercard, FpCardBrand.Mir];
    expect(fpLocaleUk.messages.fpCardNumber({reason: 'format', brand: null, lengths: [], acceptedBrands: []})).toBe('Введіть номер картки лише цифрами.');
    expect(fpLocaleUk.messages.fpCardNumber({reason: 'brand', brand: FpCardBrand.AmericanExpress, lengths: cardBrandLengths(FpCardBrand.AmericanExpress), acceptedBrands})).toBe('Приймаються лише картки Visa, Mastercard і Mir.');
    expect(fpLocaleUk.messages.fpCardNumber({reason: 'length', brand: FpCardBrand.Visa, lengths: cardBrandLengths(FpCardBrand.Visa), acceptedBrands: []})).toBe('Номер картки Visa має 16, 18 або 19 цифр.');
    expect(fpLocaleUk.messages.fpCardNumber({reason: 'length', brand: null, lengths: cardBrandLengths(null), acceptedBrands: []})).toBe('Номер картки має від 12 до 19 цифр.');
    expect(fpLocaleUk.messages.fpCardNumber({reason: 'checksum', brand: FpCardBrand.Visa, lengths: cardBrandLengths(FpCardBrand.Visa), acceptedBrands: []})).toBe('Перевірте номер картки: можливо, у ньому помилка.');
  });
});
