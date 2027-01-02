import {isEmptyValue} from '../../projects/ngx-formpulse/lib/core/empty-value';
import {resolveMessage} from '../../projects/ngx-formpulse/lib/core/message-resolver';
import {FpCountry} from '../../projects/ngx-formpulse/lib/enums/fp-country';
import {checkEmail} from '../../projects/ngx-formpulse/lib/validators/email/email';
import {checkIban} from '../../projects/ngx-formpulse/lib/validators/iban/iban';
import {fpMobilePhoneAll, fpMobilePhoneUa} from '../../projects/ngx-formpulse/lib/mobile-phones/mobile-phones.data';
import {checkMobilePhone} from '../../projects/ngx-formpulse/lib/validators/mobile-phone/mobile-phone';
import {fpCommonPasswords} from '../../projects/ngx-formpulse/lib/common-passwords/common-passwords.data';
import {checkCardNumber} from '../../projects/ngx-formpulse/lib/validators/card-number/card-number';
import {checkMatch} from '../../projects/ngx-formpulse/lib/validators/match/match';
import {checkPassword} from '../../projects/ngx-formpulse/lib/validators/password/password';
import {checkPostCode} from '../../projects/ngx-formpulse/lib/validators/post-code/post-code';
import {checkRequired} from '../../projects/ngx-formpulse/lib/validators/required/required';
import {checkUrl} from '../../projects/ngx-formpulse/lib/validators/url/url';
import {type BenchmarkCase, runBenchmarks} from '../lib/benchmark/benchmark-runner';

const FAILURE_EXIT_CODE = 1;
const DECIMAL_PLACES = 5;

const BENCHMARK_CASES: readonly BenchmarkCase[] = [
  {
    name: 'resolveMessage',
    run: () => resolveMessage({validatorKey: 'fpBenchmark', englishMessage: 'Expected {expectedFormat}.', errorParameters: {expectedFormat: 'NNNNN'}})
  },
  {
    name: 'fpPostCode (GB, valid)',
    run: () => checkPostCode('SW1A 1AA', FpCountry.GB, {})
  },
  {
    name: 'fpPostCode (UA, invalid with message)',
    run: () => checkPostCode('0100', FpCountry.UA, {})
  },
  {
    name: 'fpPostCode (any country, invalid)',
    run: () => checkPostCode('%%%', null, {})
  },
  {
    name: 'fpEmail (valid)',
    run: () => checkEmail('ivan.petrenko+news@mail.example.com.ua', {})
  },
  {
    name: 'fpEmail (invalid with message)',
    run: () => checkEmail('name@company', {})
  },
  {
    name: 'fpRequired (filled)',
    run: () => checkRequired('Ivan', {})
  },
  {
    name: 'fpRequired (missing with message)',
    run: () => checkRequired('   ', {})
  },
  {
    name: 'fpIban (French, valid with national check)',
    run: () => checkIban('FR14 2004 1010 0505 0001 3M02 606', null, {})
  },
  {
    name: 'fpIban (typo with message)',
    run: () => checkIban('UA213223130000026007233566002', null, {})
  },
  {
    name: 'fpMobilePhone (UA, international format)',
    run: () => checkMobilePhone('+380 (50) 123-45-67', fpMobilePhoneUa, {})
  },
  {
    name: 'fpMobilePhone (all countries, landline with message)',
    run: () => checkMobilePhone('+49 30 12345678', fpMobilePhoneAll, {})
  },
  {
    name: 'fpUrl (valid with a path and query)',
    run: () => checkUrl('https://www.example.com.ua/catalog/item?id=42&lang=uk#reviews', {})
  },
  {
    name: 'fpUrl (missing scheme with message)',
    run: () => checkUrl('example.com', {})
  },
  {
    name: 'fpPassword (valid passphrase, every class and the common list)',
    run: () => checkPassword('Correct horse battery staple 7!', {minLowercase: 1, minUppercase: 1, minDigits: 1, minSymbols: 1, forbiddenPasswords: fpCommonPasswords})
  },
  {
    name: 'fpPassword (common password with message)',
    run: () => checkPassword('password', {forbiddenPasswords: fpCommonPasswords})
  },
  {
    name: 'fpMatch (same email ignoring case and whitespace)',
    run: () => checkMatch('Name@Example.com ', 'name@example.com', {ignoreCase: true, ignoreWhitespace: true})
  },
  {
    name: 'fpMatch (different passwords with message)',
    run: () => checkMatch('Secret-2027', 'Secret-2028', {subject: 'password'})
  },
  {
    name: 'fpCardNumber (valid Visa in groups)',
    run: () => checkCardNumber('4111 1111 1111 1111', {})
  },
  {
    name: 'fpCardNumber (Elo in a Visa range with a typo and message)',
    run: () => checkCardNumber('4011 7800 0000 0007', {brands: ['visa', 'mastercard', 'elo']})
  },
  {
    name: 'isEmptyValue',
    run: () => isEmptyValue('01001')
  }
];

async function reportBenchmarks(): Promise<void> {
  const verdicts = await runBenchmarks(BENCHMARK_CASES);
  for (const verdict of verdicts) {
    console.log(`${verdict.isWithinBudget ? 'ok  ' : 'SLOW'} ${verdict.name}: ${verdict.meanMilliseconds.toFixed(DECIMAL_PLACES)} ms`);
  }
  if (verdicts.some((verdict) => !verdict.isWithinBudget)) {
    process.exitCode = FAILURE_EXIT_CODE;
  }
}

reportBenchmarks().catch((error: unknown) => {
  console.error(error);
  process.exitCode = FAILURE_EXIT_CODE;
});
