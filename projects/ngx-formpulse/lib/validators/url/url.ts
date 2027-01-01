import {warnOnceInDevelopment} from '../../core/development-warning';
import {isBlankText, isEmptyValue} from '../../core/empty-value';
import type {FpError, FpErrorParameters} from '../../core/fp-error';
import type {FpBaseOptions} from '../../core/fp-options';
import {resolveMessage} from '../../core/message-resolver';
import {normalizeWhitespace} from '../../core/normalize';
import type {FpUrlProtocol} from '../../enums/fp-url-protocol';
import {isString} from '../../utilities/core.utility';

/**
 * Reason of an {@link FpUrlError}: the first check the value failed.
 *
 * - `protocol`: the scheme is missing (while required) or is not one of the accepted protocols.
 * - `credentials`: a user name or password stands before the host (`user:password@`).
 * - `host`: the site name is not a valid domain, or is `localhost` or an IP address that is not allowed.
 * - `port`: the port is not a number from 1 to 65535.
 * - `format`: anything else, such as a space or a forbidden character, a broken `%` escape, a missing site name or
 *   more than 2048 characters.
 *
 * @example
 * ```ts
 * const reason: FpUrlErrorReason = 'protocol';
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpurl
 */
export type FpUrlErrorReason = 'credentials' | 'format' | 'host' | 'port' | 'protocol';

/**
 * Error of {@link fpUrl}, reported under `errors.fpUrl`.
 *
 * - `reason`: the first failed check, see {@link FpUrlErrorReason}.
 * - `protocols`: the accepted protocols, in the order of the options.
 * - `message`: the resolved, localized message.
 *
 * @example
 * ```ts
 * const urlError: FpUrlError | undefined = control.errors?.['fpUrl'];
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpurl
 */
export type FpUrlError = FpError<{reason: FpUrlErrorReason; protocols: readonly FpUrlProtocol[]}>;

/**
 * Options of {@link fpUrl}.
 *
 * - `locale`: message locale for this validator only.
 * - `message`: custom message (string or function of the error).
 * - `strict`: check the value exactly as entered; by default surrounding whitespace is ignored.
 * - `protocols`: accepted schemes; `[FpUrlProtocol.Https, FpUrlProtocol.Http]` by default.
 * - `requireProtocol`: require the scheme (`https://`); `true` by default. With `false`, `example.com` is valid.
 * - `allowLocalhost`: accept `localhost` as the host; `false` by default.
 * - `allowIpAddress`: accept an IPv4 address or an IPv6 address in brackets as the host; `false` by default.
 *
 * @example
 * ```ts
 * fpUrl({protocols: [FpUrlProtocol.Https], requireProtocol: false});
 * ```
 *
 * @see https://github.com/yarvanya/ngx-formpulse#fpurl
 */
export interface FpUrlOptions extends FpBaseOptions<FpUrlError> {
  readonly strict?: boolean;
  readonly protocols?: readonly FpUrlProtocol[];
  readonly requireProtocol?: boolean;
  readonly allowLocalhost?: boolean;
  readonly allowIpAddress?: boolean;
}

export const URL_VALIDATOR_KEY = 'fpUrl';

export const DEFAULT_URL_PROTOCOLS: readonly FpUrlProtocol[] = ['https', 'http'];

