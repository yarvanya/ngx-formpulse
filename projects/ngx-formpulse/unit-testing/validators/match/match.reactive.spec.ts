import {FormArray, FormBuilder, FormControl, FormGroup, type ValidatorFn} from '@angular/forms';
import {resetDevelopmentWarnings} from '../../../lib/core/development-warning';
import {FpLocale} from '../../../lib/core/fp-locale';
import {FpMatchSubject} from '../../../lib/enums/fp-match-subject';
import type {FpMatchOptions} from '../../../lib/validators/match/match';
import {fpMatch} from '../../../lib/validators/match/match.reactive';
import {MATCH_CASES} from '../../support/cases/match.cases';

function createPasswordGroup(password: string, confirmation: string, validator_options: FpMatchOptions = {}) {
  return new FormGroup({
    password: new FormControl(password),
    confirmation: new FormControl(confirmation, [fpMatch('password', validator_options)])
  });
}

function requireControl<TControl>(control: TControl | null | undefined): TControl {
  if (control === null || control === undefined) {
    throw new Error('The control is missing.');
  }
  return control;
}

describe('fpMatch (Reactive Forms)', () => {
  beforeEach(() => {
    resetDevelopmentWarnings();
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(MATCH_CASES)('$description: valid is $isValid', ({value, otherValue, options, isValid}) => {
    const otherControl = new FormControl(otherValue);
    expect(new FormControl(value, [fpMatch(otherControl, options)]).valid).toBe(isValid);
  });

  it('reports the error on the repeat control', () => {
    const passwordGroup = createPasswordGroup('', '', {subject: FpMatchSubject.Password});
    passwordGroup.controls.password.setValue('Secret-2027');
    passwordGroup.controls.confirmation.setValue('Secret-2028');
    expect(passwordGroup.controls.confirmation.errors).toEqual({fpMatch: {subject: 'password', message: 'The passwords do not match.'}});
    expect(passwordGroup.controls.password.errors).toBeNull();
    expect(passwordGroup.errors).toBeNull();
    expect(passwordGroup.valid).toBe(false);
  });

  it('validates the repeat control again when the original control changes', () => {
    const passwordGroup = createPasswordGroup('', '');
    passwordGroup.controls.confirmation.setValue('Secret-2027');
    expect(passwordGroup.controls.confirmation.valid).toBe(false);
    passwordGroup.controls.password.setValue('Secret-2027');
    expect(passwordGroup.controls.confirmation.valid).toBe(true);
    passwordGroup.controls.password.setValue('Secret-2028');
    expect(passwordGroup.controls.confirmation.valid).toBe(false);
  });

  it('validates the repeat control again when a passed original control changes', () => {
    const passwordControl = new FormControl('Secret-2027');
    const confirmationControl = new FormControl('Secret-2027', [fpMatch(passwordControl)]);
    expect(confirmationControl.valid).toBe(true);
    passwordControl.setValue('Secret-2028');
    expect(confirmationControl.valid).toBe(false);
  });

  it('watches the original control once however often it validates', () => {
    const passwordGroup = createPasswordGroup('', '');
    const confirmationControl = passwordGroup.controls.confirmation;
    confirmationControl.setValue('a');
    confirmationControl.setValue('b');
    confirmationControl.updateValueAndValidity();
    const revalidation = vi.spyOn(confirmationControl, 'updateValueAndValidity');
    passwordGroup.controls.password.setValue('b');
    expect(revalidation).toHaveBeenCalledTimes(1);
    expect(confirmationControl.valid).toBe(true);
  });

  it('validates preset values once the control is in its form group', async () => {
    const passwordGroup = createPasswordGroup('Secret-2027', 'Secret-2028');
    await Promise.resolve();
    expect(passwordGroup.controls.confirmation.errors).toEqual({fpMatch: {subject: 'value', message: 'The values do not match.'}});
    passwordGroup.controls.password.setValue('Secret-2028');
    expect(passwordGroup.controls.confirmation.valid).toBe(true);
  });

  it('accepts a preset value outside a form group', async () => {
    const confirmationControl = new FormControl('Secret-2027', [fpMatch('password')]);
    await Promise.resolve();
    expect(confirmationControl.valid).toBe(true);
    expect(console.warn).not.toHaveBeenCalled();
  });

  it('never warns about an empty control outside a form group', async () => {
    const confirmationControl = new FormControl('', [fpMatch('password')]);
    await Promise.resolve();
    expect(confirmationControl.valid).toBe(true);
    expect(console.warn).not.toHaveBeenCalled();
  });

  it('accepts the value and warns once when the original control is missing', () => {
    const emailGroup = new FormGroup({
      email: new FormControl('name@example.com'),
      emailConfirmation: new FormControl('', [fpMatch('mail')])
    });
    emailGroup.controls.emailConfirmation.setValue('other@example.com');
    emailGroup.controls.emailConfirmation.setValue('another@example.com');
    expect(emailGroup.controls.emailConfirmation.valid).toBe(true);
    expect(console.warn).toHaveBeenCalledExactlyOnceWith('[FormPulse] fpMatch found no control mail in the form group of the validated control, so it accepts the value.');
  });

  it('finds the original control by a path in the form group', () => {
    const signUpGroup = new FormGroup({
      account: new FormGroup({password: new FormControl('Secret-2027')}),
      confirmation: new FormControl('', [fpMatch('account.password')])
    });
    signUpGroup.controls.confirmation.setValue('Secret-2028');
    expect(signUpGroup.controls.confirmation.valid).toBe(false);
    signUpGroup.controls.account.controls.password.setValue('Secret-2028');
    expect(signUpGroup.controls.confirmation.valid).toBe(true);
  });

  it('warns once and accepts every value when a control is compared with itself', () => {
    const selfGroup = new FormGroup({confirmation: new FormControl('', [fpMatch('confirmation')])});
    selfGroup.controls.confirmation.setValue('a');
    selfGroup.controls.confirmation.setValue('b');
    expect(selfGroup.controls.confirmation.valid).toBe(true);
    expect(console.warn).toHaveBeenCalledExactlyOnceWith('[FormPulse] fpMatch compares the control confirmation with itself, so it accepts every value.');
  });

  it('validates the repeat control again when the original control is replaced or added', () => {
    const passwordGroup = new FormGroup<Record<string, FormControl<string | null>>>({confirmation: new FormControl('', [fpMatch('password')])});
    const confirmationControl = requireControl(passwordGroup.get('confirmation'));
    confirmationControl.setValue('a');
    expect(confirmationControl.valid).toBe(true);
    passwordGroup.addControl('password', new FormControl('b'));
    expect(confirmationControl.valid).toBe(false);
    passwordGroup.setControl('password', new FormControl('a'));
    expect(confirmationControl.valid).toBe(true);
  });

  it('stops watching the original control once the validator is removed or replaced', () => {
    const passwordGroup = createPasswordGroup('', '');
    const confirmationControl = passwordGroup.controls.confirmation;
    confirmationControl.setValue('a');
    confirmationControl.setValidators([fpMatch('password')]);
    confirmationControl.updateValueAndValidity();
    const revalidation = vi.spyOn(confirmationControl, 'updateValueAndValidity');
    passwordGroup.controls.password.setValue('a');
    expect(revalidation).toHaveBeenCalledTimes(1);
    confirmationControl.clearValidators();
    revalidation.mockClear();
    passwordGroup.controls.password.setValue('b');
    passwordGroup.controls.password.setValue('c');
    expect(revalidation).not.toHaveBeenCalled();
  });

  it('stops watching the original control once the repeat control leaves its form array', () => {
    const rootControl = new FormControl('a');
    const rows = new FormArray([new FormControl('a', [fpMatch(rootControl)])]);
    const [removedRow] = rows.controls;
    rows.removeAt(0);
    const revalidation = vi.spyOn(requireControl(removedRow), 'updateValueAndValidity');
    rootControl.setValue('b');
    rootControl.setValue('c');
    expect(revalidation).not.toHaveBeenCalled();
  });

  it('finds the original control by an index in a form array', () => {
    const codesGroup = new FormGroup({
      codes: new FormArray([new FormControl('UA21')]),
      confirmation: new FormControl('', [fpMatch('codes.0')])
    });
    codesGroup.controls.confirmation.setValue('UA22');
    expect(codesGroup.controls.confirmation.valid).toBe(false);
    codesGroup.controls.codes.at(0).setValue('UA22');
    expect(codesGroup.controls.confirmation.valid).toBe(true);
  });

  it('works with FormBuilder and a disabled original control', () => {
    const emailGroup = new FormBuilder().group({
      email: [{value: 'name@example.com', disabled: true}],
      emailConfirmation: ['', [fpMatch('email', {ignoreCase: true})]]
    });
    emailGroup.controls.emailConfirmation.setValue('Name@Example.com');
    expect(emailGroup.controls.emailConfirmation.valid).toBe(true);
    emailGroup.controls.emailConfirmation.setValue('other@example.com');
    expect(emailGroup.controls.emailConfirmation.valid).toBe(false);
  });

  it('stops when two controls match each other', () => {
    const pairGroup = new FormGroup({
      first: new FormControl('', [fpMatch('second')]),
      second: new FormControl('', [fpMatch('first')])
    });
    pairGroup.controls.first.setValue('a');
    pairGroup.controls.second.setValue('a');
    pairGroup.controls.first.setValue('b');
    expect(pairGroup.controls.first.valid).toBe(false);
    expect(pairGroup.controls.second.valid).toBe(false);
    pairGroup.controls.second.setValue('b');
    expect(pairGroup.controls.first.valid).toBe(true);
    expect(pairGroup.controls.second.valid).toBe(true);
  });

  it('uses the inline locale and message', () => {
    const emailGroup = new FormGroup({
      email: new FormControl('name@example.com'),
      emailConfirmation: new FormControl('', [fpMatch('email', {subject: FpMatchSubject.Email, locale: FpLocale.En, message: 'Repeat the {subject}.'})])
    });
    emailGroup.controls.emailConfirmation.setValue('other@example.com');
    expect(emailGroup.controls.emailConfirmation.errors).toEqual({fpMatch: {subject: 'email', message: 'Repeat the email.'}});
  });

  it('accepts only typed arguments', () => {
    expectTypeOf(fpMatch).toBeCallableWith('password');
    expectTypeOf(fpMatch).toBeCallableWith(new FormControl(''));
    expectTypeOf(fpMatch).toBeCallableWith('email', {subject: FpMatchSubject.Email, ignoreCase: true, ignoreWhitespace: true, locale: FpLocale.Uk, message: 'No match.'});
    expectTypeOf<{subject: 'phone'}>().not.toExtend<FpMatchOptions>();
    expectTypeOf(fpMatch('password')).toEqualTypeOf<ValidatorFn>();
  });
});
