import {parseIbantoolsSpecs} from '../../lib/iban-data/ibantools-spec-parser';

const SOURCE_TEXT = [
  'export const countrySpecs: CountryMapInternal = {',
  '  AO: {',
  '    chars: 25,',
  '    bban_regexp: \'^[0-9]{21}$\',',
  '  },',
  '  AQ: {},',
  '  AT: { chars: 20, bban_regexp: \'^[0-9]{16}$\', IBANRegistry: true, SEPA: true, bank_identifier: \'0-4\' },',
  '  BE: {',
  '    chars: 16,',
  '    bban_regexp: \'^[0-9]{12}$\',',
  '    bban_validation_func: checkBelgianBBAN,',
  '    IBANRegistry: true,',
  '    SEPA: true,',
  '  },',
  '  UA: {',
  '    chars: 29,',
  '    bban_regexp: \'^[0-9]{6}[A-Z0-9]{19}$\',',
  '    IBANRegistry: true,',
  '    account_indentifier: \'15-29\',',
  '  },',
  '  XX: {',
  '    IBANRegistry: true,',
  '  },',
  '};'
].join('\n');

describe('parseIbantoolsSpecs', () => {
  it('reads multi-line and single-line entries of registry countries, sorted by code', () => {
    expect(parseIbantoolsSpecs(SOURCE_TEXT)).toEqual([
      {country: 'AT', length: 20, bbanPattern: '^[0-9]{16}$', isSepa: true, nationalCheck: undefined},
      {country: 'BE', length: 16, bbanPattern: '^[0-9]{12}$', isSepa: true, nationalCheck: 'belgian'},
      {country: 'UA', length: 29, bbanPattern: '^[0-9]{6}[A-Z0-9]{19}$', isSepa: false, nationalCheck: undefined}
    ]);
  });

  it('skips countries outside the registry and entries without a length or pattern', () => {
    const countries = parseIbantoolsSpecs(SOURCE_TEXT).map((entry) => entry.country);
    expect(countries).not.toContain('AO');
    expect(countries).not.toContain('XX');
  });

  it('skips a single-line entry outside the registry', () => {
    expect(parseIbantoolsSpecs('  AL: { chars: 28, bban_regexp: \'^[0-9]{24}$\' },')).toEqual([]);
  });

  it('applies registry additions, exclusions and SEPA additions', () => {
    const registryOverrides = {registryAdditions: new Set(['AO']), registryExclusions: new Set(['BE']), sepaAdditions: new Set(['UA'])};
    expect(parseIbantoolsSpecs(SOURCE_TEXT, registryOverrides)).toEqual([
      {country: 'AO', length: 25, bbanPattern: '^[0-9]{21}$', isSepa: false, nationalCheck: undefined},
      {country: 'AT', length: 20, bbanPattern: '^[0-9]{16}$', isSepa: true, nationalCheck: undefined},
      {country: 'UA', length: 29, bbanPattern: '^[0-9]{6}[A-Z0-9]{19}$', isSepa: true, nationalCheck: undefined}
    ]);
  });

  it('rejects an unknown national check', () => {
    const unknownCheck = ['  BE: {', '    bban_validation_func: checkMarsBBAN,', '  },'].join('\n');
    expect(() => parseIbantoolsSpecs(unknownCheck)).toThrow('Unknown national check checkMarsBBAN.');
  });
});
