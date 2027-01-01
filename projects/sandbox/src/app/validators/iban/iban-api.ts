import {DOCUMENT} from '@angular/common';
import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {FormControl, type ValidationErrors} from '@angular/forms';
import {MatCardModule} from '@angular/material/card';
import {IBAN_RULES} from '@formpulse/cases';
import {FpCountry, FpLocale, fpIban} from 'ngx-formpulse';
import {isObject, isString} from '../../utilities/core.utility';
import {ApiTable} from '../../validator-page/api-table';
import {CodeExample} from '../../validator-page/code-example';
import {FORM_PULSE_CONFIG_ROWS, MESSAGE_PRIORITY, PROVIDE_FORM_PULSE_EXAMPLE, PROVIDE_FORM_PULSE_SIGNATURE, RELATED_TYPE_ROWS} from '../../validator-page/form-pulse-documentation';
import {type ReferenceColumn, type ReferenceRow, ReferenceTable} from '../../validator-page/reference-table';
import {
  COMPARISON_COLUMNS,
  COMPARISON_ROWS,
  IBAN_DISCRIMINATION_NOTE,
  IBAN_ERROR_EXAMPLE,
  IBAN_ERROR_ROWS,
  IBAN_IMPORT_ROWS,
  IBAN_MESSAGE_FORMS,
  IBAN_NOTATION_COLUMNS,
  IBAN_NOTATION_ROWS,
  IBAN_OPTION_ROWS,
  IBAN_PARAMETER_ROWS,
  IBAN_REACTIVE_SIGNATURES,
  IBAN_REASON_ROWS,
  IBAN_RULES_TEXT,
  IBAN_SIGNAL_SIGNATURES
} from './iban-documentation';

const LANGUAGE_NAMES = new Intl.DisplayNames(['en'], {type: 'language'});
const REGION_NAMES = new Intl.DisplayNames(['en'], {type: 'region'});
const KOSOVO_CODE = 'XK';

const REASON_SAMPLES: readonly {readonly key: string; readonly value: string}[] = [
  {key: 'characters', value: 'UA21-3223'},
  {key: 'country', value: 'QQ213223130000026007233566001'},
  {key: 'length', value: 'UA2132231300000260072335660'},
  {key: 'structure', value: 'DE89370400440532A13000'},
  {key: 'checksum', value: 'UA213223130000026007233566002'}
];

const MESSAGE_COLUMNS: readonly ReferenceColumn[] = [
  {key: 'language', header: 'Language', isCode: false},
  {key: 'characters', header: 'characters', isCode: false},
  {key: 'country', header: 'country', isCode: false},
  {key: 'countryNotAllowed', header: 'countryNotAllowed', isCode: false},
  {key: 'notation', header: 'notation (strict)', isCode: false},
  {key: 'length', header: 'length (UA)', isCode: false},
  {key: 'structure', header: 'structure', isCode: false},
  {key: 'checksum', header: 'checksum', isCode: false}
];

const COUNTRY_COLUMNS: readonly ReferenceColumn[] = [
  {key: 'member', header: 'Code', isCode: true},
  {key: 'country', header: 'Country', isCode: false},
  {key: 'length', header: 'IBAN length', isCode: false},
  {key: 'sepa', header: 'SEPA', isCode: false},
  {key: 'nationalCheck', header: 'National check digits', isCode: false}
];

const CONTENTS_LINKS: readonly {readonly label: string; readonly sectionId: string}[] = [
  {label: 'Imports', sectionId: 'api-imports'},
  {label: 'Signatures', sectionId: 'api-signatures'},
  {label: 'Rules', sectionId: 'api-rules'},
  {label: 'Reasons', sectionId: 'api-reasons'},
  {label: 'Comparison', sectionId: 'api-comparison'},
  {label: 'Messages', sectionId: 'api-messages'},
  {label: 'Countries', sectionId: 'api-countries'},
  {label: 'Configuration', sectionId: 'api-configuration'},
  {label: 'Types', sectionId: 'api-types'}
];

