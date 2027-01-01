export interface MobilePhoneEntry {
  readonly country: string;
  readonly callingCode: string;
  readonly nationalPrefix: string;
  readonly pattern: string;
  readonly lengths: readonly number[];
  readonly example: string;
}

const XML_COMMENT = /<!--[\s\S]*?-->/g;
const TERRITORY = /<territory\s(?<attributes>[^>]*)>(?<body>[\s\S]*?)<\/territory>/g;
const TERRITORY_ID = /\bid="(?<value>\w+)"/;
const CALLING_CODE = /\bcountryCode="(?<value>\d+)"/;
const NATIONAL_PREFIX = /\bnationalPrefix="(?<value>\d*)"/;
const MOBILE = /<mobile>(?<body>[\s\S]*?)<\/mobile>/;
const PATTERN = /<nationalNumberPattern>(?<value>[\s\S]*?)<\/nationalNumberPattern>/;
const LENGTHS = /<possibleLengths\s+national="(?<value>[^"]+)"/;
const EXAMPLE = /<exampleNumber>(?<value>\d+)<\/exampleNumber>/;
const WHITESPACE = /\s+/g;
const LENGTH_RANGE = /^\[(?<from>\d+)-(?<to>\d+)\]$/;
const LENGTH_SEPARATOR = ',';

function readValue(pattern: RegExp, text: string): string | undefined {
  return pattern.exec(text)?.groups?.['value'];
}

export function parsePossibleLengths(lengths_text: string): number[] {
  return lengths_text.split(LENGTH_SEPARATOR).flatMap((length_part) => {
    const range = LENGTH_RANGE.exec(length_part)?.groups;
    if (range?.['from'] === undefined || range['to'] === undefined) {
      return [Number(length_part)];
    }
    const from = Number(range['from']);
    return Array.from({length: Number(range['to']) - from + 1}, (empty_slot, offset) => from + offset);
  });
}

function toEntry(attributes: string, body: string, accepted_countries: ReadonlySet<string>): MobilePhoneEntry | undefined {
  const country = readValue(TERRITORY_ID, attributes);
  const callingCode = readValue(CALLING_CODE, attributes);
  const mobile = MOBILE.exec(body)?.groups?.['body'];
  if (country === undefined || callingCode === undefined || mobile === undefined || !accepted_countries.has(country)) {
    return undefined;
  }
  const pattern = readValue(PATTERN, mobile);
  const lengths = readValue(LENGTHS, mobile);
  const example = readValue(EXAMPLE, mobile);
  if (pattern === undefined || lengths === undefined || example === undefined) {
    return undefined;
  }
  return {
    country,
    callingCode,
    nationalPrefix: readValue(NATIONAL_PREFIX, attributes) ?? '',
    pattern: pattern.replace(WHITESPACE, ''),
    lengths: parsePossibleLengths(lengths),
    example
  };
}

export function parsePhoneMetadata(source_text: string, accepted_countries: ReadonlySet<string>): MobilePhoneEntry[] {
  const entries: MobilePhoneEntry[] = [];
  for (const match of source_text.replace(XML_COMMENT, '').matchAll(TERRITORY)) {
    const entry = toEntry(match.groups?.['attributes'] ?? '', match.groups?.['body'] ?? '', accepted_countries);
    if (entry !== undefined) {
      entries.push(entry);
    }
  }
  return entries.sort((first_entry, second_entry) => first_entry.country.localeCompare(second_entry.country));
}
