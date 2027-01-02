import {resetDevelopmentWarnings} from '../../../lib/core/development-warning';
import {FpLocale} from '../../../lib/core/fp-locale';
import {resetFormPulseConfig, setFormPulseConfig} from '../../../lib/core/form-pulse-registry';
import {FpMatchSubject} from '../../../lib/enums/fp-match-subject';
import {fpLocaleUk} from '../../../lib/locales/uk/uk';
import {checkMatch, type FpMatchError, type FpMatchOptions} from '../../../lib/validators/match/match';
import {MATCH_CASES} from '../../support/cases/match.cases';

describe('checkMatch', () => {
  beforeEach(() => {
    resetDevelopmentWarnings();
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
  });

  afterEach(() => {
    resetFormPulseConfig();
    vi.restoreAllMocks();
  });

  it.each(MATCH_CASES)('$description: valid is $isValid', ({value, otherValue, options, isValid}) => {
    expect(checkMatch(value, otherValue, options) === null).toBe(isValid);
  });

  it('accepts undefined as an empty repeat', () => {
    expect(checkMatch(undefined, 'Secret-2027', {})).toBeNull();
  });

  it('reports the generic message by default', () => {
    expect(checkMatch('a', 'b', {})).toEqual({subject: 'value', message: 'The values do not match.'});
  });

  it('reports a message for every subject', () => {
    expect(checkMatch('a', 'b', {subject: FpMatchSubject.Password})).toEqual({subject: 'password', message: 'The passwords do not match.'});
    expect(checkMatch('a', 'b', {subject: FpMatchSubject.Email})).toEqual({subject: 'email', message: 'The email addresses do not match.'});
    expect(checkMatch('a', 'b', {subject: FpMatchSubject.Value})).toEqual({subject: 'value', message: 'The values do not match.'});
  });

  it('warns once and uses value for an unknown subject', () => {
    const requestedOptions: {subject: string} = {subject: 'phone'};
    const options: FpMatchOptions = {subject: requestedOptions.subject as FpMatchSubject};
    expect(checkMatch('a', 'b', options)).toEqual({subject: 'value', message: 'The values do not match.'});
    checkMatch('a', 'b', options);
    expect(console.warn).toHaveBeenCalledTimes(1);
    expect(console.warn).toHaveBeenCalledWith('[FormPulse] fpMatch received the subject phone, but the subject is password, email or value, so it uses value.');
  });

  it('never warns without a subject', () => {
    checkMatch('a', 'b', {});
    expect(console.warn).not.toHaveBeenCalled();
  });

  it('never trims or changes the compared values', () => {
    const value = ' Secret ';
    expect(checkMatch(value, ' Secret ', {ignoreCase: true, ignoreWhitespace: true})).toBeNull();
    expect(value).toBe(' Secret ');
  });

  it('uses a registered locale pack', () => {
    setFormPulseConfig({locale: FpLocale.Uk, locales: [fpLocaleUk]});
    expect(checkMatch('a', 'b', {subject: FpMatchSubject.Password})).toEqual({subject: 'password', message: 'Паролі не збігаються.'});
  });

  it('uses a custom message with the subject', () => {
    expect(checkMatch('a', 'b', {subject: FpMatchSubject.Email, message: 'Check the {subject}.'})).toEqual({subject: 'email', message: 'Check the email.'});
    expect(checkMatch('a', 'b', {message: (error_parameters) => `No match: ${error_parameters.subject}.`})).toEqual({subject: 'value', message: 'No match: value.'});
  });

  it('types the error with its subject', () => {
    expectTypeOf<FpMatchError>().toEqualTypeOf<Readonly<{subject: FpMatchSubject}> & {readonly message: string}>();
    expectTypeOf<{subject: 'phone'}>().not.toExtend<FpMatchOptions>();
    expectTypeOf<{ignoreCase: 'yes'}>().not.toExtend<FpMatchOptions>();
  });
});
