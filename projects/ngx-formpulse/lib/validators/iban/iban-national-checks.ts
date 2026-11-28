export type IbanNationalCheckName = 'belgian' | 'croatian' | 'czechSlovak' | 'estonian' | 'french' | 'hungarian' | 'mod97' | 'norwegian' | 'polish' | 'spanish';

const DECIMAL_BASE = 10;
const MOD_97 = 97;
const MOD_11 = 11;
const MOD_10 = 10;
const LETTER_CODE_OFFSET = 55;
const LETTER_A_CODE = 65;
const FRENCH_LETTER_DIGITS = '12345678912345678923456789';
const WEIGHT_SEPARATOR = ' ';
const MODULO_1110_MULTIPLIER = 2;

const BELGIAN_ACCOUNT_END = 10;
const NORWEGIAN_WEIGHTS = '5 4 3 2 7 6 5 4 3 2';
const POLISH_WEIGHTS = '3 9 7 1 3 9 7';
const SPANISH_BANK_WEIGHTS = '4 8 5 10 9 7 3 6';
const SPANISH_ACCOUNT_WEIGHTS = '1 2 4 8 5 10 9 7 3 6';
const CZECH_SLOVAK_PREFIX_WEIGHTS = '10 5 8 4 2 1';
const CZECH_SLOVAK_SUFFIX_WEIGHTS = '6 3 7 9 10 5 8 4 2 1';
const ESTONIAN_WEIGHTS = '7 1 3 7 1 3 7 1 3 7 1 3 7';
const HUNGARIAN_BANK_WEIGHTS = '9 7 3 1 9 7 3';
const HUNGARIAN_WEIGHTS = '9 7 3 1 9 7 3 1 9 7 3 1 9 7 3';
const HUNGARIAN_SHORT_ACCOUNT_SUFFIX = '00000000';

const POLISH_CONTROL = 7;
const SPANISH_BANK_CONTROL = 8;
const SPANISH_ACCOUNT_CONTROL = 9;
const SPANISH_ACCOUNT_START = 10;
const SPANISH_ACCOUNT_END = 20;
const CROATIAN_BANK_CONTROL = 6;
const CROATIAN_ACCOUNT_START = 7;
const CROATIAN_ACCOUNT_CONTROL = 16;
const CZECH_SLOVAK_PREFIX_START = 4;
const CZECH_SLOVAK_PREFIX_CONTROL = 9;
const CZECH_SLOVAK_SUFFIX_START = 10;
const CZECH_SLOVAK_SUFFIX_CONTROL = 19;
const ESTONIAN_START = 2;
const ESTONIAN_CONTROL = 15;
const NORWEGIAN_CONTROL = 10;
const HUNGARIAN_BANK_CONTROL = 7;
const HUNGARIAN_ACCOUNT_START = 8;
const HUNGARIAN_SHORT_ACCOUNT_CONTROL = 15;
const HUNGARIAN_LONG_ACCOUNT_CONTROL = 23;

function digitAt(digits: string, index: number): number {
  return Number(digits.charAt(index));
}

function weightedSum(digits: string, weights_text: string): number {
  return weights_text.split(WEIGHT_SEPARATOR).reduce((sum, weight, index) => sum + digitAt(digits, index) * Number(weight), 0);
}

function complementDigit(sum: number, modulus: number): number {
  const remainder = sum % modulus;
  return remainder === 0 ? 0 : modulus - remainder;
}

function elevenDigit(sum: number): number {
  const remainder = sum % MOD_11;
  return remainder <= 1 ? remainder : MOD_11 - remainder;
}

export function toIbanDigits(alphanumeric_text: string): string {
  return Array.from(alphanumeric_text, (character) => {
    const characterCode = character.charCodeAt(0);
    return characterCode >= LETTER_A_CODE ? String(characterCode - LETTER_CODE_OFFSET) : character;
  }).join('');
}

export function computeModulo97(digits: string): number {
  return Array.from(digits).reduce((remainder, digit) => (remainder * DECIMAL_BASE + Number(digit)) % MOD_97, 0);
}

function checkModulo97(bban: string): boolean {
  return computeModulo97(bban) === 1;
}

function checkBelgian(bban: string): boolean {
  const remainder = Number(bban.slice(0, BELGIAN_ACCOUNT_END)) % MOD_97;
  return (remainder === 0 ? MOD_97 : remainder) === Number(bban.slice(BELGIAN_ACCOUNT_END));
}

