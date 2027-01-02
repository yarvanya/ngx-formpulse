import {COMMON_PASSWORDS_DATA_SOURCE, fpCommonPasswords} from '../../lib/common-passwords/common-passwords.data';
import {checkPassword} from '../../lib/validators/password/password';

const PASSWORD_COUNT = 999;
const MOST_COMMON_PASSWORDS = ['123456', 'password', '12345678'];

describe('fpCommonPasswords', () => {
  it('holds the common passwords without empty entries or repeats', () => {
    expect(fpCommonPasswords).toHaveLength(PASSWORD_COUNT);
    expect(new Set(fpCommonPasswords).size).toBe(fpCommonPasswords.length);
    expect(fpCommonPasswords.every((password) => password.trim() !== '')).toBe(true);
  });

  it('starts with the most common passwords', () => {
    expect(fpCommonPasswords.slice(0, MOST_COMMON_PASSWORDS.length)).toEqual(MOST_COMMON_PASSWORDS);
  });

  it('rejects a common password in fpPassword', () => {
    expect(checkPassword('Password', {forbiddenPasswords: fpCommonPasswords})?.reasons).toEqual(['common']);
    expect(checkPassword('correct horse battery staple', {forbiddenPasswords: fpCommonPasswords})).toBeNull();
  });

  it('names its source and license', () => {
    expect(COMMON_PASSWORDS_DATA_SOURCE).toMatchObject({name: 'SecLists', license: 'MIT', commit: 'c205c36a445bff37f8e58a9ec829105cd4975c58'});
  });
});
