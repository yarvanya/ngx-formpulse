import {ChangeDetectionStrategy, Component, computed, effect, signal} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {FormControl} from '@angular/forms';
import {form} from '@angular/forms/signals';
import {MatCardModule} from '@angular/material/card';
import {MatChipsModule} from '@angular/material/chips';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatIconModule} from '@angular/material/icon';
import {MatSelectModule} from '@angular/material/select';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import {MatTabsModule} from '@angular/material/tabs';
import {CARD_NUMBER_CASES, type CardNumberCase} from '@formpulse/cases';
import {FpCardBrand, type FpCardNumberOptions, FpLocale, fpCardBrandName, fpCardNumber, fpDetectCardBrand} from 'ngx-formpulse';
import {fpCardNumber as fpSignalCardNumber} from 'ngx-formpulse/signals';
import {isNumber, isString} from '../../utilities/core.utility';
import {CasesTable, type ValidatorCaseRow} from '../../validator-page/cases-table';
import {CodeExample} from '../../validator-page/code-example';
import {LocaleSwitcher} from '../../validator-page/locale-switcher';
import {ReactiveLiveField} from '../../validator-page/reactive-live-field';
import {SignalLiveField} from '../../validator-page/signal-live-field';
import {CardNumberApi} from './card-number-api';
import {CARD_NUMBER_DETECT_EXAMPLE, CARD_NUMBER_ERROR_EXAMPLE, CARD_NUMBER_IMPORT_REACTIVE, CARD_NUMBER_IMPORT_SIGNALS} from './card-number-documentation';

interface BrandOption {
  readonly value: FpCardBrand;
  readonly memberName: string;
  readonly displayName: string;
}

const BRAND_OPTIONS: readonly BrandOption[] = Object.entries(FpCardBrand).map(([member_name, brand]) => ({value: brand, memberName: member_name, displayName: fpCardBrandName(brand)}));

function toMemberName(brand: FpCardBrand): string {
  return BRAND_OPTIONS.find((brand_option) => brand_option.value === brand)?.memberName ?? brand;
}

function describeOptions(validator_options: FpCardNumberOptions): string {
  const brands = validator_options.brands ?? [];
  const optionParts = [
    ...(brands.length === 0 ? [] : [`brands: [${brands.map((brand) => `FpCardBrand.${toMemberName(brand)}`).join(', ')}]`]),
    ...(validator_options.strict === true ? ['strict: true'] : []),
    ...(validator_options.locale === undefined || validator_options.locale === FpLocale.En
      ? []
      : [`locale: FpLocale.${validator_options.locale.charAt(0).toUpperCase()}${validator_options.locale.slice(1)}`])
  ];
  return optionParts.length > 0 ? `{${optionParts.join(', ')}}` : '';
}

function describeCaseOptions(card_case: CardNumberCase): string {
  return [
    ...(card_case.options.brands === undefined ? [] : [`brands: ${card_case.options.brands.map((brand) => fpCardBrandName(brand)).join(', ')}`]),
    ...(card_case.options.strict === true ? ['strict'] : [])
  ].join(', ');
}

function toCaseRow(card_case: CardNumberCase): ValidatorCaseRow {
  return {
    description: card_case.reason === null ? card_case.description : `${card_case.description} (${card_case.reason})`,
    value: JSON.stringify(card_case.value),
    options: describeCaseOptions(card_case),
    isValid: card_case.reason === null,
    isTextValue: !isNumber(card_case.value)
  };
}

function describeBrand(card_number: string): string {
  const brand = fpDetectCardBrand(card_number);
  return brand === null ? 'none yet' : fpCardBrandName(brand);
}

@Component({
  selector: 'fp-card-number-page',
  imports: [
    MatCardModule,
    MatChipsModule,
    MatFormFieldModule,
    MatIconModule,
    MatSelectModule,
    MatSlideToggleModule,
    MatTabsModule,
    CardNumberApi,
    CasesTable,
    CodeExample,
    LocaleSwitcher,
    ReactiveLiveField,
    SignalLiveField
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: '../../validator-page/validator-page.scss',
  templateUrl: './card-number-page.html'
})
export class CardNumberPage {
  protected readonly importReactive = CARD_NUMBER_IMPORT_REACTIVE;
  protected readonly importSignals = CARD_NUMBER_IMPORT_SIGNALS;
  protected readonly detectExample = CARD_NUMBER_DETECT_EXAMPLE;
  protected readonly errorExample = CARD_NUMBER_ERROR_EXAMPLE;
  protected readonly brandOptions = BRAND_OPTIONS;
  protected readonly caseRows = CARD_NUMBER_CASES.map((card_case) => toCaseRow(card_case));

  protected readonly reactiveControl = new FormControl('', {nonNullable: true});
  protected readonly signalModel = signal({cardNumber: ''});

  protected readonly brands = signal<readonly FpCardBrand[]>([]);
  protected readonly isStrict = signal(false);
  protected readonly locale = signal<FpLocale>(FpLocale.En);

  protected readonly validatorOptions = computed<FpCardNumberOptions>(() => ({
    ...(this.brands().length === 0 ? {} : {brands: this.brands()}),
    strict: this.isStrict(),
    locale: this.locale()
  }));

  protected readonly signalForm = form(this.signalModel, (schema_path) => {
    fpSignalCardNumber(schema_path.cardNumber, () => this.validatorOptions());
  });

  private readonly reactiveValue = toSignal(this.reactiveControl.valueChanges, {initialValue: ''});
  protected readonly reactiveBrand = computed(() => describeBrand(this.reactiveValue()));
  protected readonly signalBrand = computed(() => describeBrand(this.signalModel().cardNumber));

  protected readonly reactiveCode = computed(() => [
    'import {FormControl} from \'@angular/forms\';',
    'import {FpCardBrand, FpLocale, fpCardNumber} from \'ngx-formpulse\';',
    '',
    `const cardNumber = new FormControl('', [fpCardNumber(${describeOptions(this.validatorOptions())})]);`
  ].join('\n'));

  protected readonly signalCode = computed(() => {
    const optionsText = describeOptions(this.validatorOptions());
    return [
      'import {form} from \'@angular/forms/signals\';',
      'import {FpCardBrand, FpLocale} from \'ngx-formpulse\';',
      'import {fpCardNumber} from \'ngx-formpulse/signals\';',
      '',
      'const checkoutForm = form(model, (path) => {',
      `  fpCardNumber(${optionsText === '' ? 'path.cardNumber' : `path.cardNumber, ${optionsText}`});`,
      '});'
    ].join('\n');
  });

  constructor() {
    effect(() => {
      this.reactiveControl.setValidators(fpCardNumber(this.validatorOptions()));
      this.reactiveControl.updateValueAndValidity();
    });
  }

  protected applyCase(case_index: number): void {
    const cardCase = CARD_NUMBER_CASES[case_index];
    if (cardCase === undefined) {
      return;
    }
    const caseValue = isString(cardCase.value) ? cardCase.value : String(cardCase.value ?? '');
    this.brands.set(cardCase.options.brands ?? []);
    this.isStrict.set(cardCase.options.strict ?? false);
    this.reactiveControl.setValue(caseValue);
    this.reactiveControl.markAsDirty();
    this.signalModel.set({cardNumber: caseValue});
    this.signalForm.cardNumber().markAsDirty();
  }
}