const MAX_URL_LENGTH = 2048;
const MAX_HOST_LENGTH = 253;
const MAX_LABEL_LENGTH = 63;
const MIN_LABEL_COUNT = 2;
const MAX_PORT = 65_535;
const IPV6_GROUP_COUNT = 8;
const IPV4_ENDING_GROUP_COUNT = 2;
const SCHEME_SEPARATOR = '://';
const PROTOCOL_RELATIVE_START = '//';
const CREDENTIALS_SEPARATOR = '@';
const PORT_SEPARATOR = ':';
const LABEL_SEPARATOR = '.';
const HYPHEN = '-';
const IPV6_START = '[';
const IPV6_END = ']';
const IPV6_COMPRESSION = '::';
const LOCALHOST = 'localhost';
const SUPPORTED_PROTOCOLS: readonly FpUrlProtocol[] = ['https', 'http', 'ftp', 'ftps', 'ws', 'wss'];
const UNICODE_NORMALIZATION = 'NFKC';
const FORBIDDEN_CHARACTERS = /[\s\p{Cc}\p{Cf}\p{Cs}<>"`{}|\\^]/u;
const SCHEME_PREFIX = /^[a-z][a-z\d+.-]*:/i;
const DIGIT_START = /^\d/;
const PATH_START = /[/?#]/;
const BROKEN_ESCAPE = /%(?![\da-f]{2})/i;
const LABEL_PATTERN = /^[\p{L}\p{N}][\p{L}\p{M}\p{N}-]*$/u;
const TOP_LEVEL_DOMAIN_PATTERN = /^(?:\p{L}[\p{L}\p{M}]+|xn--[a-z\d-]+)$/iu;
const IPV4_PATTERN = /^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;
const IPV6_GROUP_PATTERN = /^[\da-f]{1,4}$/i;
const PORT_PATTERN = /^\d{1,5}$/;

interface UrlParts {
  readonly authority: string;
  readonly path: string;
}

type UrlCheck = FpUrlErrorReason | UrlParts;

function splitAuthority(address_rest: string): UrlParts {
  const pathIndex = address_rest.search(PATH_START);
  return pathIndex === -1
    ? {authority: address_rest, path: ''}
    : {authority: address_rest.slice(0, pathIndex), path: address_rest.slice(pathIndex)};
}

function readScheme(address_text: string, protocols: readonly FpUrlProtocol[], validator_options: FpUrlOptions): UrlCheck {
  const schemeMatch = SCHEME_PREFIX.exec(address_text);
  if (schemeMatch !== null && !DIGIT_START.test(address_text.slice(schemeMatch[0].length))) {
    const scheme = schemeMatch[0].slice(0, -1).toLowerCase();
    const hasAuthority = address_text.startsWith(SCHEME_SEPARATOR, scheme.length);
    if (!hasAuthority || !protocols.some((protocol) => protocol === scheme)) {
      return 'protocol';
    }
    return splitAuthority(address_text.slice(scheme.length + SCHEME_SEPARATOR.length));
  }
  if (address_text.startsWith(PROTOCOL_RELATIVE_START) || (validator_options.requireProtocol ?? true)) {
    return 'protocol';
  }
  return splitAuthority(address_text);
}

function isValidLabel(label: string): boolean {
  return label.length <= MAX_LABEL_LENGTH
    && LABEL_PATTERN.test(label)
    && !label.endsWith(HYPHEN);
}

function isValidDomain(host: string): boolean {
  const labels = host.split(LABEL_SEPARATOR);
  return host.length <= MAX_HOST_LENGTH
    && host === host.normalize(UNICODE_NORMALIZATION)
    && labels.length >= MIN_LABEL_COUNT
    && labels.every((label) => isValidLabel(label))
    && TOP_LEVEL_DOMAIN_PATTERN.test(host.slice(host.lastIndexOf(LABEL_SEPARATOR) + 1));
}

function isIpv4Address(host: string): boolean {
  return IPV4_PATTERN.test(host);
}

function countIpv6Groups(address_part: string): number | null {
  if (address_part === '') {
    return 0;
  }
  const groups = address_part.split(PORT_SEPARATOR);
  const lastGroup = address_part.slice(address_part.lastIndexOf(PORT_SEPARATOR) + 1);
  const hasIpv4Ending = lastGroup.includes(LABEL_SEPARATOR);
  if (hasIpv4Ending && !isIpv4Address(lastGroup)) {
    return null;
  }
  const hexGroups = hasIpv4Ending ? groups.slice(0, -1) : groups;
  if (!hexGroups.every((group) => IPV6_GROUP_PATTERN.test(group))) {
    return null;
  }
  return hexGroups.length + (hasIpv4Ending ? IPV4_ENDING_GROUP_COUNT : 0);
}

function isIpv6Address(address: string): boolean {
  const compressionIndex = address.indexOf(IPV6_COMPRESSION);
  if (compressionIndex === -1) {
    return countIpv6Groups(address) === IPV6_GROUP_COUNT;
  }
  const head = address.slice(0, compressionIndex);
  const tail = address.slice(compressionIndex + IPV6_COMPRESSION.length);
  const headCount = head.includes(LABEL_SEPARATOR) ? null : countIpv6Groups(head);
  const tailCount = tail.includes(IPV6_COMPRESSION) ? null : countIpv6Groups(tail);
  return headCount !== null && tailCount !== null && headCount + tailCount < IPV6_GROUP_COUNT;
}

function isAllowedHost(host: string, validator_options: FpUrlOptions): boolean {
  const lowerCaseHost = host.toLowerCase();
  if (lowerCaseHost === LOCALHOST) {
    return validator_options.allowLocalhost ?? false;
  }
  if (lowerCaseHost.startsWith(IPV6_START)) {
    return (validator_options.allowIpAddress ?? false)
      && lowerCaseHost.endsWith(IPV6_END)
      && isIpv6Address(lowerCaseHost.slice(1, -1));
  }
  if (isIpv4Address(lowerCaseHost)) {
    return validator_options.allowIpAddress ?? false;
  }
  return isValidDomain(lowerCaseHost);
}

function splitPort(authority: string): readonly [string, string | null] {
  const ipv6EndIndex = authority.startsWith(IPV6_START) ? authority.indexOf(IPV6_END) : -1;
  const portIndex = authority.indexOf(PORT_SEPARATOR, ipv6EndIndex + 1);
  return portIndex === -1 ? [authority, null] : [authority.slice(0, portIndex), authority.slice(portIndex + 1)];
}

function isValidPort(port: string): boolean {
  const portNumber = Number(port);
  return PORT_PATTERN.test(port) && portNumber >= 1 && portNumber <= MAX_PORT;
}

function checkAuthority(url_parts: UrlParts, validator_options: FpUrlOptions): FpUrlErrorReason | null {
  if (url_parts.authority.includes(CREDENTIALS_SEPARATOR)) {
    return 'credentials';
  }
  const [host, port] = splitPort(url_parts.authority);
  if (host === '') {
    return 'format';
  }
  if (!isAllowedHost(host, validator_options)) {
    return 'host';
  }
  if (port !== null && !isValidPort(port)) {
    return 'port';
  }
  return BROKEN_ESCAPE.test(url_parts.path) ? 'format' : null;
}

function findUrlFailure(control_value: unknown, protocols: readonly FpUrlProtocol[], validator_options: FpUrlOptions): FpUrlErrorReason | null {
  if (isBlankText(control_value) || !isString(control_value)) {
    return 'format';
  }
  const addressText = normalizeWhitespace(control_value, validator_options.strict ?? false);
  if (addressText.length > MAX_URL_LENGTH || FORBIDDEN_CHARACTERS.test(addressText)) {
    return 'format';
  }
  const urlCheck = readScheme(addressText, protocols, validator_options);
  return isString(urlCheck) ? urlCheck : checkAuthority(urlCheck, validator_options);
}

function readProtocols(validator_options: FpUrlOptions): readonly FpUrlProtocol[] {
  const requestedProtocols = [...new Set(validator_options.protocols ?? DEFAULT_URL_PROTOCOLS)];
  const protocols = requestedProtocols.filter((protocol) => SUPPORTED_PROTOCOLS.includes(protocol));
  const ignoredProtocols = requestedProtocols.filter((protocol) => !SUPPORTED_PROTOCOLS.includes(protocol));
  if (ignoredProtocols.length > 0) {
    warnOnceInDevelopment(`fpUrl accepts only ${SUPPORTED_PROTOCOLS.join(', ')}, so it ignores ${ignoredProtocols.join(', ')}.`);
  }
  if (protocols.length > 0) {
    return protocols;
  }
  warnOnceInDevelopment('fpUrl received no supported protocols, so it accepts the default protocols https and http.');
  return DEFAULT_URL_PROTOCOLS;
}

function formatEnglishMessage(error_parameters: FpErrorParameters<FpUrlError>): string {
  switch (error_parameters.reason) {
    case 'protocol': {
      const protocolList = new Intl.ListFormat('en', {type: 'disjunction'}).format(error_parameters.protocols.map((protocol) => `${protocol}${SCHEME_SEPARATOR}`));
      return `Start the address with ${protocolList}.`;
    }
    case 'credentials': {
      return 'Remove the user name and password from the address.';
    }
    case 'host': {
      return 'Check the site name, e.g. example.com.';
    }
    case 'port': {
      return 'Enter a port from 1 to 65535.';
    }
    case 'format': {
      return 'Enter a web address, e.g. https://example.com.';
    }
  }
}

export function checkUrl(control_value: unknown, validator_options: FpUrlOptions): FpUrlError | null {
  if (isEmptyValue(control_value)) {
    return null;
  }
  const protocols = readProtocols(validator_options);
  const reason = findUrlFailure(control_value, protocols, validator_options);
  if (reason === null) {
    return null;
  }
  const errorParameters = {reason, protocols};
  const message = resolveMessage({
    validatorKey: URL_VALIDATOR_KEY,
    englishMessage: formatEnglishMessage,
    errorParameters,
    inlineLocale: validator_options.locale,
    inlineMessage: validator_options.message
  });
  return {...errorParameters, message};
}
