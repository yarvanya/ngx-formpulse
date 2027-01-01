import {type MobilePhoneDataSource, renderMobilePhoneData, toRuleName} from '../../lib/mobile-phone-data/mobile-phone-data-renderer';

const DATA_SOURCE: MobilePhoneDataSource = {
  name: 'Google libphonenumber',
  url: 'https://github.com/google/libphonenumber',
  file: 'resources/PhoneNumberMetadata.xml',
  commit: 'abc',
  license: 'Apache-2.0',
  retrievedOn: '2026-11-28'
};

const ALBANIAN_LENGTHS = '8 9'.split(' ').map(Number);
const UKRAINIAN_LENGTHS = '9'.split(' ').map(Number);

describe('renderMobilePhoneData', () => {
  const renderedModule = renderMobilePhoneData([
    {country: 'AL', callingCode: '355', nationalPrefix: '', pattern: '6[7-9]\\d{7}', lengths: ALBANIAN_LENGTHS, example: '672123456'},
    {country: 'UA', callingCode: '380', nationalPrefix: '0', pattern: '790\\d{6}|(?:39|50)\\d{7}', lengths: UKRAINIAN_LENGTHS, example: '501234567'}
  ], DATA_SOURCE);

  it('renders one named rule per country with an anchored pattern', () => {
    expect(renderedModule).toContain('export const fpMobilePhoneUa: FpMobilePhoneRule = {country: \'UA\' as FpCountry, callingCode: \'380\', nationalPrefix: \'0\', pattern: /^(?:790\\d{6}|(?:39|50)\\d{7})$/, lengths: [9], example: \'501234567\'};');
    expect(renderedModule).toContain('export const fpMobilePhoneAl: FpMobilePhoneRule = {country: \'AL\' as FpCountry, callingCode: \'355\', nationalPrefix: \'\', pattern: /^(?:6[7-9]\\d{7})$/, lengths: [8, 9], example: \'672123456\'};');
  });

  it('documents every rule', () => {
    expect(renderedModule).toContain(' * Mobile-number rule of UA (+380) for fpMobilePhone, generated from Google libphonenumber.');
    expect(renderedModule).toContain(' * fpMobilePhone(fpMobilePhoneUa);');
  });

  it('renders the list of every rule and the data source', () => {
    expect(renderedModule).toContain('export const fpMobilePhoneAll: readonly FpMobilePhoneRule[] = [\n  fpMobilePhoneAl,\n  fpMobilePhoneUa\n];');
    expect(renderedModule).toContain('export const MOBILE_PHONE_DATA_SOURCE = {\n  name: \'Google libphonenumber\',');
    expect(renderedModule.startsWith('import type {FpCountry, FpMobilePhoneRule} from \'ngx-formpulse\';\n')).toBe(true);
  });
});

describe('toRuleName', () => {
  it('turns a country code into the export name', () => {
    expect(toRuleName('UA')).toBe('fpMobilePhoneUa');
  });
});
