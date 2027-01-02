import {signal} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {FormControl} from '@angular/forms';
import {form, type SchemaPath} from '@angular/forms/signals';
import {FpCardBrand} from '../../lib/enums/fp-card-brand';
import {fpCardNumber} from '../../lib/signals/card-number';
import {isString} from '../../lib/utilities/core.utility';
import {fpCardNumber as fpReactiveCardNumber} from '../../lib/validators/card-number/card-number.reactive';
import {CARD_NUMBER_CASES} from '../support/cases/card-number.cases';
import {cardBrandLengths} from '../support/card-brand-lengths';

function createCardField(initial_value: string | null, apply_validator: (schema_path: SchemaPath<string | null>) => void) {
  const model = signal<{cardNumber: string | null}>({cardNumber: initial_value});
  const signalForm = TestBed.runInInjectionContext(() => form(model, (schema_path) => {
    apply_validator(schema_path.cardNumber);
  }));
  return signalForm.cardNumber;
}

const TEXT_CASES = CARD_NUMBER_CASES.filter((card_case) => isString(card_case.value) || card_case.value === null);

describe('fpCardNumber (Signal Forms)', () => {
  beforeEach(() => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(TEXT_CASES)('$description: reason is $reason', ({value, options, reason}) => {
    const cardField = createCardField(isString(value) ? value : null, (schema_path) => {
      fpCardNumber(schema_path, options);
    });
    expect(cardField().errors().length === 0).toBe(reason === null);
  });

  it('validates without options', () => {
    const [validationError] = createCardField('4111111111111112', (schema_path) => {
      fpCardNumber(schema_path);
    })().errors();
    expect(validationError).toMatchObject({kind: 'fpCardNumber', reason: 'checksum', brand: 'visa'});
  });

  it('follows options read from a signal', () => {
    const brands = signal<readonly FpCardBrand[]>([FpCardBrand.Visa]);
    const cardField = createCardField('5555555555554444', (schema_path) => {
      fpCardNumber(schema_path, () => ({brands: brands()}));
    });
    expect(cardField().errors()).toMatchObject([{reason: 'brand', brand: 'mastercard'}]);
    brands.set([FpCardBrand.Visa, FpCardBrand.Mastercard]);
    expect(cardField().errors()).toEqual([]);
  });

  it('reports the same payload as Reactive Forms', () => {
    const options = {brands: [FpCardBrand.Visa]};
    const reactiveError: unknown = new FormControl('378282246310005', [fpReactiveCardNumber(options)]).errors?.['fpCardNumber'];
    const [validationError] = createCardField('378282246310005', (schema_path) => {
      fpCardNumber(schema_path, options);
    })().errors();
    const expectedError = {reason: 'brand', brand: 'american-express', lengths: cardBrandLengths(FpCardBrand.AmericanExpress), acceptedBrands: ['visa'], message: 'Only Visa cards are accepted.'};
    expect(reactiveError).toEqual(expectedError);
    expect(validationError).toMatchObject({kind: 'fpCardNumber', ...expectedError});
  });
});
