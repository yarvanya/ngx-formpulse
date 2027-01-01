import {writeFileSync} from 'node:fs';
import {type CommonPasswordsDataSource, parseCommonPasswords, renderCommonPasswordsData} from '../lib/common-passwords-data/common-passwords-data-renderer';

const SOURCE_COMMIT = 'c205c36a445bff37f8e58a9ec829105cd4975c58';
const SOURCE_FILE = 'Passwords/Common-Credentials/xato-net-10-million-passwords-1000.txt';
const OUTPUT_FILE = 'projects/ngx-formpulse/lib/common-passwords/common-passwords.data.ts';
const FAILURE_EXIT_CODE = 1;
const RETRIEVED_ON = '2027-01-01';

const DATA_SOURCE: CommonPasswordsDataSource = {
  name: 'SecLists',
  url: 'https://github.com/danielmiessler/SecLists',
  file: SOURCE_FILE,
  commit: SOURCE_COMMIT,
  license: 'MIT',
  retrievedOn: RETRIEVED_ON
};

async function importCommonPasswords(): Promise<void> {
  const response = await fetch(`https://raw.githubusercontent.com/danielmiessler/SecLists/${SOURCE_COMMIT}/${SOURCE_FILE}`);
  if (!response.ok) {
    throw new Error(`Download failed with status ${String(response.status)}.`);
  }
  const passwords = parseCommonPasswords(await response.text());
  writeFileSync(OUTPUT_FILE, renderCommonPasswordsData(passwords, DATA_SOURCE));
  console.log(`Wrote ${String(passwords.length)} common passwords to ${OUTPUT_FILE}.`);
}

importCommonPasswords().catch((error: unknown) => {
  console.error(error);
  process.exitCode = FAILURE_EXIT_CODE;
});
