import {FpUrlProtocol} from '../../../lib/enums/fp-url-protocol';
import type {FpUrlErrorReason, FpUrlOptions} from '../../../lib/validators/url/url';

export type UrlCaseOptions = Pick<FpUrlOptions, 'allowIpAddress' | 'allowLocalhost' | 'protocols' | 'requireProtocol' | 'strict'>;

export interface UrlCase {
  readonly description: string;
  readonly value: string | number | null;
  readonly options: UrlCaseOptions;
  readonly reason: FpUrlErrorReason | null;
}

const UNSUPPORTED_NUMBER_VALUE = 2048;
const MAX_URL_LENGTH = 2048;
const MAX_LABEL_LENGTH = 63;
const MAX_HOST_LENGTH = 253;
const URL_START = 'https://example.com/';
const TOP_LEVEL_DOMAIN = '.com';
const DEFAULTS: UrlCaseOptions = {};
const WITHOUT_PROTOCOL: UrlCaseOptions = {requireProtocol: false};
const WITH_LOCALHOST: UrlCaseOptions = {allowLocalhost: true};
const WITH_IP_ADDRESS: UrlCaseOptions = {allowIpAddress: true};
const LONGEST_LABEL = 'a'.repeat(MAX_LABEL_LENGTH);
const HOST_START = `${['a', 'b', 'c'].map((letter) => letter.repeat(MAX_LABEL_LENGTH)).join('.')}.`;
const LONGEST_HOST = `${HOST_START}${'d'.repeat(MAX_HOST_LENGTH - HOST_START.length - TOP_LEVEL_DOMAIN.length)}${TOP_LEVEL_DOMAIN}`;