function checkNorwegian(bban: string): boolean {
  return digitAt(bban, NORWEGIAN_CONTROL) === complementDigit(weightedSum(bban, NORWEGIAN_WEIGHTS), MOD_11);
}

function checkPolish(bban: string): boolean {
  return digitAt(bban, POLISH_CONTROL) === complementDigit(weightedSum(bban, POLISH_WEIGHTS), MOD_10);
}

function checkSpanish(bban: string): boolean {
  const account = bban.slice(SPANISH_ACCOUNT_START, SPANISH_ACCOUNT_END);
  return digitAt(bban, SPANISH_BANK_CONTROL) === elevenDigit(weightedSum(bban, SPANISH_BANK_WEIGHTS))
    && digitAt(bban, SPANISH_ACCOUNT_CONTROL) === elevenDigit(weightedSum(account, SPANISH_ACCOUNT_WEIGHTS));
}

function checkModulo1110(digits: string, control_digit: number): boolean {
  const product = Array.from(digits).reduce((current_product, digit) => {
    const sum = (current_product + Number(digit)) % MOD_10;
    return ((sum === 0 ? MOD_10 : sum) * MODULO_1110_MULTIPLIER) % MOD_11;
  }, MOD_10);
  return control_digit === (MOD_11 - product) % MOD_10;
}

function checkCroatian(bban: string): boolean {
  return checkModulo1110(bban.slice(0, CROATIAN_BANK_CONTROL), digitAt(bban, CROATIAN_BANK_CONTROL))
    && checkModulo1110(bban.slice(CROATIAN_ACCOUNT_START, CROATIAN_ACCOUNT_CONTROL), digitAt(bban, CROATIAN_ACCOUNT_CONTROL));
}

function checkCzechSlovak(bban: string): boolean {
  const prefix = bban.slice(CZECH_SLOVAK_PREFIX_START, CZECH_SLOVAK_PREFIX_CONTROL);
  const suffix = bban.slice(CZECH_SLOVAK_SUFFIX_START, CZECH_SLOVAK_SUFFIX_CONTROL);
  return digitAt(bban, CZECH_SLOVAK_PREFIX_CONTROL) === elevenDigit(weightedSum(prefix, CZECH_SLOVAK_PREFIX_WEIGHTS))
    && digitAt(bban, CZECH_SLOVAK_SUFFIX_CONTROL) === elevenDigit(weightedSum(suffix, CZECH_SLOVAK_SUFFIX_WEIGHTS));
}

function checkEstonian(bban: string): boolean {
  const checkedDigits = bban.slice(ESTONIAN_START, ESTONIAN_CONTROL);
  return digitAt(bban, ESTONIAN_CONTROL) === complementDigit(weightedSum(checkedDigits, ESTONIAN_WEIGHTS), MOD_10);
}

function checkFrench(bban: string): boolean {
  const digits = Array.from(bban, (character) => {
    const letterIndex = character.charCodeAt(0) - LETTER_A_CODE;
    return letterIndex >= 0 ? FRENCH_LETTER_DIGITS.charAt(letterIndex) : character;
  }).join('');
  return computeModulo97(digits) === 0;
}

function checkHungarian(bban: string): boolean {
  const accountControl = bban.endsWith(HUNGARIAN_SHORT_ACCOUNT_SUFFIX) ? HUNGARIAN_SHORT_ACCOUNT_CONTROL : HUNGARIAN_LONG_ACCOUNT_CONTROL;
  const account = bban.slice(HUNGARIAN_ACCOUNT_START, accountControl);
  return digitAt(bban, HUNGARIAN_BANK_CONTROL) === complementDigit(weightedSum(bban, HUNGARIAN_BANK_WEIGHTS), MOD_10)
    && digitAt(bban, accountControl) === complementDigit(weightedSum(account, HUNGARIAN_WEIGHTS), MOD_10);
}

export const IBAN_NATIONAL_CHECKS: Readonly<Record<IbanNationalCheckName, (bban: string) => boolean>> = {
  belgian: checkBelgian,
  croatian: checkCroatian,
  czechSlovak: checkCzechSlovak,
  estonian: checkEstonian,
  french: checkFrench,
  hungarian: checkHungarian,
  mod97: checkModulo97,
  norwegian: checkNorwegian,
  polish: checkPolish,
  spanish: checkSpanish
};
