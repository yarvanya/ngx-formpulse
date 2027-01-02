import {resetDevelopmentWarnings} from '../../../lib/core/development-warning';
import {FpLocale} from '../../../lib/core/fp-locale';
import {resetFormPulseConfig, setFormPulseConfig} from '../../../lib/core/form-pulse-registry';
import {fpLocaleUk} from '../../../lib/locales/uk/uk';
import {
  checkPassword,
  DEFAULT_PASSWORD_MAX_LENGTH,
  DEFAULT_PASSWORD_MIN_LENGTH,
  type FpPasswordError,
  type FpPasswordErrorReason,
  type FpPasswordRequirements
} from '../../../lib/validators/password/password';
import {PASSWORD_CASES} from '../../support/cases/password.cases';

const DEFAULT_REQUIREMENTS: FpPasswordRequirements = {
  minLength: DEFAULT_PASSWORD_MIN_LENGTH,
  maxLength: DEFAULT_PASSWORD_MAX_LENGTH,
  minLowercase: 0,
  minUppercase: 0,
  minDigits: 0,
  minSymbols: 0,
  maxRepeatedCharacters: null
};
const LONG_MIN_LENGTH = 12;
const CLASS_COUNT = 2;
const MAX_REPEATS = 3;

describe('checkPassword', () => {
  beforeEach(() => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
  });

  afterEach(() => {
    resetFormPulseConfig();
    resetDevelopmentWarnings();
    vi.restoreAllMocks();
  });

  it.each(PASSWORD_CASES)('$description: reasons are $reasons', ({value, options, reasons}) => {
    expect(checkPassword(value, options)?.reasons ?? []).toEqual(reasons);
  });

  it('reports the reasons, the default requirements and the message', () => {
    expect(checkPassword('abc', {})).toEqual({reasons: ['minLength'], requirements: DEFAULT_REQUIREMENTS, message: 'Use at least 8 characters.'});
  });

  it('reports the resolved requirements', () => {
    const options = {minLength: LONG_MIN_LENGTH, maxLength: 20, minLowercase: 1, minUppercase: 1, minDigits: CLASS_COUNT, minSymbols: 1, maxRepeatedCharacters: MAX_REPEATS};
    expect(checkPassword('abc', options)?.requirements).toEqual(options);
  });

  it('joins every need into one sentence with singular and plural counts', () => {
    const options = {minLength: LONG_MIN_LENGTH, minLowercase: CLASS_COUNT, minUppercase: 1, minDigits: CLASS_COUNT, minSymbols: 1};
    expect(checkPassword('1', options)?.message).toBe('Use at least 12 characters, 2 lowercase letters, 1 uppercase letter, 2 digits, and 1 symbol.');
    expect(checkPassword('abcdefgh', {minUppercase: CLASS_COUNT, minSymbols: CLASS_COUNT, minDigits: 1})?.message).toBe('Use at least 2 uppercase letters, 1 digit, and 2 symbols.');
    expect(checkPassword('ABCDEFGH', {minLowercase: 1})?.message).toBe('Use at least 1 lowercase letter.');
    expect(checkPassword('a', {minLength: CLASS_COUNT})?.message).toBe('Use at least 2 characters.');
  });

  it.each([
    {value: '   ', options: {}, message: 'Enter a password.'},
    {value: 'a'.repeat(DEFAULT_PASSWORD_MAX_LENGTH + 1), options: {}, message: 'Use at most 64 characters.'},
    {value: 'ab', options: {minLength: 1, maxLength: 1}, message: 'Use at most 1 character.'},
    {value: 'abc defgh', options: {allowWhitespace: false}, message: 'Remove the spaces.'},
    {value: 'пароль12', options: {allowUnicode: false}, message: 'Use only Latin letters, digits and symbols.'},
    {value: 'aaaabcde', options: {maxRepeatedCharacters: MAX_REPEATS}, message: 'Do not repeat a character more than 3 times in a row.'},
    {value: 'aabcdefg', options: {maxRepeatedCharacters: 1}, message: 'Do not repeat a character more than 1 time in a row.'},
    {value: 'password', options: {forbiddenPasswords: ['password']}, message: 'This password is too common. Choose another one.'}
  ])('reports the English message "$message"', ({value, options, message}) => {
    expect(checkPassword(value, options)?.message).toBe(message);
  });

  it('puts the needs first, then one sentence per other reason', () => {
    const options = {minDigits: 1, allowWhitespace: false, forbiddenPasswords: ['abc def']};
    expect(checkPassword('abc def', options)?.message).toBe('Use at least 8 characters and 1 digit. Remove the spaces. This password is too common. Choose another one.');
  });

  it('warns once when the minimum length is above the maximum length', () => {
    expect(checkPassword('abcdef', {minLength: 10, maxLength: 5})?.reasons).toEqual(['minLength', 'maxLength']);
    expect(checkPassword('abcdefghijk', {minLength: 10, maxLength: 5})?.reasons).toEqual(['maxLength']);
    expect(console.warn).toHaveBeenCalledExactlyOnceWith('[FormPulse] fpPassword received minLength 10 above maxLength 5, so no password is valid.');
  });

  it('reads a forbidden list again when passwords are added to the same array', () => {
    const forbiddenPasswords = ['Password1'];
    expect(checkPassword('password1', {forbiddenPasswords})?.reasons).toEqual(['common']);
    expect(checkPassword('letmein123', {forbiddenPasswords})).toBeNull();
    forbiddenPasswords.push('LetMeIn123');
    expect(checkPassword('letmein123', {forbiddenPasswords})?.reasons).toEqual(['common']);
    expect(checkPassword('password1', {forbiddenPasswords})?.reasons).toEqual(['common']);
  });

  it.each([
    {name: 'minLength', options: {minLength: Number.NaN}, value: 'abc', reasons: ['minLength'], warning: 'minLength NaN, but a count is a whole number of 0 or more, so it uses 8.'},
    {name: 'maxLength', options: {maxLength: -1}, value: 'abcdefgh', reasons: [], warning: 'maxLength -1, but a count is a whole number of 0 or more, so it uses 64.'},
    {name: 'minDigits', options: {minDigits: 1.5}, value: 'abcdefgh', reasons: [], warning: 'minDigits 1.5, but a count is a whole number of 0 or more, so it uses 0.'},
    {name: 'maxRepeatedCharacters', options: {maxRepeatedCharacters: 0}, value: 'aabcdefg', reasons: [], warning: 'maxRepeatedCharacters 0, but it is a whole number of 1 or more, so repetition is not limited.'}
  ])('warns once about an invalid $name and uses the default', ({options, value, reasons, warning}) => {
    expect(checkPassword(value, options)?.reasons ?? []).toEqual(reasons);
    expect(checkPassword(value, options)?.requirements.maxRepeatedCharacters ?? null).toBeNull();
    expect(console.warn).toHaveBeenCalledExactlyOnceWith(`[FormPulse] fpPassword received ${warning}`);
  });

  it('never trims the value', () => {
    expect(checkPassword(' abcdef ', {})).toBeNull();
    expect(checkPassword(' abcdef', {})?.reasons).toEqual(['minLength']);
  });

  it('uses the locale pack of the inline locale', () => {
    setFormPulseConfig({locales: [fpLocaleUk]});
    expect(checkPassword('abc', {locale: FpLocale.Uk})?.message).toBe('Використайте щонайменше 8 символів.');
  });

  it('passes the reasons and requirements to a message function', () => {
    const message = ({reasons, requirements}: Omit<FpPasswordError, 'message'>): string => `${reasons.join(', ')} of ${String(requirements.minLength)}`;
    expect(checkPassword('abc', {minDigits: 1, message})?.message).toBe('minLength, digit of 8');
  });

  it('types the error', () => {
    expectTypeOf<FpPasswordError['reasons']>().toEqualTypeOf<readonly FpPasswordErrorReason[]>();
    expectTypeOf<FpPasswordError['requirements']>().toEqualTypeOf<FpPasswordRequirements>();
    expectTypeOf<FpPasswordRequirements['maxRepeatedCharacters']>().toEqualTypeOf<number | null>();
  });
});
