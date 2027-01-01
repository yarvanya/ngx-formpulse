export interface CommonPasswordsDataSource {
  readonly name: string;
  readonly url: string;
  readonly file: string;
  readonly commit: string;
  readonly license: string;
  readonly retrievedOn: string;
}

const LINE_BREAK = '\n';
const LINE_PATTERN = /\r?\n/;

function quote(text: string): string {
  return `'${text.replaceAll('\\', '\\\\').replaceAll('\'', '\\\'')}'`;
}

export function parseCommonPasswords(list_text: string): string[] {
  return [...new Set(list_text.split(LINE_PATTERN).filter((password) => password.trim() !== ''))];
}

export function renderCommonPasswordsData(passwords: readonly string[], data_source: CommonPasswordsDataSource): string {
  return [
    'export const COMMON_PASSWORDS_DATA_SOURCE = {',
    `  name: ${quote(data_source.name)},`,
    `  url: ${quote(data_source.url)},`,
    `  file: ${quote(data_source.file)},`,
    `  commit: ${quote(data_source.commit)},`,
    `  license: ${quote(data_source.license)},`,
    `  retrievedOn: ${quote(data_source.retrievedOn)}`,
    '} as const;',
    '',
    '/**',
    ` * The ${String(passwords.length)} most common passwords, from ${data_source.name} (${data_source.license}), for the`,
    ' * `forbiddenPasswords` option of fpPassword. Bundled only when imported.',
    ' *',
    ' * @example',
    ' * ```ts',
    ' * fpPassword({forbiddenPasswords: fpCommonPasswords});',
    ' * fpPassword({forbiddenPasswords: [...fpCommonPasswords, \'acme2027\']});',
    ' * ```',
    ' *',
    ' * @see https://github.com/yarvanya/ngx-formpulse#fppassword',
    ' */',
    'export const fpCommonPasswords: readonly string[] = [',
    passwords.map((password) => `  ${quote(password)}`).join(`,${LINE_BREAK}`),
    '];',
    ''
  ].join(LINE_BREAK);
}
