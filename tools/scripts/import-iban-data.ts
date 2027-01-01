import {writeFileSync} from 'node:fs';
import {type IbanDataSource, renderIbanData} from '../lib/iban-data/iban-data-renderer';
import {type IbanRegistryOverrides, parseIbantoolsSpecs} from '../lib/iban-data/ibantools-spec-parser';

const SOURCE_COMMIT = 'd42c8af6f6dd8ee29033bc98cc41baf8323b0744';
const SOURCE_FILE = 'src/ibantools.ts';
const OUTPUT_FILE = 'projects/ngx-formpulse/lib/validators/iban/iban.data.ts';
const FAILURE_EXIT_CODE = 1;
const RETRIEVED_ON = '2026-11-28';

const REGISTRY_OVERRIDES: IbanRegistryOverrides = {
  registryAdditions: new Set(['BI', 'DJ', 'FK', 'HN']),
  registryExclusions: new Set(['AX', 'GF', 'GP', 'MF', 'MQ', 'NC', 'PF', 'PM', 'RE', 'TF', 'WF', 'YT']),
  sepaAdditions: new Set(['AL', 'MD', 'ME', 'MK', 'RS'])
};

const DATA_SOURCE: IbanDataSource = {
  name: 'ibantools',
  url: 'https://github.com/Simplify/ibantools',
  file: SOURCE_FILE,
  commit: SOURCE_COMMIT,
  license: 'MIT',
  retrievedOn: RETRIEVED_ON
};

async function importIbanData(): Promise<void> {
  const response = await fetch(`https://raw.githubusercontent.com/Simplify/ibantools/${SOURCE_COMMIT}/${SOURCE_FILE}`);
  if (!response.ok) {
    throw new Error(`Download failed with status ${String(response.status)}.`);
  }
  const entries = parseIbantoolsSpecs(await response.text(), REGISTRY_OVERRIDES);
  writeFileSync(OUTPUT_FILE, renderIbanData(entries, DATA_SOURCE));
  console.log(`Wrote ${String(entries.length)} IBAN rules to ${OUTPUT_FILE}.`);
}

importIbanData().catch((error: unknown) => {
  console.error(error);
  process.exitCode = FAILURE_EXIT_CODE;
});
