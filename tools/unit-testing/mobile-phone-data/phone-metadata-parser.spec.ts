import {parsePhoneMetadata, parsePossibleLengths} from '../../lib/mobile-phone-data/phone-metadata-parser';

const SOURCE_TEXT = [
  '<phoneNumberMetadata><territories>',
  '<!-- <territory id="ZZ" countryCode="0"><mobile></mobile></territory> -->',
  '<territory id="UA" countryCode="380" internationalPrefix="00" nationalPrefix="0">',
  '  <generalDesc><nationalNumberPattern>[3-9]\\d{8}</nationalNumberPattern></generalDesc>',
  '  <mobile>',
  '    <possibleLengths national="9"/>',
  '    <exampleNumber>501234567</exampleNumber>',
  '    <nationalNumberPattern>',
  '      790\\d{6}|',
  '      (?:39|50)\\d{7}',
  '    </nationalNumberPattern>',
  '  </mobile>',
  '</territory>',
  '<territory id="AL" countryCode="355" internationalPrefix="00">',
  '  <mobile><possibleLengths national="[8-10]"/><exampleNumber>672123456</exampleNumber><nationalNumberPattern>6[7-9]\\d{7}</nationalNumberPattern></mobile>',
  '</territory>',
  '<territory id="AC" countryCode="247">',
  '  <mobile><possibleLengths national="5"/><exampleNumber>62889</exampleNumber><nationalNumberPattern>6\\d{4}</nationalNumberPattern></mobile>',
  '</territory>',
  '<territory id="AQ" countryCode="672"><generalDesc/></territory>',
  '<territory id="BV" countryCode="47"><mobile><possibleLengths national="8"/></mobile></territory>',
  '<territory id="QQ"><mobile></mobile></territory>',
  '</territories></phoneNumberMetadata>'
].join('\n');

const ACCEPTED_COUNTRIES = new Set(['UA', 'AL', 'AQ', 'BV']);
const ALBANIAN_LENGTHS = '8 9 10'.split(' ').map(Number);
const UKRAINIAN_LENGTHS = '9'.split(' ').map(Number);
const EXPANDED_LENGTHS = '5 6 8 9 10'.split(' ').map(Number);

describe('parsePhoneMetadata', () => {
  it('reads the mobile rule of accepted territories, sorted by code', () => {
    expect(parsePhoneMetadata(SOURCE_TEXT, ACCEPTED_COUNTRIES)).toEqual([
      {country: 'AL', callingCode: '355', nationalPrefix: '', pattern: '6[7-9]\\d{7}', lengths: ALBANIAN_LENGTHS, example: '672123456'},
      {country: 'UA', callingCode: '380', nationalPrefix: '0', pattern: '790\\d{6}|(?:39|50)\\d{7}', lengths: UKRAINIAN_LENGTHS, example: '501234567'}
    ]);
  });

  it('skips commented territories, territories outside the list and incomplete mobile rules', () => {
    const countries = parsePhoneMetadata(SOURCE_TEXT, new Set([...ACCEPTED_COUNTRIES, 'ZZ', 'QQ'])).map((entry) => entry.country);
    expect(countries).toEqual(['AL', 'UA']);
  });
});

describe('parsePossibleLengths', () => {
  it('expands single lengths, lists and ranges', () => {
    expect(parsePossibleLengths('9')).toEqual(UKRAINIAN_LENGTHS);
    expect(parsePossibleLengths('5,6,[8-10]')).toEqual(EXPANDED_LENGTHS);
  });
});