function readIbanMessage(validation_errors: ValidationErrors | null): string {
  const ibanError: unknown = validation_errors?.['fpIban'];
  if (!isObject(ibanError) || !('message' in ibanError)) {
    return '';
  }
  return isString(ibanError.message) ? ibanError.message : '';
}

function toMessageRow(locale: FpLocale): ReferenceRow {
  const messages = Object.fromEntries(REASON_SAMPLES.map((reason_sample) => [
    reason_sample.key,
    readIbanMessage(fpIban({locale})(new FormControl(reason_sample.value)))
  ]));
  return {
    language: LANGUAGE_NAMES.of(locale) ?? locale,
    ...messages,
    countryNotAllowed: readIbanMessage(fpIban(FpCountry.PL, {locale})(new FormControl('UA213223130000026007233566001'))),
    notation: readIbanMessage(fpIban({locale, strict: true})(new FormControl('ua213223130000026007233566001')))
  };
}

function toCountryRow([country_code, iban_rule]: readonly [string, (typeof IBAN_RULES)[string]]): ReferenceRow {
  return {
    member: country_code === KOSOVO_CODE ? 'XK (no FpCountry member)' : `FpCountry.${country_code}`,
    country: REGION_NAMES.of(country_code) ?? country_code,
    length: String(iban_rule?.length ?? ''),
    sepa: iban_rule?.isSepa === true ? 'Yes' : 'No',
    nationalCheck: iban_rule?.nationalCheck === undefined ? 'No' : 'Yes'
  };
}

@Component({
  selector: 'fp-iban-api',
  imports: [MatCardModule, ApiTable, CodeExample, ReferenceTable],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: '../../validator-page/validator-page.scss',
  templateUrl: './iban-api.html'
})
export class IbanApi {
  private readonly hostDocument = inject(DOCUMENT);

  protected readonly contentsLinks = CONTENTS_LINKS;
  protected readonly importRows = IBAN_IMPORT_ROWS;
  protected readonly reactiveSignatures = IBAN_REACTIVE_SIGNATURES;
  protected readonly signalSignatures = IBAN_SIGNAL_SIGNATURES;
  protected readonly parameterRows = IBAN_PARAMETER_ROWS;
  protected readonly optionRows = IBAN_OPTION_ROWS;
  protected readonly errorRows = IBAN_ERROR_ROWS;
  protected readonly errorExample = IBAN_ERROR_EXAMPLE;
  protected readonly reasonRows = IBAN_REASON_ROWS;
  protected readonly rules = IBAN_RULES_TEXT;
  protected readonly notationColumns = IBAN_NOTATION_COLUMNS;
  protected readonly notationRows = IBAN_NOTATION_ROWS;
  protected readonly comparisonColumns = COMPARISON_COLUMNS;
  protected readonly comparisonRows = COMPARISON_ROWS;
  protected readonly discriminationNote = IBAN_DISCRIMINATION_NOTE;
  protected readonly messagePriority = MESSAGE_PRIORITY;
  protected readonly messageForms = IBAN_MESSAGE_FORMS;
  protected readonly messageColumns = MESSAGE_COLUMNS;
  protected readonly messageRows = Object.values(FpLocale).map((locale) => toMessageRow(locale));
  protected readonly countryColumns = COUNTRY_COLUMNS;
  protected readonly countryRows = Object.entries(IBAN_RULES).map((rule_entry) => toCountryRow(rule_entry));
  protected readonly provideSignature = PROVIDE_FORM_PULSE_SIGNATURE;
  protected readonly provideExample = PROVIDE_FORM_PULSE_EXAMPLE;
  protected readonly configRows = FORM_PULSE_CONFIG_ROWS;
  protected readonly relatedTypeRows = RELATED_TYPE_ROWS;

  protected scrollToSection(section_id: string): void {
    this.hostDocument.getElementById(section_id)?.scrollIntoView({behavior: 'smooth', block: 'start'});
  }
}
