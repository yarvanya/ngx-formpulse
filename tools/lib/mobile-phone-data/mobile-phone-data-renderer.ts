import type {MobilePhoneEntry} from './phone-metadata-parser';

export interface MobilePhoneDataSource {
  readonly name: string;
  readonly url: string;
  readonly file: string;
  readonly commit: string;
  readonly license: string;
  readonly retrievedOn: string;
}

const LINE_BREAK = '\n';

function quote(text: string): string {
  return `'${text.replaceAll('\\', '\\\\').replaceAll('\'', '\\\'')}'`;
}

export function toRuleName(country: string): string {
  return `fpMobilePhone${country.charAt(0)}${country.slice(1).toLowerCase()}`;
}

function renderDocumentation(description: string, example: string): string {
  return [
    '/**',
    ` * ${description}`,
    ' *',
    ' * @example',
    ' * ```ts',
    ` * ${example}`,
    ' * ```',
    ' */'
  ].join(LINE_BREAK);
}

function renderRule(entry: MobilePhoneEntry): string {
  const ruleName = toRuleName(entry.country);
  const lengths = entry.lengths.map((length) => String(length)).join(', ');
  const declaration = [
    `export const ${ruleName}: FpMobilePhoneRule = {`,
    `country: ${quote(entry.country)} as FpCountry, `,
    `callingCode: ${quote(entry.callingCode)}, `,
    `nationalPrefix: ${quote(entry.nationalPrefix)}, `,
    `pattern: /^(?:${entry.pattern})$/, `,
    `lengths: [${lengths}], `,
    `example: ${quote(entry.example)}`,
    '};'
  ].join('');
  const documentation = renderDocumentation(
    `Mobile-number rule of ${entry.country} (+${entry.callingCode}) for fpMobilePhone, generated from Google libphonenumber.`,
    `fpMobilePhone(${ruleName});`
  );
  return [documentation, declaration, ''].join(LINE_BREAK);
}

export function renderMobilePhoneData(entries: readonly MobilePhoneEntry[], data_source: MobilePhoneDataSource): string {
  return [
    'import type {FpCountry, FpMobilePhoneRule} from \'ngx-formpulse\';',
    '',
    'export const MOBILE_PHONE_DATA_SOURCE = {',
    `  name: ${quote(data_source.name)},`,
    `  url: ${quote(data_source.url)},`,
    `  file: ${quote(data_source.file)},`,
    `  commit: ${quote(data_source.commit)},`,
    `  license: ${quote(data_source.license)},`,
    `  retrievedOn: ${quote(data_source.retrievedOn)}`,
    '} as const;',
    '',
    ...entries.map((entry) => renderRule(entry)),
    renderDocumentation('Mobile-number rules of every country for fpMobilePhone (about 9 KB gzip); prefer the rules of the countries you serve.', 'fpMobilePhone(fpMobilePhoneAll);'),
    'export const fpMobilePhoneAll: readonly FpMobilePhoneRule[] = [',
    entries.map((entry) => `  ${toRuleName(entry.country)}`).join(`,${LINE_BREAK}`),
    '];',
    ''
  ].join(LINE_BREAK);
}
