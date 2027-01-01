import {resetDevelopmentWarnings} from '../../../lib/core/development-warning';
import {FpLocale} from '../../../lib/core/fp-locale';
import {resetFormPulseConfig, setFormPulseConfig} from '../../../lib/core/form-pulse-registry';
import {FpUrlProtocol} from '../../../lib/enums/fp-url-protocol';
import {fpLocaleUk} from '../../../lib/locales/uk/uk';
import {checkUrl, DEFAULT_URL_PROTOCOLS, type FpUrlError, type FpUrlErrorReason} from '../../../lib/validators/url/url';
import {URL_CASES} from '../../support/cases/url.cases';

describe('checkUrl', () => {
  beforeEach(() => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
  });

  afterEach(() => {
    resetFormPulseConfig();
    resetDevelopmentWarnings();
    vi.restoreAllMocks();
  });

  it.each(URL_CASES)('$description: reason is $reason', ({value, options, reason}) => {
    expect(checkUrl(value, options)?.reason ?? null).toBe(reason);
  });

  it.each([
    {reason: 'protocol', value: 'example.com', message: 'Start the address with https:// or http://.'},
    {reason: 'credentials', value: 'https://user@example.com', message: 'Remove the user name and password from the address.'},
    {reason: 'host', value: 'https://example', message: 'Check the site name, e.g. example.com.'},
    {reason: 'port', value: 'https://example.com:0', message: 'Enter a port from 1 to 65535.'},
    {reason: 'format', value: 'https://', message: 'Enter a web address, e.g. https://example.com.'}
  ])('reports an English message for $reason', ({value, message}) => {
    expect(checkUrl(value, {})?.message).toBe(message);
  });

  it('reports the accepted protocols', () => {
    expect(checkUrl('example.com', {})).toEqual({
      reason: 'protocol',
      protocols: DEFAULT_URL_PROTOCOLS,
      message: 'Start the address with https:// or http://.'
    });
  });

  it('lists every accepted protocol in the message', () => {
    const protocols = [FpUrlProtocol.Https, FpUrlProtocol.Ftp, FpUrlProtocol.Wss];
    expect(checkUrl('http://example.com', {protocols})?.message).toBe('Start the address with https://, ftp://, or wss://.');
  });

  it('warns once about an empty protocols list and accepts the default protocols', () => {
    expect(checkUrl('https://example.com', {protocols: []})).toBeNull();
    expect(checkUrl('ftp://example.com', {protocols: []})?.protocols).toEqual(DEFAULT_URL_PROTOCOLS);
    expect(console.warn).toHaveBeenCalledExactlyOnceWith('[FormPulse] fpUrl received no supported protocols, so it accepts the default protocols https and http.');
  });

  it('warns once about unsupported protocols and ignores them', () => {
    const requestedProtocols: string[] = [FpUrlProtocol.Https, 'javascript'];
    const protocols = requestedProtocols as FpUrlProtocol[];
    expect(checkUrl('javascript://example.com', {protocols})?.protocols).toEqual([FpUrlProtocol.Https]);
    expect(checkUrl('https://example.com', {protocols})).toBeNull();
    expect(console.warn).toHaveBeenCalledExactlyOnceWith('[FormPulse] fpUrl accepts only https, http, ftp, ftps, ws, wss, so it ignores javascript.');
  });

  it('accepts the default protocols when every protocol is unsupported', () => {
    const requestedProtocols: string[] = ['javascript'];
    expect(checkUrl('ftp://example.com', {protocols: requestedProtocols as FpUrlProtocol[]})?.protocols).toEqual(DEFAULT_URL_PROTOCOLS);
    expect(console.warn).toHaveBeenCalledWith('[FormPulse] fpUrl accepts only https, http, ftp, ftps, ws, wss, so it ignores javascript.');
    expect(console.warn).toHaveBeenLastCalledWith('[FormPulse] fpUrl received no supported protocols, so it accepts the default protocols https and http.');
  });

  it('lists a repeated protocol once', () => {
    const protocols = [FpUrlProtocol.Ftp, FpUrlProtocol.Ftp, FpUrlProtocol.Https];
    expect(checkUrl('http://example.com', {protocols})?.message).toBe('Start the address with ftp:// or https://.');
    expect(console.warn).not.toHaveBeenCalled();
  });

  it('uses the locale pack of the inline locale', () => {
    setFormPulseConfig({locales: [fpLocaleUk]});
    expect(checkUrl('example.com', {locale: FpLocale.Uk})?.message).toBe('Почніть адресу з https:// або http://.');
  });

  it('passes the reason to a message function', () => {
    expect(checkUrl('https://example.com:0', {message: ({reason}) => `Reason: ${reason}`})?.message).toBe('Reason: port');
  });

  it('types the error and its reason', () => {
    expectTypeOf<FpUrlError['reason']>().toEqualTypeOf<FpUrlErrorReason>();
    expectTypeOf<FpUrlError['protocols']>().toEqualTypeOf<readonly FpUrlProtocol[]>();
  });
});
