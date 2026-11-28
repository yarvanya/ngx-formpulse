import {type IbanDataSource, renderIbanData} from '../../lib/iban-data/iban-data-renderer';

const DATA_SOURCE: IbanDataSource = {
  name: 'ibantools',
  url: 'https://github.com/Simplify/ibantools',
  file: 'src/ibantools.ts',
  commit: 'abc',
  license: 'MIT',
  retrievedOn: '2026-11-28'
};

describe('renderIbanData', () => {
  const renderedModule = renderIbanData([
    {country: 'BE', length: 16, bbanPattern: '^[0-9]{12}$', isSepa: true, nationalCheck: 'belgian'},
    {country: 'UA', length: 29, bbanPattern: '^[0-9]{6}[A-Z0-9]{19}$', isSepa: false, nationalCheck: undefined},
    {country: 'YE', length: 30, bbanPattern: '[A-Z]{4}[0-9]{4}[0-9A-Z]{18}', isSepa: false, nationalCheck: undefined}
  ], DATA_SOURCE);

  it('renders anchored regex literals, the SEPA flag and the national check keyed by country code', () => {
    expect(renderedModule).toContain('  BE: {length: 16, bban: /^(?:[0-9]{12})$/, isSepa: true, nationalCheck: \'belgian\'},\n');
    expect(renderedModule).toContain('  UA: {length: 29, bban: /^(?:[0-9]{6}[A-Z0-9]{19})$/, isSepa: false},\n');
  });

  it('anchors a source pattern that lacks its anchors', () => {
    expect(renderedModule).toContain('  YE: {length: 30, bban: /^(?:[A-Z]{4}[0-9]{4}[0-9A-Z]{18})$/, isSepa: false}\n');
  });

  it('renders the data source as a constant', () => {
    expect(renderedModule).toContain('export const IBAN_DATA_SOURCE = {\n  name: \'ibantools\',');
    expect(renderedModule).toContain('  retrievedOn: \'2026-11-28\'\n} as const;');
  });

  it('declares the rule type with the national check names', () => {
    expect(renderedModule.startsWith('import type {IbanNationalCheckName} from \'./iban-national-checks\';\n')).toBe(true);
    expect(renderedModule).toContain('export interface IbanRule {');
    expect(renderedModule).toContain('export const IBAN_RULES: Readonly<Partial<Record<string, IbanRule>>> = {');
  });
});
