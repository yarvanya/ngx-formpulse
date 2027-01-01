import {writeFileSync} from 'node:fs';
import {FpCountry} from '../../projects/ngx-formpulse/lib/enums/fp-country';
import {parseAddressMetadata, type PostCodeEntry, sortByCountry} from '../lib/post-code-data/address-metadata-parser';
import {type PostCodeDataSource, renderPostCodeData} from '../lib/post-code-data/post-code-data-renderer';

const SOURCE_URL = 'https://chromium-i18n.appspot.com/ssl-address/data';
const OUTPUT_FILE = 'projects/ngx-formpulse/lib/validators/post-code/post-code.data.ts';
const FAILURE_EXIT_CODE = 1;
const RETRIEVED_ON = '2027-01-01';

const DATA_SOURCE: PostCodeDataSource = {
  name: 'Google address metadata (libaddressinput)',
  url: SOURCE_URL,
  license: 'CC-BY-4.0',
  retrievedOn: RETRIEVED_ON
};

async function fetchCountryMetadata(country: string): Promise<string> {
  const response = await fetch(`${SOURCE_URL}/${country}`);
  if (!response.ok) {
    throw new Error(`Download of ${country} failed with status ${String(response.status)}.`);
  }
  return response.text();
}

async function importPostCodeData(): Promise<void> {
  const entries: PostCodeEntry[] = [];
  const countriesWithoutPattern: string[] = [];
  for (const country of Object.values(FpCountry)) {
    const parseResult = parseAddressMetadata(country, await fetchCountryMetadata(country));
    if (parseResult === undefined) {
      countriesWithoutPattern.push(country);
      continue;
    }
    entries.push(parseResult.entry);
    if (parseResult.droppedExamples.length > 0) {
      console.log(`${country}: dropped examples that do not match the pattern: ${parseResult.droppedExamples.join(', ')}.`);
    }
  }
  writeFileSync(OUTPUT_FILE, renderPostCodeData(sortByCountry(entries), DATA_SOURCE));
  console.log(`Wrote ${String(entries.length)} postal-code rules to ${OUTPUT_FILE}.`);
  console.log(`No postal-code pattern for ${String(countriesWithoutPattern.length)} countries: ${countriesWithoutPattern.join(', ')}.`);
}

importPostCodeData().catch((error: unknown) => {
  console.error(error);
  process.exitCode = FAILURE_EXIT_CODE;
});
