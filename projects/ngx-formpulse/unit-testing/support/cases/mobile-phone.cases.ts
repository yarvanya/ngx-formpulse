import {FpPhonePrefix, FpPhoneRequirement, FpPhoneSeparator} from '../../../lib/enums/fp-phone-format';
import {fpMobilePhoneAll, fpMobilePhoneDe, fpMobilePhoneFr, fpMobilePhoneGb, fpMobilePhoneKz, fpMobilePhonePl, fpMobilePhoneTj, fpMobilePhoneUa, fpMobilePhoneUs} from '../../../lib/mobile-phones/mobile-phones.data';
import type {FpMobilePhoneErrorReason, FpMobilePhoneOptions, FpMobilePhoneRules} from '../../../lib/validators/mobile-phone/mobile-phone';

export interface MobilePhoneCase {
  readonly description: string;
  readonly value: string | number | null;
  readonly rules: FpMobilePhoneRules;
  readonly rulesLabel: string;
  readonly options: FpMobilePhoneOptions;
  readonly optionsLabel: string;
  readonly reason: FpMobilePhoneErrorReason | null;
}

const UNSUPPORTED_NUMBER_VALUE = 380501234567;

const UKRAINE = {rules: fpMobilePhoneUa, rulesLabel: 'UA', options: {}, optionsLabel: 'defaults'} as const;
const UKRAINE_AND_POLAND = {rules: [fpMobilePhoneUa, fpMobilePhonePl], rulesLabel: 'UA, PL', options: {}, optionsLabel: 'defaults'} as const;

function ukraineWith(options: FpMobilePhoneOptions, options_label: string) {
  return {rules: fpMobilePhoneUa, rulesLabel: 'UA', options, optionsLabel: options_label};
}

