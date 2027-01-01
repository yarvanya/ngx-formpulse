import type {ApiRow} from '../../validator-page/api-table';
import type {ReferenceColumn, ReferenceRow} from '../../validator-page/reference-table';

export interface StandardLink {
  readonly name: string;
  readonly url: string;
  readonly topic: string;
}

export const URL_IMPORT_REACTIVE = [
  'import {FormControl} from \'@angular/forms\';',
  'import {FpUrlProtocol, fpUrl} from \'ngx-formpulse\';',
  '',
  'const website = new FormControl(\'\', [fpUrl()]);',
  'const secureLink = new FormControl(\'\', [fpUrl({protocols: [FpUrlProtocol.Https]})]);',
  'const homePage = new FormControl(\'\', [fpUrl({requireProtocol: false})]);'
].join('\n');

export const URL_IMPORT_SIGNALS = [
  'import {form} from \'@angular/forms/signals\';',
  'import {fpUrl} from \'ngx-formpulse/signals\';',
  '',
  'const profileForm = form(model, (path) => {',
  '  fpUrl(path.website);',
  '  fpUrl(path.callbackUrl, () => ({allowLocalhost: isDevelopment()}));',
  '});'
].join('\n');

export const URL_ERROR_EXAMPLE = [
  'control.errors?.fpUrl',
  '',
  '{',
  '  reason: \'protocol\',',
  '  protocols: [\'https\', \'http\'],',
  '  message: \'Start the address with https:// or http://.\'',
  '}'
].join('\n');

export const URL_REACTIVE_SIGNATURE = 'fpUrl(validator_options?: FpUrlOptions): ValidatorFn';

export const URL_SIGNAL_SIGNATURE = [
  'fpUrl(',
  '  schema_path: SchemaPath<string | null | undefined>,',
  '  validator_options?: FpUrlOptions | (() => FpUrlOptions)',
  '): void'
].join('\n');

export const URL_PARAMETER_ROWS: readonly ApiRow[] = [
  {name: 'schema_path', type: 'SchemaPath', required: 'Signal Forms only', defaultValue: '—', description: 'Field to validate.'},
  {name: 'validator_options', type: 'FpUrlOptions', required: 'No', defaultValue: '{}', description: 'Protocols, scheme requirement, localhost and IP hosts, strict matching, locale and custom message. In Signal Forms it can also be a function returning them, read on every validation.'}
];

export const URL_OPTION_ROWS: readonly ApiRow[] = [
  {name: 'protocols', type: 'readonly FpUrlProtocol[]', required: 'No', defaultValue: '[Https, Http]', description: 'Accepted schemes, in the order the message lists them. An empty list means the default and warns in development.'},
  {name: 'requireProtocol', type: 'boolean', required: 'No', defaultValue: 'true', description: 'Require the scheme. With false, example.com is valid; an address with a scheme still needs an accepted one.'},
  {name: 'allowLocalhost', type: 'boolean', required: 'No', defaultValue: 'false', description: 'Accept localhost as the host, for example for callback addresses in development.'},
  {name: 'allowIpAddress', type: 'boolean', required: 'No', defaultValue: 'false', description: 'Accept an IPv4 address or an IPv6 address in brackets as the host.'},
  {name: 'strict', type: 'boolean', required: 'No', defaultValue: 'false', description: 'Check the value exactly as entered; by default surrounding spaces are ignored.'},
  {name: 'locale', type: 'FpLocale', required: 'No', defaultValue: 'global locale', description: 'Message language for this validator only.'},
  {name: 'message', type: 'FpMessage<FpUrlError>', required: 'No', defaultValue: 'built-in', description: 'Custom message: text or a function of the error, for example of its reason.'}
];

export const URL_ERROR_ROWS: readonly ApiRow[] = [
  {name: 'reason', type: 'FpUrlErrorReason', required: 'Always', defaultValue: '—', description: 'The first check the value failed.'},
  {name: 'protocols', type: 'readonly FpUrlProtocol[]', required: 'Always', defaultValue: '—', description: 'The accepted protocols, for the message.'},
  {name: 'message', type: 'string', required: 'Always', defaultValue: '—', description: 'Resolved, localized message for the reason.'}
];

