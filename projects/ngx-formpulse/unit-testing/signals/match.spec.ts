import {signal} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {FormControl, FormGroup} from '@angular/forms';
import {form, type SchemaPathTree} from '@angular/forms/signals';
import {FpMatchSubject} from '../../lib/enums/fp-match-subject';
import {fpMatch} from '../../lib/signals/match';
import {isString} from '../../lib/utilities/core.utility';
import {fpMatch as fpReactiveMatch} from '../../lib/validators/match/match.reactive';
import {MATCH_CASES} from '../support/cases/match.cases';

interface PasswordModel {
  password: string | null;
  confirmation: string | null;
}

function createPasswordForm(initial_model: PasswordModel, apply_validator: (schema_path: SchemaPathTree<PasswordModel>) => void) {
  const model = signal<PasswordModel>(initial_model);
  const signalForm = TestBed.runInInjectionContext(() => form(model, (schema_path) => {
    apply_validator(schema_path);
  }));
  return {model, signalForm};
}

function toText(case_value: string | number | null): string | null {
  return isString(case_value) ? case_value : null;
}

const TEXT_CASES = MATCH_CASES.filter((match_case) => !Number.isFinite(match_case.value) && !Number.isFinite(match_case.otherValue));

describe('fpMatch (Signal Forms)', () => {
  it.each(TEXT_CASES)('$description: valid is $isValid', ({value, otherValue, options, isValid}) => {
    const {signalForm} = createPasswordForm({password: toText(otherValue), confirmation: toText(value)}, (schema_path) => {
      fpMatch(schema_path.confirmation, schema_path.password, options);
    });
    expect(signalForm.confirmation().errors().length === 0).toBe(isValid);
  });

  it('reports the error with its kind on the repeat field', () => {
    const {signalForm} = createPasswordForm({password: 'Secret-2027', confirmation: 'Secret-2028'}, (schema_path) => {
      fpMatch(schema_path.confirmation, schema_path.password);
    });
    expect(signalForm.confirmation().errors()).toEqual([{kind: 'fpMatch', subject: 'value', message: 'The values do not match.', fieldTree: signalForm.confirmation}]);
    expect(signalForm.password().errors()).toEqual([]);
  });

  it('follows the original field', () => {
    const {model, signalForm} = createPasswordForm({password: 'Secret-2027', confirmation: 'Secret-2027'}, (schema_path) => {
      fpMatch(schema_path.confirmation, schema_path.password, {subject: FpMatchSubject.Password});
    });
    expect(signalForm.confirmation().valid()).toBe(true);
    model.update((current_model) => ({...current_model, password: 'Secret-2028'}));
    expect(signalForm.confirmation().errors()).toMatchObject([{kind: 'fpMatch', subject: 'password', message: 'The passwords do not match.'}]);
  });

  it('follows options read from a signal', () => {
    const ignoreCase = signal(false);
    const {signalForm} = createPasswordForm({password: 'name@example.com', confirmation: 'Name@Example.com'}, (schema_path) => {
      fpMatch(schema_path.confirmation, schema_path.password, () => ({subject: FpMatchSubject.Email, ignoreCase: ignoreCase()}));
    });
    expect(signalForm.confirmation().valid()).toBe(false);
    ignoreCase.set(true);
    expect(signalForm.confirmation().valid()).toBe(true);
  });

  it('reports the same payload as Reactive Forms', () => {
    const options = {subject: FpMatchSubject.Email};
    const emailGroup = new FormGroup({
      email: new FormControl('name@example.com'),
      emailConfirmation: new FormControl('', [fpReactiveMatch('email', options)])
    });
    emailGroup.controls.emailConfirmation.setValue('other@example.com');
    const {signalForm} = createPasswordForm({password: 'name@example.com', confirmation: 'other@example.com'}, (schema_path) => {
      fpMatch(schema_path.confirmation, schema_path.password, options);
    });
    expect(signalForm.confirmation().errors()).toMatchObject([{...emailGroup.controls.emailConfirmation.errors?.['fpMatch'], kind: 'fpMatch'}]);
  });

  it('compares fields of different types', () => {
    const model = signal({amount: 42, confirmation: 42});
    const signalForm = TestBed.runInInjectionContext(() => form(model, (schema_path) => {
      fpMatch(schema_path.confirmation, schema_path.amount);
    }));
    expect(signalForm.confirmation().valid()).toBe(true);
  });
});