export const MOBILE_PHONE_CASES: readonly MobilePhoneCase[] = [
  {description: 'Ukrainian mobile in E.164', value: '+380501234567', ...UKRAINE, reason: null},
  {description: 'Ukrainian mobile with spaces', value: '+380 50 123 45 67', ...UKRAINE, reason: null},
  {description: 'Ukrainian mobile as +38 (050)', value: '+38 (050) 123-45-67', ...UKRAINE, reason: null},
  {description: 'Ukrainian mobile with dots', value: '+380.50.123.45.67', ...UKRAINE, reason: null},
  {description: 'Ukrainian mobile with 00 instead of +', value: '00380 50 123 45 67', ...UKRAINE, reason: null},
  {description: 'Ukrainian mobile with the calling code but no +', value: '380 50 123 45 67', ...UKRAINE, reason: null},
  {description: 'Ukrainian mobile without the calling code', value: '050 123 45 67', ...UKRAINE, reason: null},
  {description: 'Ukrainian mobile without the national prefix', value: '50 123 45 67', ...UKRAINE, reason: null},
  {description: 'Ukrainian mobile with surrounding spaces', value: '  +380501234567 ', ...UKRAINE, reason: null},
  {description: 'Kyiv landline', value: '+380 44 123 4567', ...UKRAINE, reason: 'notMobile'},
  {description: 'Ukrainian mobile one digit short', value: '+38050123456', ...UKRAINE, reason: 'length'},
  {description: 'Ukrainian mobile without the calling code one digit long', value: '050 123 45 678', ...UKRAINE, reason: 'length'},
  {description: 'Ukrainian mobile without the national prefix one digit short', value: '50 123 45 6', ...UKRAINE, reason: 'length'},
  {description: 'Polish mobile for Ukraine only', value: '+48 512 345 678', ...UKRAINE, reason: 'country'},
  {description: 'Polish mobile for Ukraine or Poland', value: '+48 512 345 678', ...UKRAINE_AND_POLAND, reason: null},
  {description: 'Polish mobile with the calling code but no + for Ukraine or Poland', value: '48 512 345 678', ...UKRAINE_AND_POLAND, reason: null},
  {description: 'number without the calling code for several countries', value: '050 123 45 67', ...UKRAINE_AND_POLAND, reason: 'callingCode'},
  {description: 'calling code required, number without it', value: '050 123 45 67', ...ukraineWith({callingCode: FpPhoneRequirement.Required}, 'calling code required'), reason: 'callingCode'},
  {description: 'calling code required, number with it', value: '+380501234567', ...ukraineWith({callingCode: FpPhoneRequirement.Required}, 'calling code required'), reason: null},
  {description: 'calling code forbidden, number with it', value: '+380501234567', ...ukraineWith({callingCode: FpPhoneRequirement.Forbidden}, 'calling code forbidden'), reason: 'callingCode'},
  {description: 'calling code forbidden, number without it', value: '050 123 45 67', ...ukraineWith({callingCode: FpPhoneRequirement.Forbidden}, 'calling code forbidden'), reason: null},
  {description: 'calling code forbidden, number with it but no +', value: '380 50 123 45 67', ...ukraineWith({callingCode: FpPhoneRequirement.Forbidden}, 'calling code forbidden'), reason: 'callingCode'},
  {description: 'calling code required without +, number with it', value: '380 50 123 45 67', ...ukraineWith({callingCode: FpPhoneRequirement.Required, internationalPrefixes: [FpPhonePrefix.None]}, 'calling code required without +'), reason: null},
  {description: 'only +, number with 00', value: '00380501234567', ...ukraineWith({internationalPrefixes: [FpPhonePrefix.Plus]}, 'only +'), reason: 'internationalPrefix'},
  {description: 'only +, number without +', value: '380501234567', ...ukraineWith({internationalPrefixes: [FpPhonePrefix.Plus]}, 'only +'), reason: 'internationalPrefix'},
  {description: 'only 00, number with +', value: '+380501234567', ...ukraineWith({internationalPrefixes: [FpPhonePrefix.DoubleZero]}, 'only 00'), reason: 'internationalPrefix'},
  {description: 'national prefix required, number without it', value: '50 123 45 67', ...ukraineWith({nationalPrefix: FpPhoneRequirement.Required}, 'national prefix required'), reason: 'nationalPrefix'},
  {description: 'national prefix forbidden, number with it', value: '050 123 45 67', ...ukraineWith({nationalPrefix: FpPhoneRequirement.Forbidden}, 'national prefix forbidden'), reason: 'nationalPrefix'},
  {description: 'national prefix forbidden, number without it', value: '50 123 45 67', ...ukraineWith({nationalPrefix: FpPhoneRequirement.Forbidden}, 'national prefix forbidden'), reason: null},
  {description: 'national prefix forbidden, number with it and a wrong length', value: '050 123 45 6', ...ukraineWith({nationalPrefix: FpPhoneRequirement.Forbidden}, 'national prefix forbidden'), reason: 'notMobile'},
  {description: 'digits only, number with spaces', value: '+380 50 123 45 67', ...ukraineWith({separators: []}, 'no separators'), reason: 'separator'},
  {description: 'spaces only, number with hyphens', value: '+380-50-123-45-67', ...ukraineWith({separators: [FpPhoneSeparator.Space]}, 'spaces only'), reason: 'separator'},
  {description: 'spaces and hyphens, number with dots', value: '+380.50.123.45.67', ...ukraineWith({separators: [FpPhoneSeparator.Space, FpPhoneSeparator.Hyphen]}, 'spaces and hyphens'), reason: 'separator'},
  {description: 'spaces only, number with spaces', value: '+380 50 123 45 67', ...ukraineWith({separators: [FpPhoneSeparator.Space]}, 'spaces only'), reason: null},
  {description: 'no parentheses, number with them', value: '+380 (50) 123 45 67', ...ukraineWith({parentheses: false}, 'no parentheses'), reason: 'parentheses'},
  {description: 'strict E.164, number in E.164', value: '+380501234567', ...ukraineWith({callingCode: FpPhoneRequirement.Required, internationalPrefixes: [FpPhonePrefix.Plus], separators: [], parentheses: false}, 'E.164 only'), reason: null},
  {description: 'German mobile', value: '+49 1512 3456789', rules: fpMobilePhoneDe, rulesLabel: 'DE', options: {}, optionsLabel: 'defaults', reason: null},
  {description: 'Berlin landline', value: '+49 30 12345678', rules: fpMobilePhoneDe, rulesLabel: 'DE', options: {}, optionsLabel: 'defaults', reason: 'notMobile'},
  {description: 'French mobile starting with 07', value: '07 51 23 45 67', rules: fpMobilePhoneFr, rulesLabel: 'FR', options: {}, optionsLabel: 'defaults', reason: null},
  {description: 'Kazakh mobile with the calling code but no +', value: '7 771 000 9998', rules: fpMobilePhoneKz, rulesLabel: 'KZ', options: {}, optionsLabel: 'defaults', reason: null},
  {description: 'Tajik mobile without the calling code starting with 00', value: '00 123 4567', rules: fpMobilePhoneTj, rulesLabel: 'TJ', options: {}, optionsLabel: 'defaults', reason: null},
  {description: 'British mobile', value: '+44 7400 123456', rules: fpMobilePhoneGb, rulesLabel: 'GB', options: {}, optionsLabel: 'defaults', reason: null},
  {description: 'US number in the shared mobile and landline range', value: '+1 (201) 555-0123', rules: fpMobilePhoneUs, rulesLabel: 'US', options: {}, optionsLabel: 'defaults', reason: null},
  {description: 'US number without the calling code', value: '(201) 555-0123', rules: fpMobilePhoneUs, rulesLabel: 'US', options: {}, optionsLabel: 'defaults', reason: null},
  {description: 'British mobile for any country', value: '+447400123456', rules: fpMobilePhoneAll, rulesLabel: 'all countries', options: {}, optionsLabel: 'defaults', reason: null},
  {description: 'unknown calling code for any country', value: '+999 123 456 789', rules: fpMobilePhoneAll, rulesLabel: 'all countries', options: {}, optionsLabel: 'defaults', reason: 'country'},
  {description: 'letters in the number', value: '+380 50 ABC 45 67', ...UKRAINE, reason: 'characters'},
  {description: 'plus in the middle', value: '380+501234567', ...UKRAINE, reason: 'characters'},
  {description: 'a tab inside the number', value: '+380\t501234567', ...UKRAINE, reason: 'characters'},
  {description: 'separators without digits', value: '- -', ...UKRAINE, reason: 'characters'},
  {description: 'spaces only', value: '   ', ...UKRAINE, reason: 'characters'},
  {description: 'an empty value', value: '', ...UKRAINE, reason: null},
  {description: 'null', value: null, ...UKRAINE, reason: null},
  {description: 'a number instead of text', value: UNSUPPORTED_NUMBER_VALUE, ...UKRAINE, reason: 'characters'}
];
