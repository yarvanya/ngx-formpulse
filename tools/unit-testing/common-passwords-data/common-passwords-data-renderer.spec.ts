import {type CommonPasswordsDataSource, parseCommonPasswords, renderCommonPasswordsData} from '../../lib/common-passwords-data/common-passwords-data-renderer';

const DATA_SOURCE: CommonPasswordsDataSource = {
  name: 'SecLists',
  url: 'https://github.com/danielmiessler/SecLists',
  file: 'Passwords/Common-Credentials/xato-net-10-million-passwords-1000.txt',
  commit: 'abc',
  license: 'MIT',
  retrievedOn: '2027-01-01'
};

describe('parseCommonPasswords', () => {
  it('keeps the order and drops empty lines and repeats', () => {
    expect(parseCommonPasswords('123456\r\npassword\n\n  \n123456\nqwerty\n')).toEqual(['123456', 'password', 'qwerty']);
  });
});

describe('renderCommonPasswordsData', () => {
  const renderedModule = renderCommonPasswordsData(['123456', 'don\'t', 'back\\slash'], DATA_SOURCE);

  it('renders the list with escaped quotes and backslashes', () => {
    expect(renderedModule).toContain('export const fpCommonPasswords: readonly string[] = [\n  \'123456\',\n  \'don\\\'t\',\n  \'back\\\\slash\'\n];');
  });

  it('documents the list with its size and source', () => {
    expect(renderedModule).toContain(' * The 3 most common passwords, from SecLists (MIT), for the');
    expect(renderedModule).toContain(' * fpPassword({forbiddenPasswords: fpCommonPasswords});');
  });

  it('renders the data source', () => {
    expect(renderedModule.startsWith('export const COMMON_PASSWORDS_DATA_SOURCE = {\n  name: \'SecLists\',')).toBe(true);
    expect(renderedModule).toContain('  commit: \'abc\',\n  license: \'MIT\',\n  retrievedOn: \'2027-01-01\'\n} as const;');
  });
});