export const URL_REASON_ROWS: readonly ApiRow[] = [
  {name: '\'format\'', type: 'checked first', required: 'Always', defaultValue: '—', description: 'A space, a control character or one of < > " ` { } | \\ ^, more than 2048 characters, or a value that is not text.'},
  {name: '\'protocol\'', type: 'then', required: 'Always', defaultValue: '—', description: 'The scheme is missing (while required), is not followed by ://, or is not one of the accepted protocols.'},
  {name: '\'credentials\'', type: 'then', required: 'Always', defaultValue: '—', description: 'A user name or password stands before the host.'},
  {name: '\'host\'', type: 'then', required: 'Always', defaultValue: '—', description: 'The site name is not a valid domain, or is localhost or an IP address that is not allowed. A missing site name is format.'},
  {name: '\'port\'', type: 'then', required: 'Always', defaultValue: '—', description: 'The port is not a number from 1 to 65535.'},
  {name: '\'format\'', type: 'checked last', required: 'Always', defaultValue: '—', description: 'A % in the path, query or fragment does not start an escape of two hexadecimal digits.'}
];

export const URL_PROTOCOL_ROWS: readonly ApiRow[] = [
  {name: 'FpUrlProtocol.Https', type: '\'https\'', required: 'Default', defaultValue: '—', description: 'Secure web page.'},
  {name: 'FpUrlProtocol.Http', type: '\'http\'', required: 'Default', defaultValue: '—', description: 'Web page without encryption.'},
  {name: 'FpUrlProtocol.Ftp', type: '\'ftp\'', required: 'On request', defaultValue: '—', description: 'File server.'},
  {name: 'FpUrlProtocol.Ftps', type: '\'ftps\'', required: 'On request', defaultValue: '—', description: 'File server with encryption.'},
  {name: 'FpUrlProtocol.Ws', type: '\'ws\'', required: 'On request', defaultValue: '—', description: 'WebSocket.'},
  {name: 'FpUrlProtocol.Wss', type: '\'wss\'', required: 'On request', defaultValue: '—', description: 'WebSocket with encryption.'}
];

export const URL_IMPORT_ROWS: readonly ApiRow[] = [
  {name: 'fpUrl', type: 'ngx-formpulse', required: 'Reactive Forms', defaultValue: '—', description: 'Validator factory returning a ValidatorFn.'},
  {name: 'fpUrl', type: 'ngx-formpulse/signals', required: 'Signal Forms', defaultValue: '—', description: 'Schema rule applied with validate() inside form().'},
  {name: 'FpUrlProtocol', type: 'ngx-formpulse', required: 'Optional', defaultValue: '—', description: 'Value set of the accepted schemes.'},
  {name: 'FpUrlOptions', type: 'ngx-formpulse', required: 'Both', defaultValue: '—', description: 'Options type.'},
  {name: 'FpUrlError', type: 'ngx-formpulse', required: 'Both', defaultValue: '—', description: 'Error type.'},
  {name: 'FpUrlErrorReason', type: 'ngx-formpulse', required: 'Both', defaultValue: '—', description: 'Union of the failure reasons.'}
];

export const URL_RULES = [
  'Empty values (\'\', null, undefined) are valid. A value of spaces only and a value that is not a string are invalid.',
  'Tolerant by default: surrounding whitespace is ignored; strict: true checks the value exactly as entered. Letter case of the scheme and the site name never matters. The control value is never modified.',
  'The address has at most 2048 characters.',
  'Scheme: one of protocols (https and http by default), followed by ://. javascript:, data:, mailto:, file: and any other scheme are invalid.',
  'With requireProtocol: false an address without a scheme (example.com, www.example.com/path) is valid. //example.com is always invalid.',
  'No user name or password before the site name: https://bank.example@evil.example opens evil.example.',
  'Site name: at least two labels separated by dots, at most 253 characters; a label has 1–63 letters of any script, digits or hyphens and does not start or end with a hyphen; no underscores, no dot at the end. The last label has at least 2 letters or is a punycode label such as xn--j1amh.',
  'localhost is valid only with allowLocalhost: true; an IPv4 address or an IPv6 address in brackets only with allowIpAddress: true.',
  'Port: optional, a number from 1 to 65535.',
  'Path, query and fragment: any characters except spaces, control characters and < > " ` { } | \\ ^; a % starts an escape of two hexadecimal digits. Cyrillic and other scripts are valid.',
  'Format, not existence: no DNS lookup, no request to the address, no safe-browsing check.'
];

