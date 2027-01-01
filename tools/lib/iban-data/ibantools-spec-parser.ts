export type IbanNationalCheckName = 'belgian' | 'croatian' | 'czechSlovak' | 'estonian' | 'french' | 'hungarian' | 'mod97' | 'norwegian' | 'polish' | 'spanish';

export interface IbanEntry {
  readonly country: string;
  readonly length: number;
  readonly bbanPattern: string;
  readonly isSepa: boolean;
  readonly nationalCheck: IbanNationalCheckName | undefined;
}

export interface IbanRegistryOverrides {
  readonly registryAdditions: ReadonlySet<string>;
  readonly registryExclusions: ReadonlySet<string>;
  readonly sepaAdditions: ReadonlySet<string>;
}

interface PartialEntry {
  country: string;
  length?: number;
  bbanPattern?: string;
  isRegistry: boolean;
  isSepa: boolean;
  nationalCheck?: IbanNationalCheckName;
}

const NATIONAL_CHECK_NAMES: Readonly<Partial<Record<string, IbanNationalCheckName>>> = {
  checkBelgianBBAN: 'belgian',
  checkCroatianBBAN: 'croatian',
  checkCzechAndSlovakBBAN: 'czechSlovak',
  checkEstonianBBAN: 'estonian',
  checkFrenchBBAN: 'french',
  checkHungarianBBAN: 'hungarian',
  checkMod9710BBAN: 'mod97',
  checkNorwayBBAN: 'norwegian',
  checkPolandBBAN: 'polish',
  checkSpainBBAN: 'spanish'
};

const NO_OVERRIDES: IbanRegistryOverrides = {registryAdditions: new Set(), registryExclusions: new Set(), sepaAdditions: new Set()};
const ENTRY_START = /^ {2}(?<country>[A-Z]{2}): \{$/;
const SINGLE_LINE_ENTRY = /^ {2}(?<country>[A-Z]{2}): \{ (?<fields>.+) \},?$/;
const ENTRY_END = /^ {2}\},?$/;
const FIELD_SEPARATOR = ', ';
const LENGTH_FIELD = /^chars: (?<length>\d+)$/;
const BBAN_FIELD = /^bban_regexp: '(?<pattern>[^']+)'$/;
const NATIONAL_CHECK_FIELD = /^bban_validation_func: (?<name>\w+)$/;
const REGISTRY_FIELD = 'IBANRegistry: true';
const SEPA_FIELD = 'SEPA: true';
const TRAILING_COMMA = /,$/;

function readNationalCheck(function_name: string): IbanNationalCheckName {
  const nationalCheck = NATIONAL_CHECK_NAMES[function_name];
  if (nationalCheck === undefined) {
    throw new Error(`Unknown national check ${function_name}.`);
  }
  return nationalCheck;
}

function applyField(partial_entry: PartialEntry, field_text: string): void {
  const length = LENGTH_FIELD.exec(field_text)?.groups?.['length'];
  const bbanPattern = BBAN_FIELD.exec(field_text)?.groups?.['pattern'];
  const nationalCheckName = NATIONAL_CHECK_FIELD.exec(field_text)?.groups?.['name'];
  if (length !== undefined) {
    partial_entry.length = Number(length);
  } else if (bbanPattern !== undefined) {
    partial_entry.bbanPattern = bbanPattern;
  } else if (nationalCheckName !== undefined) {
    partial_entry.nationalCheck = readNationalCheck(nationalCheckName);
  } else if (field_text === REGISTRY_FIELD) {
    partial_entry.isRegistry = true;
  } else if (field_text === SEPA_FIELD) {
    partial_entry.isSepa = true;
  }
}

function toEntry(partial_entry: PartialEntry, registry_overrides: IbanRegistryOverrides): IbanEntry | undefined {
  const isRegistry = (partial_entry.isRegistry || registry_overrides.registryAdditions.has(partial_entry.country)) && !registry_overrides.registryExclusions.has(partial_entry.country);
  if (!isRegistry || partial_entry.length === undefined || partial_entry.bbanPattern === undefined) {
    return undefined;
  }
  return {
    country: partial_entry.country,
    length: partial_entry.length,
    bbanPattern: partial_entry.bbanPattern,
    isSepa: partial_entry.isSepa || registry_overrides.sepaAdditions.has(partial_entry.country),
    nationalCheck: partial_entry.nationalCheck
  };
}

function parseSingleLineEntry(country: string, fields_text: string, registry_overrides: IbanRegistryOverrides): IbanEntry | undefined {
  const partialEntry: PartialEntry = {country, isRegistry: false, isSepa: false};
  for (const fieldText of fields_text.split(FIELD_SEPARATOR)) {
    applyField(partialEntry, fieldText.trim().replace(TRAILING_COMMA, ''));
  }
  return toEntry(partialEntry, registry_overrides);
}

export function parseIbantoolsSpecs(source_text: string, registry_overrides: IbanRegistryOverrides = NO_OVERRIDES): IbanEntry[] {
  const entries: IbanEntry[] = [];
  let currentEntry: PartialEntry | undefined;
  for (const line of source_text.split('\n').map((source_line) => source_line.trimEnd())) {
    const singleLineMatch = SINGLE_LINE_ENTRY.exec(line)?.groups;
    const country = ENTRY_START.exec(line)?.groups?.['country'];
    if (singleLineMatch?.['country'] !== undefined && singleLineMatch['fields'] !== undefined) {
      const entry = parseSingleLineEntry(singleLineMatch['country'], singleLineMatch['fields'], registry_overrides);
      if (entry !== undefined) {
        entries.push(entry);
      }
    } else if (country !== undefined) {
      currentEntry = {country, isRegistry: false, isSepa: false};
    } else if (currentEntry !== undefined && ENTRY_END.test(line)) {
      const entry = toEntry(currentEntry, registry_overrides);
      if (entry !== undefined) {
        entries.push(entry);
      }
      currentEntry = undefined;
    } else if (currentEntry !== undefined) {
      applyField(currentEntry, line.trim().replace(TRAILING_COMMA, ''));
    }
  }
  return entries.sort((first_entry, second_entry) => (first_entry.country < second_entry.country ? -1 : 1));
}
