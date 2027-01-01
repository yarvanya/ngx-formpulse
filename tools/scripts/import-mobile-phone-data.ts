import {writeFileSync} from 'node:fs';
import {FpCountry} from '../../projects/ngx-formpulse/lib/enums/fp-country';
import {type MobilePhoneDataSource, renderMobilePhoneData} from '../lib/mobile-phone-data/mobile-phone-data-renderer';
import {parsePhoneMetadata} from '../lib/mobile-phone-data/phone-metadata-parser';

const SOURCE_COMMIT = 'befcd5e5539f992e3919d3eb1061ee3b63896b09';
const SOURCE_FILE = 'resources/PhoneNumberMetadata.xml';
const OUTPUT_FILE = 'projects/ngx-formpulse/lib/mobile-phones/mobile-phones.data.ts';
const FAILURE_EXIT_CODE = 1;
const RETRIEVED_ON = '2026-11-28';

const DATA_SOURCE: MobilePhoneDataSource = {
  name: 'Google libphonenumber',
  url: 'https://github.com/google/libphonenumber',
  file: SOURCE_FILE,
  commit: SOURCE_COMMIT,
  license: 'Apache-2.0',
  retrievedOn: RETRIEVED_ON
};

async function importMobilePhoneData(): Promise<void> {
  const response = await fetch(`https://raw.githubusercontent.com/google/libphonenumber/${SOURCE_COMMIT}/${SOURCE_FILE}`);
  if (!response.ok) {
    throw new Error(`Download failed with status ${String(response.status)}.`);
  }
  const entries = parsePhoneMetadata(await response.text(), new Set<string>(Object.values(FpCountry)));
  writeFileSync(OUTPUT_FILE, renderMobilePhoneData(entries, DATA_SOURCE));
  console.log(`Wrote ${String(entries.length)} mobile-phone rules to ${OUTPUT_FILE}.`);
  const importedCountries = new Set(entries.map((entry) => entry.country));
  const skippedCountries = Object.values(FpCountry).filter((country) => !importedCountries.has(country));
  console.log(`No mobile-phone metadata for ${String(skippedCountries.length)} countries: ${skippedCountries.join(', ')}.`);
}

importMobilePhoneData().catch((error: unknown) => {
  console.error(error);
  process.exitCode = FAILURE_EXIT_CODE;
});