export const URL_MESSAGE_FORMS = [
  'import {fpUrl} from \'ngx-formpulse\';',
  '',
  'fpUrl({message: \'Check the link.\'});',
  'fpUrl({',
  '  message: ({reason}) => reason === \'protocol\' ? \'Start the link with https://.\' : \'Check the link.\'',
  '});'
].join('\n');

export const COMPARISON_COLUMNS: readonly ReferenceColumn[] = [
  {key: 'rule', header: 'Rule', isCode: false},
  {key: 'html', header: 'HTML type=url', isCode: false},
  {key: 'zod', header: 'Zod z.url()', isCode: false},
  {key: 'validatorJs', header: 'validator.js isURL', isCode: false},
  {key: 'yup', header: 'Yup url()', isCode: false},
  {key: 'formPulse', header: 'fpUrl', isCode: false}
];

export const COMPARISON_ROWS: readonly ReferenceRow[] = [
  {rule: 'Schemes', html: 'Any', zod: 'Any', validatorJs: 'http, https, ftp', yup: 'http, https, ftp', formPulse: 'https, http; option'},
  {rule: 'javascript:alert(1)', html: 'Valid', zod: 'Valid', validatorJs: 'Invalid', yup: 'Invalid', formPulse: 'Always invalid'},
  {rule: 'Scheme required', html: 'Yes', zod: 'Yes', validatorJs: 'No', yup: 'No, but // is', formPulse: 'Yes; option'},
  {rule: 'http://localhost', html: 'Valid', zod: 'Valid', validatorJs: 'Depends on options', yup: 'Invalid', formPulse: 'Invalid; option'},
  {rule: 'IP address as the host', html: 'Valid', zod: 'Valid', validatorJs: 'Valid', yup: 'IPv4 only', formPulse: 'Invalid; option'},
  {rule: 'user:password@ before the host', html: 'Parsed with a validation error', zod: 'Valid', validatorJs: 'Valid', yup: 'Valid', formPulse: 'Always invalid'},
  {rule: '//example.com', html: 'Invalid', zod: 'Invalid', validatorJs: 'Invalid', yup: 'Valid', formPulse: 'Invalid'},
  {rule: 'Length limit', html: 'No', zod: 'No', validatorJs: '2084', yup: 'No', formPulse: '2048'},
  {rule: 'Reason of failure', html: 'No', zod: 'No', validatorJs: 'No', yup: 'No', formPulse: 'reason and message'}
];

export const URL_STANDARDS: readonly StandardLink[] = [
  {name: 'WHATWG URL Standard', url: 'https://url.spec.whatwg.org/#valid-url-string', topic: 'valid URL strings and validation errors'},
  {name: 'WHATWG HTML: URL state', url: 'https://html.spec.whatwg.org/multipage/input.html#url-state-(type=url)', topic: 'how the browser checks type=url'},
  {name: 'RFC 3986', url: 'https://www.rfc-editor.org/rfc/rfc3986', topic: 'parts of an address and % escapes'},
  {name: 'RFC 1035', url: 'https://www.rfc-editor.org/rfc/rfc1035#section-2.3.1', topic: 'domain labels'},
  {name: 'RFC 5890', url: 'https://www.rfc-editor.org/rfc/rfc5890', topic: 'international domains and punycode'},
  {name: 'Sitemaps protocol', url: 'https://www.sitemaps.org/protocol.html', topic: 'address of at most 2048 characters'}
];

export const CREDENTIALS_NOTE = [
  'https://bank.example@evil.example shows bank.example to the reader, but the browser opens evil.example:',
  'everything before @ is a user name. This is a known phishing trick, and the URL Standard treats credentials in an',
  'address as a validation error, so fpUrl never accepts them.'
].join(' ');
