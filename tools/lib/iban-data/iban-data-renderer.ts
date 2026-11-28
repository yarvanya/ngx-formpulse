import type {IbanEntry} from './ibantools-spec-parser';

export interface IbanDataSource {
  readonly name: string;
  readonly url: string;
  readonly file: string;
  readonly commit: string;
  readonly license: string;
  readonly retrievedOn: string;
}

const START_ANCHOR = /^\^/;
const END_ANCHOR = /\$$/;

function quote(text: string): string {
  return `'${text.replaceAll('\\', '\\\\').replaceAll('\'', '\\\'')}'`;
}

function anchorPattern(bban_pattern: string): string {
  return `^(?:${bban_pattern.replace(START_ANCHOR, '').replace(END_ANCHOR, '')})$`;
}

function renderEntry(entry: IbanEntry): string {
  const nationalCheck = entry.nationalCheck === undefined ? '' : `, nationalCheck: ${quote(entry.nationalCheck)}`;
  return `  ${entry.country}: {length: ${String(entry.length)}, bban: /${anchorPattern(entry.bbanPattern)}/, isSepa: ${String(entry.isSepa)}${nationalCheck}}`;
}

export function renderIbanData(entries: readonly IbanEntry[], data_source: IbanDataSource): string {
  return [
    'import type {IbanNationalCheckName} from \'./iban-national-checks\';',
    '',
    'export interface IbanRule {',
    '  readonly length: number;',
    '  readonly bban: RegExp;',
    '  readonly isSepa: boolean;',
    '  readonly nationalCheck?: IbanNationalCheckName;',
    '}',
    '',
    'export const IBAN_DATA_SOURCE = {',
    `  name: ${quote(data_source.name)},`,
    `  url: ${quote(data_source.url)},`,
    `  file: ${quote(data_source.file)},`,
    `  commit: ${quote(data_source.commit)},`,
    `  license: ${quote(data_source.license)},`,
    `  retrievedOn: ${quote(data_source.retrievedOn)}`,
    '} as const;',
    '',
    'export const IBAN_RULES: Readonly<Partial<Record<string, IbanRule>>> = {',
    entries.map((entry) => renderEntry(entry)).join(',\n'),
    '};',
    ''
  ].join('\n');
}
