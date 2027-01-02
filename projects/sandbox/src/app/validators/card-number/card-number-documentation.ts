import type {ApiRow} from '../../validator-page/api-table';
import type {ReferenceColumn, ReferenceRow} from '../../validator-page/reference-table';

export const CARD_NUMBER_IMPORT_REACTIVE = [
  'import {FormControl} from \'@angular/forms\';',
  'import {FpCardBrand, fpCardNumber} from \'ngx-formpulse\';',
  '',
  'const cardNumber = new FormControl(\'\', [fpCardNumber()]);',
  'const visaOrMastercard = new FormControl(\'\', [fpCardNumber({brands: [FpCardBrand.Visa, FpCardBrand.Mastercard]})]);'
].join('\n');

export const CARD_NUMBER_IMPORT_SIGNALS = [
  'import {form} from \'@angular/forms/signals\';',
  'import {FpCardBrand} from \'ngx-formpulse\';',
  'import {fpCardNumber} from \'ngx-formpulse/signals\';',
  '',
  'const checkoutForm = form(model, (path) => {',
  '  fpCardNumber(path.cardNumber, {brands: [FpCardBrand.Visa, FpCardBrand.Mastercard]});',
  '});'
].join('\n');

export const CARD_NUMBER_DETECT_EXAMPLE = [
  'import {fpCardBrandName, fpDetectCardBrand} from \'ngx-formpulse\';',
  '',
  'fpDetectCardBrand(\'4111 1111\'); // \'visa\', e.g. for a brand icon while typing',
  'fpDetectCardBrand(\'5\'); // null: Mastercard and Maestro are still possible',
  'fpCardBrandName(\'american-express\'); // \'American Express\''
].join('\n');

export const CARD_NUMBER_ERROR_EXAMPLE = [
  'control.errors?.fpCardNumber',
  '',
  '{',
  '  reason: \'checksum\',',
  '  brand: \'visa\',',
  '  lengths: [16, 18, 19],',
  '  acceptedBrands: [],',
  '  message: \'Check the card number for typos.\'',
  '}'
].join('\n');

export const CARD_NUMBER_REACTIVE_SIGNATURE = 'fpCardNumber(validator_options?: FpCardNumberOptions): ValidatorFn';

export const CARD_NUMBER_SIGNAL_SIGNATURE = [
  'fpCardNumber(',
  '  schema_path: SchemaPath<string | null | undefined>,',
  '  validator_options?: FpCardNumberOptions | (() => FpCardNumberOptions)',
  '): void'
].join('\n');

export const CARD_NUMBER_HELPER_SIGNATURES = [
  'fpDetectCardBrand(card_number: string): FpCardBrand | null',
  'fpCardBrandName(brand: FpCardBrand): string'
].join('\n');

export const CARD_NUMBER_PARAMETER_ROWS: readonly ApiRow[] = [
  {name: 'schema_path', type: 'SchemaPath', required: 'Signal Forms only', defaultValue: '—', description: 'Field to validate.'},
  {name: 'validator_options', type: 'FpCardNumberOptions', required: 'No', defaultValue: '{}', description: 'Accepted brands, strict digits, locale and custom message. In Signal Forms it can also be a function returning them, read on every validation.'}
];

export const CARD_NUMBER_OPTION_ROWS: readonly ApiRow[] = [
  {name: 'brands', type: 'readonly FpCardBrand[]', required: 'No', defaultValue: 'every brand', description: 'Accepted brands. Without it, every brand and numbers of no known brand (12 to 19 digits) are accepted. Unsupported entries warn in development and are ignored.'},
  {name: 'strict', type: 'boolean', required: 'No', defaultValue: 'false', description: 'Accept digits only; by default surrounding whitespace and spaces or hyphens between digits are accepted.'},
  {name: 'locale', type: 'FpLocale', required: 'No', defaultValue: 'global locale', description: 'Message language for this validator only.'},
  {name: 'message', type: 'FpMessage<FpCardNumberError>', required: 'No', defaultValue: 'built-in', description: 'Custom message: text or a function of the error, for example of its reason or brand.'}
];

export const CARD_NUMBER_ERROR_ROWS: readonly ApiRow[] = [
  {name: 'reason', type: 'FpCardNumberErrorReason', required: 'Always', defaultValue: '—', description: 'The first check the number failed.'},
  {name: 'brand', type: 'FpCardBrand | null', required: 'Always', defaultValue: '—', description: 'The detected brand, or null when no known brand uses the number.'},
  {name: 'lengths', type: 'readonly number[]', required: 'Always', defaultValue: '—', description: 'The valid lengths for the brand (12 to 19 for no known brand; empty for format).'},
  {name: 'acceptedBrands', type: 'readonly FpCardBrand[]', required: 'Always', defaultValue: '—', description: 'The accepted brands; empty when every brand is accepted.'},
  {name: 'message', type: 'string', required: 'Always', defaultValue: '—', description: 'Resolved, localized message for the reason.'}
];

export const CARD_NUMBER_REASON_ROWS: readonly ApiRow[] = [
  {name: '\'format\'', type: 'checked first', required: 'Always', defaultValue: '—', description: 'A character other than digits (and spaces or hyphens unless strict), or a value that is not text.'},
  {name: '\'brand\'', type: 'then', required: 'With brands', defaultValue: '—', description: 'The detected brand is not accepted, or no known brand uses a number of 12 or more digits.'},
  {name: '\'length\'', type: 'then', required: 'Always', defaultValue: '—', description: 'The number of digits is not one the brand uses (12 to 19 for no known brand).'},
  {name: '\'checksum\'', type: 'checked last', required: 'Always', defaultValue: '—', description: 'The Luhn check digit is wrong, a sign of a typo. UnionPay numbers skip this check.'}
];

