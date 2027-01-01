export interface PostCodeEntry {
  readonly country: string;
  readonly pattern: string;
  readonly examples: readonly string[];
}

export interface PostCodeParseResult {
  readonly entry: PostCodeEntry;
  readonly droppedExamples: readonly string[];
}

interface AddressRecord {
  readonly zip?: string;
  readonly zipex?: string;
}

const EXAMPLE_SEPARATOR = ',';
const ESCAPED_HYPHEN_BEFORE_CLASS_END = /\\-(?=\])/g;

function normalizePattern(source_pattern: string): string {
  return source_pattern.replace(ESCAPED_HYPHEN_BEFORE_CLASS_END, '-');
}

function splitExamples(examples_text: string | undefined): string[] {
  const examples = (examples_text ?? '').split(EXAMPLE_SEPARATOR).map((example) => example.trim()).filter((example) => example !== '');
  return [...new Set(examples)];
}

export function parseAddressMetadata(country: string, source_text: string): PostCodeParseResult | undefined {
  const addressRecord = JSON.parse(source_text) as AddressRecord;
  if (addressRecord.zip === undefined) {
    return undefined;
  }
  const pattern = normalizePattern(addressRecord.zip);
  const anchoredPattern = new RegExp(`^(?:${pattern})$`);
  const examples = splitExamples(addressRecord.zipex);
  return {
    entry: {country, pattern, examples: examples.filter((example) => anchoredPattern.test(example))},
    droppedExamples: examples.filter((example) => !anchoredPattern.test(example))
  };
}

export function sortByCountry(entries: readonly PostCodeEntry[]): PostCodeEntry[] {
  return [...entries].sort((first_entry, second_entry) => (first_entry.country < second_entry.country ? -1 : 1));
}
