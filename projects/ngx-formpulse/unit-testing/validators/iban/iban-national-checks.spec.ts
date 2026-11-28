import {computeModulo97, IBAN_NATIONAL_CHECKS, type IbanNationalCheckName, toIbanDigits} from '../../../lib/validators/iban/iban-national-checks';

interface NationalCheckCase {
  readonly description: string;
  readonly checkName: IbanNationalCheckName;
  readonly bban: string;
  readonly isValid: boolean;
}

const NATIONAL_CHECK_CASES: readonly NationalCheckCase[] = [
  {description: 'Bosnian account', checkName: 'mod97', bban: '1290079401028494', isValid: true},
  {description: 'Bosnian account with a wrong digit', checkName: 'mod97', bban: '1290079401028495', isValid: false},
  {description: 'Belgian account', checkName: 'belgian', bban: '539007547034', isValid: true},
  {description: 'Belgian account with a wrong check number', checkName: 'belgian', bban: '539007547035', isValid: false},
  {description: 'Belgian account whose remainder is zero', checkName: 'belgian', bban: '417547451397', isValid: true},
  {description: 'Czech account', checkName: 'czechSlovak', bban: '08000000192000145399', isValid: true},
  {description: 'Czech account with a wrong suffix digit', checkName: 'czechSlovak', bban: '08000000192000145390', isValid: false},
  {description: 'Slovak-style account', checkName: 'czechSlovak', bban: '29677089302033745761', isValid: true},
  {description: 'Slovak-style account with a wrong prefix digit', checkName: 'czechSlovak', bban: '63501328374995670777', isValid: false},
  {description: 'Estonian account', checkName: 'estonian', bban: '2200221020145685', isValid: true},
  {description: 'Estonian account with a wrong check digit', checkName: 'estonian', bban: '2200221020145686', isValid: false},
  {description: 'Estonian account whose sum is a multiple of ten', checkName: 'estonian', bban: '5871038157667850', isValid: true},
  {description: 'Spanish account', checkName: 'spanish', bban: '21000418450200051332', isValid: true},
  {description: 'Spanish account with a wrong account check digit', checkName: 'spanish', bban: '21000418450200051333', isValid: false},
  {description: 'Spanish account with a wrong bank check digit', checkName: 'spanish', bban: '21000418350200051332', isValid: false},
  {description: 'Spanish account whose bank remainder is zero', checkName: 'spanish', bban: '32368055016014898602', isValid: true},
  {description: 'Spanish account whose bank remainder is one', checkName: 'spanish', bban: '40005297115589301663', isValid: true},
  {description: 'French account with a letter', checkName: 'french', bban: '20041010050500013M02606', isValid: true},
  {description: 'French account with a wrong RIB key', checkName: 'french', bban: '20041010050500013M02607', isValid: false},
  {description: 'Croatian account', checkName: 'croatian', bban: '10010051863000160', isValid: true},
  {description: 'Croatian account with a wrong account check digit', checkName: 'croatian', bban: '10010051863000161', isValid: false},
  {description: 'Croatian account with a wrong bank check digit', checkName: 'croatian', bban: '10010061863000160', isValid: false},
  {description: 'Croatian-style account', checkName: 'croatian', bban: '86806421904620537', isValid: true},
  {description: 'Hungarian account with a short account number', checkName: 'hungarian', bban: '117730161111101800000000', isValid: true},
  {description: 'Hungarian account with a long account number', checkName: 'hungarian', bban: '182788976490267814319671', isValid: true},
  {description: 'Hungarian account with a wrong account check digit', checkName: 'hungarian', bban: '117730161111101800000001', isValid: false},
  {description: 'Hungarian account with a wrong bank check digit', checkName: 'hungarian', bban: '117730171111101800000000', isValid: false},
  {description: 'Hungarian account whose bank sum is a multiple of ten', checkName: 'hungarian', bban: '132739907525621552626710', isValid: true},
  {description: 'Norwegian account', checkName: 'norwegian', bban: '86011117947', isValid: true},
  {description: 'Norwegian account with a wrong check digit', checkName: 'norwegian', bban: '86011117948', isValid: false},
  {description: 'Norwegian account whose sum is a multiple of eleven', checkName: 'norwegian', bban: '29799597770', isValid: true},
  {description: 'Norwegian account that cannot have a check digit', checkName: 'norwegian', bban: '20930868941', isValid: false},
  {description: 'Polish account', checkName: 'polish', bban: '109010140000071219812874', isValid: true},
  {description: 'Polish account with a wrong check digit', checkName: 'polish', bban: '109010150000071219812874', isValid: false},
  {description: 'Polish account whose sum is a multiple of ten', checkName: 'polish', bban: '718872101234567890123456', isValid: true}
];

describe('IBAN_NATIONAL_CHECKS', () => {
  it.each(NATIONAL_CHECK_CASES)('$description ($checkName): valid is $isValid', ({checkName, bban, isValid}) => {
    expect(IBAN_NATIONAL_CHECKS[checkName](bban)).toBe(isValid);
  });
});

describe('toIbanDigits', () => {
  it('turns letters into numbers from 10 to 35 and keeps digits', () => {
    expect(toIbanDigits('AZ09')).toBe('103509');
  });
});

describe('computeModulo97', () => {
  it('computes the remainder of a number longer than a safe integer', () => {
    expect(computeModulo97('3214282912345698765432161182')).toBe(1);
    expect(computeModulo97('97')).toBe(0);
  });
});
