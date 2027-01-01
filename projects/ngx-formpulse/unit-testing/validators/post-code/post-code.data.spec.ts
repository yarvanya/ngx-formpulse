import {FpCountry} from '../../../lib/enums/fp-country';
import {POST_CODE_DATA_SOURCE, POST_CODE_RULES} from '../../../lib/validators/post-code/post-code.data';

const COUNTRY_COUNT = 180;
const COUNTRY_CODES = new Set<string>(Object.values(FpCountry));

describe('POST_CODE_RULES', () => {
  it('covers the countries with postal codes in the data source', () => {
    expect(Object.keys(POST_CODE_RULES)).toHaveLength(COUNTRY_COUNT);
  });

  it('uses only FpCountry codes', () => {
    for (const country of Object.keys(POST_CODE_RULES)) {
      expect(COUNTRY_CODES.has(country)).toBe(true);
    }
  });

  it('anchors every pattern', () => {
    for (const postCodeRule of Object.values(POST_CODE_RULES)) {
      expect(postCodeRule.pattern.source.startsWith('^(?:')).toBe(true);
      expect(postCodeRule.pattern.source.endsWith(')$')).toBe(true);
    }
  });

  it('accepts every example of its own country', () => {
    for (const postCodeRule of Object.values(POST_CODE_RULES)) {
      for (const example of postCodeRule.examples) {
        expect(postCodeRule.pattern.test(example)).toBe(true);
      }
    }
  });
});

describe('POST_CODE_DATA_SOURCE', () => {
  it('records the Google address metadata under CC-BY-4.0', () => {
    expect(POST_CODE_DATA_SOURCE).toMatchObject({name: 'Google address metadata (libaddressinput)', url: 'https://chromium-i18n.appspot.com/ssl-address/data', license: 'CC-BY-4.0'});
  });
});
