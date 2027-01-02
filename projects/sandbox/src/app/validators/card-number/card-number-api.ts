import {DOCUMENT} from '@angular/common';
import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {FormControl, type ValidationErrors} from '@angular/forms';
import {MatCardModule} from '@angular/material/card';
import {FpCardBrand, type FpCardNumberOptions, FpLocale, fpCardBrandName, fpCardNumber} from 'ngx-formpulse';
import {isObject, isString} from '../../utilities/core.utility';
import {ApiTable, type ApiRow} from '../../validator-page/api-table';
import {CodeExample} from '../../validator-page/code-example';
import {FORM_PULSE_CONFIG_ROWS, MESSAGE_PRIORITY, PROVIDE_FORM_PULSE_EXAMPLE, PROVIDE_FORM_PULSE_SIGNATURE, RELATED_TYPE_ROWS} from '../../validator-page/form-pulse-documentation';
import {type ReferenceColumn, type ReferenceRow, ReferenceTable} from '../../validator-page/reference-table';
import {
  CARD_NUMBER_DETECT_EXAMPLE,
  CARD_NUMBER_ERROR_EXAMPLE,
  CARD_NUMBER_ERROR_ROWS,
  CARD_NUMBER_HELPER_SIGNATURES,
  CARD_NUMBER_IMPORT_ROWS,
  CARD_NUMBER_MESSAGE_FORMS,
  CARD_NUMBER_OPTION_ROWS,
  CARD_NUMBER_PARAMETER_ROWS,
  CARD_NUMBER_REACTIVE_SIGNATURE,
  CARD_NUMBER_REASON_ROWS,
  CARD_NUMBER_RULES,
  CARD_NUMBER_SIGNAL_SIGNATURE,
  CARD_NUMBER_SOURCES,
  COMPARISON_COLUMNS,
  COMPARISON_ROWS
} from './card-number-documentation';

const LANGUAGE_NAMES = new Intl.DisplayNames(['en'], {type: 'language'});

const REASON_SAMPLES: readonly {readonly key: string; readonly value: string; readonly options: FpCardNumberOptions}[] = [
  {key: 'format', value: '4111-1111-1111-111a', options: {}},
  {key: 'brand', value: '378282246310005', options: {brands: [FpCardBrand.Visa, FpCardBrand.Mastercard]}},
  {key: 'length', value: '4111 1111', options: {}},
  {key: 'checksum', value: '4111 1111 1111 1112', options: {}}
];

const MESSAGE_COLUMNS: readonly ReferenceColumn[] = [
  {key: 'language', header: 'Language', isCode: false},
  {key: 'format', header: 'format', isCode: false},
  {key: 'brand', header: 'brand', isCode: false},
  {key: 'length', header: 'length', isCode: false},
  {key: 'checksum', header: 'checksum', isCode: false}
];

const BRAND_ROWS: readonly ApiRow[] = Object.entries(FpCardBrand).map(([member_name, brand]) => ({
  name: `FpCardBrand.${member_name}`,
  type: `'${brand}'`,
  required: 'Optional',
  defaultValue: '—',
  description: fpCardBrandName(brand)
}));

const CONTENTS_LINKS: readonly {readonly label: string; readonly sectionId: string}[] = [
  {label: 'Imports', sectionId: 'api-imports'},
  {label: 'Signatures', sectionId: 'api-signatures'},
  {label: 'Rules', sectionId: 'api-rules'},
  {label: 'Reasons', sectionId: 'api-reasons'},
  {label: 'Brands', sectionId: 'api-brands'},
  {label: 'Comparison', sectionId: 'api-comparison'},
  {label: 'Messages', sectionId: 'api-messages'},
  {label: 'Configuration', sectionId: 'api-configuration'},
  {label: 'Types', sectionId: 'api-types'}
];

function readCardNumberMessage(validation_errors: ValidationErrors | null): string {
  const cardNumberError: unknown = validation_errors?.['fpCardNumber'];
  if (!isObject(cardNumberError) || !('message' in cardNumberError)) {
    return '';
  }
  return isString(cardNumberError.message) ? cardNumberError.message : '';
}

function toMessageRow(locale: FpLocale): ReferenceRow {
  const messages = Object.fromEntries(REASON_SAMPLES.map((reason_sample) => [
    reason_sample.key,
    readCardNumberMessage(fpCardNumber({...reason_sample.options, locale})(new FormControl(reason_sample.value)))
  ]));
  return {language: LANGUAGE_NAMES.of(locale) ?? locale, ...messages};
}

@Component({
  selector: 'fp-card-number-api',
  imports: [MatCardModule, ApiTable, CodeExample, ReferenceTable],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: '../../validator-page/validator-page.scss',
  templateUrl: './card-number-api.html'
})
export class CardNumberApi {
  private readonly hostDocument = inject(DOCUMENT);

  protected readonly contentsLinks = CONTENTS_LINKS;
  protected readonly importRows = CARD_NUMBER_IMPORT_ROWS;
  protected readonly reactiveSignature = CARD_NUMBER_REACTIVE_SIGNATURE;
  protected readonly signalSignature = CARD_NUMBER_SIGNAL_SIGNATURE;
  protected readonly helperSignatures = CARD_NUMBER_HELPER_SIGNATURES;
  protected readonly detectExample = CARD_NUMBER_DETECT_EXAMPLE;
  protected readonly parameterRows = CARD_NUMBER_PARAMETER_ROWS;
  protected readonly optionRows = CARD_NUMBER_OPTION_ROWS;
  protected readonly errorRows = CARD_NUMBER_ERROR_ROWS;
  protected readonly errorExample = CARD_NUMBER_ERROR_EXAMPLE;
  protected readonly reasonRows = CARD_NUMBER_REASON_ROWS;
  protected readonly brandRows = BRAND_ROWS;
  protected readonly rules = CARD_NUMBER_RULES;
  protected readonly comparisonColumns = COMPARISON_COLUMNS;
  protected readonly comparisonRows = COMPARISON_ROWS;
  protected readonly sources = CARD_NUMBER_SOURCES;
  protected readonly messagePriority = MESSAGE_PRIORITY;
  protected readonly messageForms = CARD_NUMBER_MESSAGE_FORMS;
  protected readonly messageColumns = MESSAGE_COLUMNS;
  protected readonly messageRows = Object.values(FpLocale).map((locale) => toMessageRow(locale));
  protected readonly provideSignature = PROVIDE_FORM_PULSE_SIGNATURE;
  protected readonly provideExample = PROVIDE_FORM_PULSE_EXAMPLE;
  protected readonly configRows = FORM_PULSE_CONFIG_ROWS;
  protected readonly relatedTypeRows = RELATED_TYPE_ROWS;

  protected scrollToSection(section_id: string): void {
    this.hostDocument.getElementById(section_id)?.scrollIntoView({behavior: 'smooth', block: 'start'});
  }
}
