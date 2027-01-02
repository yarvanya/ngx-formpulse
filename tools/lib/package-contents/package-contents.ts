export const REQUIRED_PACKAGE_FILES: readonly string[] = [
  'package.json',
  'README.md',
  'LICENSE',
  'NOTICE',
  'third-party-licenses/apache-2.0-LICENSE.txt',
  'third-party-licenses/credit-card-type-LICENSE.txt',
  'third-party-licenses/ibantools-LICENSE.txt',
  'third-party-licenses/seclists-LICENSE.txt'
];

export function listMissingPackageFiles(existing_files: ReadonlySet<string>, required_files: readonly string[] = REQUIRED_PACKAGE_FILES): string[] {
  return required_files.filter((required_file) => !existing_files.has(required_file));
}
