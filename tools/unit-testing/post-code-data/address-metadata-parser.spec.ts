import {parseAddressMetadata, sortByCountry} from '../../lib/post-code-data/address-metadata-parser';

const UKRAINE_METADATA = '{"id":"data/UA","key":"UA","zip":"\\\\d{5}","zipex":"15432, 01001,,2005,01001"}';
const UNITED_STATES_METADATA = '{"id":"data/US","key":"US","zip":"\\\\d{5}([ \\\\-]\\\\d{4})?","zipex":"95014,22162-1010"}';
const UNITED_KINGDOM_METADATA = '{"id":"data/GB","key":"GB","zip":"GIR[ ]?0AA"}';
const EMIRATES_METADATA = '{"id":"data/AE","key":"AE","name":"UNITED ARAB EMIRATES"}';

describe('parseAddressMetadata', () => {
  it('keeps unique examples that match their own pattern and reports the dropped ones', () => {
    expect(parseAddressMetadata('UA', UKRAINE_METADATA)).toEqual({
      entry: {country: 'UA', pattern: '\\d{5}', examples: ['15432', '01001']},
      droppedExamples: ['2005']
    });
  });

  it('removes a needless escape before the end of a character class', () => {
    expect(parseAddressMetadata('US', UNITED_STATES_METADATA)?.entry.pattern).toBe('\\d{5}([ -]\\d{4})?');
  });

  it('returns no examples when the source has none', () => {
    expect(parseAddressMetadata('GB', UNITED_KINGDOM_METADATA)).toEqual({entry: {country: 'GB', pattern: 'GIR[ ]?0AA', examples: []}, droppedExamples: []});
  });

  it('returns nothing for a country without a postal-code pattern', () => {
    expect(parseAddressMetadata('AE', EMIRATES_METADATA)).toBeUndefined();
  });
});

describe('sortByCountry', () => {
  it('sorts entries by ordinal country code', () => {
    const entries = [{country: 'UA', pattern: '', examples: []}, {country: 'AD', pattern: '', examples: []}, {country: 'GB', pattern: '', examples: []}];
    expect(sortByCountry(entries).map((entry) => entry.country)).toEqual(['AD', 'GB', 'UA']);
  });
});