export const URL_CASES: readonly UrlCase[] = [
  {description: 'an empty value', value: '', options: DEFAULTS, reason: null},
  {description: 'null', value: null, options: DEFAULTS, reason: null},
  {description: 'a number instead of text', value: UNSUPPORTED_NUMBER_VALUE, options: DEFAULTS, reason: 'format'},
  {description: 'a blank value', value: '   ', options: DEFAULTS, reason: 'format'},
  {description: 'an https address', value: 'https://example.com', options: DEFAULTS, reason: null},
  {description: 'an http address', value: 'http://example.com', options: DEFAULTS, reason: null},
  {description: 'an address with a path, query and fragment', value: 'https://www.example.com/docs/page?lang=uk&sort=asc#top', options: DEFAULTS, reason: null},
  {description: 'an address with a trailing slash', value: 'https://example.com/', options: DEFAULTS, reason: null},
  {description: 'an address with a subdomain and a hyphen', value: 'https://api.my-site.example.co.uk', options: DEFAULTS, reason: null},
  {description: 'an address with a port', value: 'https://example.com:8443/path', options: DEFAULTS, reason: null},
  {description: 'the largest port', value: 'https://example.com:65535', options: DEFAULTS, reason: null},
  {description: 'an address in capital letters', value: 'HTTPS://EXAMPLE.COM/Path', options: DEFAULTS, reason: null},
  {description: 'an address with surrounding spaces', value: '  https://example.com  ', options: DEFAULTS, reason: null},
  {description: 'surrounding spaces in strict mode', value: ' https://example.com', options: {strict: true}, reason: 'format'},
  {description: 'a Cyrillic domain', value: 'https://приклад.укр', options: DEFAULTS, reason: null},
  {description: 'a Cyrillic path', value: 'https://uk.wikipedia.org/wiki/Київ', options: DEFAULTS, reason: null},
  {description: 'a punycode domain', value: 'https://xn--80aikifvh.xn--j1amh', options: DEFAULTS, reason: null},
  {description: 'a valid percent escape', value: 'https://example.com/a%20b', options: DEFAULTS, reason: null},
  {description: 'a label of 63 characters', value: `https://${LONGEST_LABEL}.com`, options: DEFAULTS, reason: null},
  {description: 'a host of 253 characters', value: `https://${LONGEST_HOST}`, options: DEFAULTS, reason: null},
  {description: 'an address of 2048 characters', value: URL_START + 'a'.repeat(MAX_URL_LENGTH - URL_START.length), options: DEFAULTS, reason: null},
  {description: 'an address of 2049 characters', value: URL_START + 'a'.repeat(MAX_URL_LENGTH - URL_START.length + 1), options: DEFAULTS, reason: 'format'},
  {description: 'an address without a scheme', value: 'example.com', options: DEFAULTS, reason: 'protocol'},
  {description: 'an address starting with www', value: 'www.example.com', options: DEFAULTS, reason: 'protocol'},
  {description: 'an address without a scheme when it is optional', value: 'www.example.com/path', options: WITHOUT_PROTOCOL, reason: null},
  {description: 'a host with a port without a scheme when it is optional', value: 'example.com:8080', options: WITHOUT_PROTOCOL, reason: null},
  {description: 'a host with a port without a scheme', value: 'example.com:8080', options: DEFAULTS, reason: 'protocol'},
  {description: 'an unaccepted scheme when the scheme is optional', value: 'ftp://example.com', options: WITHOUT_PROTOCOL, reason: 'protocol'},
  {description: 'a protocol-relative address', value: '//example.com', options: WITHOUT_PROTOCOL, reason: 'protocol'},
  {description: 'an ftp address by default', value: 'ftp://files.example.com', options: DEFAULTS, reason: 'protocol'},
  {description: 'an ftp address when ftp is accepted', value: 'ftp://files.example.com', options: {protocols: [FpUrlProtocol.Ftp]}, reason: null},
  {description: 'a WebSocket address when wss is accepted', value: 'wss://socket.example.com/live', options: {protocols: [FpUrlProtocol.Wss]}, reason: null},
  {description: 'an http address when only https is accepted', value: 'http://example.com', options: {protocols: [FpUrlProtocol.Https]}, reason: 'protocol'},
  {description: 'a javascript address', value: 'javascript:alert(1)', options: DEFAULTS, reason: 'protocol'},
  {description: 'a data address', value: 'data:text/plain;base64,SGVsbG8=', options: DEFAULTS, reason: 'protocol'},
  {description: 'a mailto address', value: 'mailto:name@example.com', options: DEFAULTS, reason: 'protocol'},
  {description: 'a file address', value: 'file:///etc/hosts', options: DEFAULTS, reason: 'protocol'},
  {description: 'a scheme with one slash', value: 'https:/example.com', options: DEFAULTS, reason: 'protocol'},
  {description: 'a scheme without slashes', value: 'https:example.com', options: DEFAULTS, reason: 'protocol'},
  {description: 'a user name before the host', value: 'https://user@example.com', options: DEFAULTS, reason: 'credentials'},
  {description: 'a user name and password before the host', value: 'https://user:secret@example.com', options: DEFAULTS, reason: 'credentials'},
  {description: 'a trusted name hiding another host', value: 'https://bank.example@evil.example', options: DEFAULTS, reason: 'credentials'},
  {description: 'a host without a top-level domain', value: 'https://example', options: DEFAULTS, reason: 'host'},
  {description: 'a one-letter top-level domain', value: 'https://example.c', options: DEFAULTS, reason: 'host'},
  {description: 'a numeric top-level domain', value: 'https://example.123', options: DEFAULTS, reason: 'host'},
  {description: 'a bare punycode top-level domain', value: 'https://example.xn--', options: DEFAULTS, reason: 'host'},
  {description: 'a label starting with a hyphen', value: 'https://-example.com', options: DEFAULTS, reason: 'host'},
  {description: 'a label ending with a hyphen', value: 'https://example-.com', options: DEFAULTS, reason: 'host'},
  {description: 'an underscore in the host', value: 'https://my_site.example.com', options: DEFAULTS, reason: 'host'},
  {description: 'a double dot in the host', value: 'https://example..com', options: DEFAULTS, reason: 'host'},
  {description: 'a trailing dot after the host', value: 'https://example.com.', options: DEFAULTS, reason: 'host'},
  {description: 'a label of 64 characters', value: `https://${LONGEST_LABEL}a.com`, options: DEFAULTS, reason: 'host'},
  {description: 'a host of 254 characters', value: `https://d${LONGEST_HOST.slice(1)}d`, options: DEFAULTS, reason: 'host'},
  {description: 'a single-number host', value: 'https://1', options: DEFAULTS, reason: 'host'},
  {description: 'localhost by default', value: 'http://localhost:4200', options: DEFAULTS, reason: 'host'},
  {description: 'localhost when it is allowed', value: 'http://localhost:4200/api', options: WITH_LOCALHOST, reason: null},
  {description: 'localhost without a scheme when both options allow it', value: 'localhost:4200', options: {allowLocalhost: true, requireProtocol: false}, reason: null},
  {description: 'an IPv4 address by default', value: 'http://192.168.0.1', options: DEFAULTS, reason: 'host'},
  {description: 'an IPv4 address when IP addresses are allowed', value: 'http://192.168.0.1:8080/admin', options: WITH_IP_ADDRESS, reason: null},
  {description: 'an IPv4 part above 255', value: 'http://192.168.0.256', options: WITH_IP_ADDRESS, reason: 'host'},
  {description: 'an IPv6 address by default', value: 'http://[::1]', options: DEFAULTS, reason: 'host'},
  {description: 'an IPv6 loopback address when IP addresses are allowed', value: 'http://[::1]:8080', options: WITH_IP_ADDRESS, reason: null},
  {description: 'a full IPv6 address', value: 'http://[2001:db8:85a3:0:0:8a2e:370:7334]/', options: WITH_IP_ADDRESS, reason: null},
  {description: 'a compressed IPv6 address', value: 'http://[2001:db8::7334]', options: WITH_IP_ADDRESS, reason: null},
  {description: 'the unspecified IPv6 address', value: 'http://[::]', options: WITH_IP_ADDRESS, reason: null},
  {description: 'an IPv6 address ending with IPv4', value: 'http://[::ffff:192.168.0.1]', options: WITH_IP_ADDRESS, reason: null},
  {description: 'a full IPv6 address ending with IPv4', value: 'http://[1:2:3:4:5:6:192.168.0.1]', options: WITH_IP_ADDRESS, reason: null},
  {description: 'an IPv6 address with two compressions', value: 'http://[1::2::3]', options: WITH_IP_ADDRESS, reason: 'host'},
  {description: 'an IPv6 address with too few groups', value: 'http://[1:2:3:4:5:6:7]', options: WITH_IP_ADDRESS, reason: 'host'},
  {description: 'an IPv6 address with too many groups', value: 'http://[1:2:3:4:5:6:7:8:9]', options: WITH_IP_ADDRESS, reason: 'host'},
  {description: 'a compressed IPv6 address with eight groups', value: 'http://[1:2:3:4::5:6:7:8]', options: WITH_IP_ADDRESS, reason: 'host'},
  {description: 'an IPv6 group of five digits', value: 'http://[12345::1]', options: WITH_IP_ADDRESS, reason: 'host'},
  {description: 'an IPv6 address with a broken IPv4 ending', value: 'http://[::ffff:192.168.0]', options: WITH_IP_ADDRESS, reason: 'host'},
  {description: 'an IPv4 part before an IPv6 compression', value: 'http://[1.2.3.4::1]', options: WITH_IP_ADDRESS, reason: 'host'},
  {description: 'an IPv6 address without a closing bracket', value: 'http://[::1', options: WITH_IP_ADDRESS, reason: 'host'},
  {description: 'an IPv6 address without brackets', value: 'http://::1', options: WITH_IP_ADDRESS, reason: 'format'},
  {description: 'port zero', value: 'https://example.com:0', options: DEFAULTS, reason: 'port'},
  {description: 'a port above 65535', value: 'https://example.com:65536', options: DEFAULTS, reason: 'port'},
  {description: 'an empty port', value: 'https://example.com:', options: DEFAULTS, reason: 'port'},
  {description: 'a port with letters', value: 'https://example.com:80a', options: DEFAULTS, reason: 'port'},
  {description: 'a scheme without a host', value: 'https://', options: DEFAULTS, reason: 'format'},
  {description: 'a scheme followed by a path only', value: 'https:///path', options: DEFAULTS, reason: 'format'},
  {description: 'a space inside the address', value: 'https://example.com/my page', options: DEFAULTS, reason: 'format'},
  {description: 'a space inside the host', value: 'https://exa mple.com', options: DEFAULTS, reason: 'format'},
  {description: 'a backslash', value: 'https:\\\\example.com', options: DEFAULTS, reason: 'format'},
  {description: 'angle brackets', value: 'https://example.com/<script>', options: DEFAULTS, reason: 'format'},
  {description: 'a broken percent escape', value: 'https://example.com/100%', options: DEFAULTS, reason: 'format'},
  {description: 'a line break', value: 'https://example.com/\npath', options: DEFAULTS, reason: 'format'},
  {description: 'an IPv4 part with a leading zero', value: 'http://010.0.0.1', options: WITH_IP_ADDRESS, reason: 'host'},
  {description: 'an IPv6 address ending with IPv4 with a leading zero', value: 'http://[::ffff:010.0.0.1]', options: WITH_IP_ADDRESS, reason: 'host'},
  {description: 'an IPv6 address compressed at the end', value: 'http://[1:2:3:4:5:6:7::]', options: WITH_IP_ADDRESS, reason: null},
  {description: 'a compressed IPv6 address with eight other groups', value: 'http://[1::2:3:4:5:6:7:8]', options: WITH_IP_ADDRESS, reason: 'host'},
  {description: 'an IPv6 address of colons only', value: 'http://[:::]', options: WITH_IP_ADDRESS, reason: 'host'},
  {description: 'an IPv6 address with a zone', value: 'http://[fe80::1%25eth0]', options: WITH_IP_ADDRESS, reason: 'host'},
  {description: 'empty IPv6 brackets', value: 'http://[]', options: WITH_IP_ADDRESS, reason: 'host'},
  {description: 'an IPv6 address hiding another host', value: 'https://[::1]@evil.com', options: WITH_IP_ADDRESS, reason: 'credentials'},
  {description: 'a broken percent escape in the query', value: 'https://example.com/?q=%zz', options: DEFAULTS, reason: 'format'},
  {description: 'a trailing percent sign in the fragment', value: 'https://example.com/#top%', options: DEFAULTS, reason: 'format'},
  {description: 'localhost in capital letters when it is allowed', value: 'https://LOCALHOST', options: WITH_LOCALHOST, reason: null},
  {description: 'localhost without a scheme when only the scheme is optional', value: 'localhost:4200', options: WITHOUT_PROTOCOL, reason: 'host'},
  {description: 'an IPv4 address with a port without a scheme', value: '192.168.0.1:80', options: {allowIpAddress: true, requireProtocol: false}, reason: null},
  {description: 'an IPv6 address with a port without a scheme', value: '[::1]:80', options: {allowIpAddress: true, requireProtocol: false}, reason: null},
  {description: 'a phone address when the scheme is optional', value: 'tel:123', options: WITHOUT_PROTOCOL, reason: 'host'},
  {description: 'a Devanagari top-level domain', value: 'https://example.भारत', options: DEFAULTS, reason: null},
  {description: 'a right-to-left override character', value: 'https://example.com/\u202Epath', options: DEFAULTS, reason: 'format'},
  {description: 'a zero-width space', value: 'https://exam\u200Bple.com', options: DEFAULTS, reason: 'format'},
  {description: 'a lone surrogate', value: 'https://example.com/\uD800', options: DEFAULTS, reason: 'format'},
  {description: 'a host that changes under NFKC normalization', value: 'https://ex\u2460.com', options: DEFAULTS, reason: 'host'},
  {description: 'a label starting with a combining mark', value: 'https://\u0301example.com', options: DEFAULTS, reason: 'host'}
];