export const CARD_NUMBER_IMPORT_ROWS: readonly ApiRow[] = [
  {name: 'fpCardNumber', type: 'ngx-formpulse', required: 'Reactive Forms', defaultValue: '—', description: 'Validator factory returning a ValidatorFn.'},
  {name: 'fpCardNumber', type: 'ngx-formpulse/signals', required: 'Signal Forms', defaultValue: '—', description: 'Schema rule applied with validate() inside form().'},
  {name: 'FpCardBrand', type: 'ngx-formpulse', required: 'Optional', defaultValue: '—', description: 'Value set of the 15 brands.'},
  {name: 'fpDetectCardBrand', type: 'ngx-formpulse', required: 'Optional', defaultValue: '—', description: 'Brand of a full or partial number, for a brand icon.'},
  {name: 'fpCardBrandName', type: 'ngx-formpulse', required: 'Optional', defaultValue: '—', description: 'Display name of a brand.'},
  {name: 'FpCardNumberOptions', type: 'ngx-formpulse', required: 'Both', defaultValue: '—', description: 'Options type.'},
  {name: 'FpCardNumberError', type: 'ngx-formpulse', required: 'Both', defaultValue: '—', description: 'Error type.'},
  {name: 'FpCardNumberErrorReason', type: 'ngx-formpulse', required: 'Both', defaultValue: '—', description: 'Union of the failure reasons.'}
];

export const CARD_NUMBER_RULES = [
  'Empty values (\'\', null, undefined) are valid. A value that is not a string is invalid: a JavaScript number cannot hold a card number of 16 or more digits exactly.',
  'Tolerant by default: surrounding whitespace and spaces or hyphens between digits are accepted, as people type and paste card numbers. strict: true accepts digits only. The control value is never modified.',
  'The brand is the one whose prefix (issuer range) matches the most digits; when two brands match as many digits, the narrower range wins, so Elo, Troy or Verve win over Visa, Discover or Maestro.',
  'brands limits the accepted brands. Without it, numbers of no known brand are valid with 12 to 19 digits.',
  'The length must be one the brand uses, e.g. 15 for American Express and 16, 18 or 19 for Visa.',
  'The last digit is the Luhn check digit, which catches a wrong digit and most swapped neighbours. UnionPay numbers skip it, as not all of them use it.',
  'Format, not existence: no request to a bank, no check of the expiry date or the security code. Never store or log full card numbers; use the fields of your payment provider when you can.'
];

export const CARD_NUMBER_MESSAGE_FORMS = [
  'import {fpCardNumber} from \'ngx-formpulse\';',
  '',
  'fpCardNumber({message: \'Check the card number.\'});',
  'fpCardNumber({',
  '  message: ({reason}) => reason === \'brand\' ? \'We accept Visa and Mastercard.\' : \'Check the card number.\'',
  '});'
].join('\n');

export const COMPARISON_COLUMNS: readonly ReferenceColumn[] = [
  {key: 'rule', header: 'Rule', isCode: false},
  {key: 'angular', header: 'Angular Validators', isCode: false},
  {key: 'validatorJs', header: 'validator.js isCreditCard', isCode: false},
  {key: 'braintree', header: 'Braintree card-validator', isCode: false},
  {key: 'formPulse', header: 'fpCardNumber', isCode: false}
];

export const COMPARISON_ROWS: readonly ReferenceRow[] = [
  {rule: 'Luhn check digit', angular: 'No', validatorJs: 'Yes', braintree: 'Yes, not for UnionPay', formPulse: 'Yes, not for UnionPay'},
  {rule: 'Brands', angular: '—', validatorJs: '7', braintree: '15', formPulse: '15'},
  {rule: 'Length per brand', angular: '—', validatorJs: 'In the patterns', braintree: 'Yes', formPulse: 'Yes'},
  {rule: 'Spaces and hyphens', angular: '—', validatorJs: 'Stripped', braintree: 'Stripped', formPulse: 'Accepted; strict forbids them'},
  {rule: 'Detected brand', angular: '—', validatorJs: 'No', braintree: 'Yes', formPulse: 'In the error and fpDetectCardBrand'},
  {rule: 'Reason of failure', angular: '—', validatorJs: 'No', braintree: 'No', formPulse: 'format, brand, length, checksum'},
  {rule: 'Localized message', angular: '—', validatorJs: 'No', braintree: 'No', formPulse: '7 languages'}
];

export const CARD_NUMBER_SOURCES: readonly {readonly name: string; readonly url: string; readonly topic: string}[] = [
  {name: 'Braintree credit-card-type', url: 'https://github.com/braintree/credit-card-type', topic: 'brand prefixes and lengths (MIT), used as the data'},
  {name: 'Braintree card-validator', url: 'https://github.com/braintree/card-validator', topic: 'Luhn check and the UnionPay exception'},
  {name: 'validator.js isCreditCard', url: 'https://github.com/validatorjs/validator.js', topic: 'provider patterns'},
  {name: 'ISO/IEC 7812-1', url: 'https://www.iso.org/standard/70484.html', topic: 'issuer identification numbers and the Luhn check digit'}
];
