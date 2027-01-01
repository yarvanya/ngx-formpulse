import {DOCUMENT} from '@angular/common';
import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {FormControl, type ValidationErrors} from '@angular/forms';
import {MatCardModule} from '@angular/material/card';
import {type FpMobilePhoneRule, FpLocale, fpMobilePhone} from 'ngx-formpulse';
import {fpMobilePhoneAll, fpMobilePhonePl, fpMobilePhoneUa} from 'ngx-formpulse/mobile-phones';
import {isObject, isString} from '../../utilities/core.utility';
import {type ApiRow, ApiTable} from '../../validator-page/api-table';
import {CodeExample} from '../../validator-page/code-example';
import {FORM_PULSE_CONFIG_ROWS, MESSAGE_PRIORITY, PROVIDE_FORM_PULSE_EXAMPLE, PROVIDE_FORM_PULSE_SIGNATURE, RELATED_TYPE_ROWS} from '../../validator-page/form-pulse-documentation';
import {type ReferenceColumn, type ReferenceRow, ReferenceTable} from '../../validator-page/reference-table';
import {
  COMPARISON_COLUMNS,
  COMPARISON_ROWS,
  MOBILE_PHONE_ERROR_EXAMPLE,
  MOBILE_PHONE_ERROR_ROWS,
  MOBILE_PHONE_MESSAGE_FORMS,
  MOBILE_PHONE_FORMAT_COLUMNS,
  MOBILE_PHONE_FORMAT_ROWS,
  MOBILE_PHONE_OPTION_ROWS,
  MOBILE_PHONE_PARAMETER_ROWS,
  MOBILE_PHONE_REACTIVE_SIGNATURE,
  MOBILE_PHONE_REASON_ROWS,
  MOBILE_PHONE_RULES_TEXT,
  MOBILE_PHONE_SIGNAL_SIGNATURE,
  MOBILE_PHONE_SIZE_TEXT
} from './mobile-phone-documentation';

const LANGUAGE_NAMES = new Intl.DisplayNames(['en'], {type: 'language'});
const REGION_NAMES = new Intl.DisplayNames(['en'], {type: 'region'});

const IMPORT_ROWS: readonly ApiRow[] = [
  {name: 'fpMobilePhone', type: 'ngx-formpulse', required: 'Reactive Forms', defaultValue: '—', description: 'Validator factory returning a ValidatorFn.'},
  {name: 'fpMobilePhone', type: 'ngx-formpulse/signals', required: 'Signal Forms', defaultValue: '—', description: 'Schema rule applied with validate() inside form().'},
  {name: 'fpMobilePhoneUa … fpMobilePhoneAll', type: 'ngx-formpulse/mobile-phones', required: 'Yes', defaultValue: '—', description: 'Mobile-number rules, one export per country; only imported rules reach the bundle.'},
  {name: 'FpPhoneRequirement, FpPhonePrefix, FpPhoneSeparator', type: 'ngx-formpulse', required: 'Optional', defaultValue: '—', description: 'Values of the formatting options.'},
  {name: 'FpMobilePhoneOptions, FpMobilePhoneRule, FpMobilePhoneRules', type: 'ngx-formpulse', required: 'Types', defaultValue: '—', description: 'Options and rule types.'},
  {name: 'FpMobilePhoneError, FpMobilePhoneErrorReason', type: 'ngx-formpulse', required: 'Types', defaultValue: '—', description: 'Error and reason types.'}
];

const MESSAGE_SAMPLES: readonly {readonly key: string; readonly value: string; readonly rules: FpMobilePhoneRule | readonly FpMobilePhoneRule[]}[] = [
  {key: 'characters', value: '+380 50 ABC', rules: fpMobilePhoneUa},
  {key: 'callingCode', value: '050 123 45 67', rules: [fpMobilePhoneUa, fpMobilePhonePl]},
  {key: 'country', value: '+48 512 345 678', rules: fpMobilePhoneUa},
  {key: 'length', value: '+38050123456', rules: fpMobilePhoneUa},
  {key: 'notMobile', value: '+380441234567', rules: fpMobilePhoneUa}
];

const MESSAGE_COLUMNS: readonly ReferenceColumn[] = [
  {key: 'language', header: 'Language', isCode: false},
  ...MESSAGE_SAMPLES.map((message_sample) => ({key: message_sample.key, header: message_sample.key, isCode: false}))
];

const COUNTRY_COLUMNS: readonly ReferenceColumn[] = [
  {key: 'rule', header: 'Import', isCode: true},
  {key: 'country', header: 'Country', isCode: false},
  {key: 'callingCode', header: 'Calling code', isCode: true},
  {key: 'lengths', header: 'Mobile digits', isCode: false},
  {key: 'example', header: 'Example', isCode: true}
];

const CONTENTS_LINKS: readonly {readonly label: string; readonly sectionId: string}[] = [
  {label: 'Imports', sectionId: 'api-imports'},
  {label: 'Signatures', sectionId: 'api-signatures'},
  {label: 'Rules', sectionId: 'api-rules'},
  {label: 'Reasons', sectionId: 'api-reasons'},
  {label: 'Bundle size', sectionId: 'api-size'},
  {label: 'Messages', sectionId: 'api-messages'},
  {label: 'Countries', sectionId: 'api-countries'},
  {label: 'Configuration', sectionId: 'api-configuration'},
  {label: 'Types', sectionId: 'api-types'}
];

function readPhoneMessage(validation_errors: ValidationErrors | null): string {
  const phoneError: unknown = validation_errors?.['fpMobilePhone'];
  if (!isObject(phoneError) || !('message' in phoneError)) {
    return '';
  }
  return isString(phoneError.message) ? phoneError.message : '';
}

function toMessageRow(locale: FpLocale): ReferenceRow {
  return {
    language: LANGUAGE_NAMES.of(locale) ?? locale,
    ...Object.fromEntries(MESSAGE_SAMPLES.map((message_sample) => [
      message_sample.key,
      readPhoneMessage(fpMobilePhone(message_sample.rules, {locale})(new FormControl(message_sample.value)))
    ]))
  };
}

function toRuleName(country: string): string {
  return `fpMobilePhone${country.charAt(0)}${country.slice(1).toLowerCase()}`;
}

function toCountryRow(mobile_rule: FpMobilePhoneRule): ReferenceRow {
  return {
    rule: toRuleName(mobile_rule.country),
    country: REGION_NAMES.of(mobile_rule.country) ?? mobile_rule.country,
    callingCode: `+${mobile_rule.callingCode}`,
    lengths: mobile_rule.lengths.join(', '),
    example: `+${mobile_rule.callingCode}${mobile_rule.example}`
  };
}

@Component({
  selector: 'fp-mobile-phone-api',
  imports: [MatCardModule, ApiTable, CodeExample, ReferenceTable],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: '../../validator-page/validator-page.scss',
  templateUrl: './mobile-phone-api.html'
})
export class MobilePhoneApi {
  private readonly hostDocument = inject(DOCUMENT);

  protected readonly contentsLinks = CONTENTS_LINKS;
  protected readonly importRows = IMPORT_ROWS;
  protected readonly reactiveSignature = MOBILE_PHONE_REACTIVE_SIGNATURE;
  protected readonly signalSignature = MOBILE_PHONE_SIGNAL_SIGNATURE;
  protected readonly parameterRows = MOBILE_PHONE_PARAMETER_ROWS;
  protected readonly optionRows = MOBILE_PHONE_OPTION_ROWS;
  protected readonly errorRows = MOBILE_PHONE_ERROR_ROWS;
  protected readonly errorExample = MOBILE_PHONE_ERROR_EXAMPLE;
  protected readonly reasonRows = MOBILE_PHONE_REASON_ROWS;
  protected readonly rules = MOBILE_PHONE_RULES_TEXT;
  protected readonly formatColumns = MOBILE_PHONE_FORMAT_COLUMNS;
  protected readonly formatRows = MOBILE_PHONE_FORMAT_ROWS;
  protected readonly sizeText = MOBILE_PHONE_SIZE_TEXT;
  protected readonly comparisonColumns = COMPARISON_COLUMNS;
  protected readonly comparisonRows = COMPARISON_ROWS;
  protected readonly messagePriority = MESSAGE_PRIORITY;
  protected readonly messageForms = MOBILE_PHONE_MESSAGE_FORMS;
  protected readonly messageColumns = MESSAGE_COLUMNS;
  protected readonly messageRows = Object.values(FpLocale).map((locale) => toMessageRow(locale));
  protected readonly countryColumns = COUNTRY_COLUMNS;
  protected readonly countryRows = fpMobilePhoneAll.map((mobile_rule) => toCountryRow(mobile_rule));
  protected readonly provideSignature = PROVIDE_FORM_PULSE_SIGNATURE;
  protected readonly provideExample = PROVIDE_FORM_PULSE_EXAMPLE;
  protected readonly configRows = FORM_PULSE_CONFIG_ROWS;
  protected readonly relatedTypeRows = RELATED_TYPE_ROWS;

  protected scrollToSection(section_id: string): void {
    this.hostDocument.getElementById(section_id)?.scrollIntoView({behavior: 'smooth', block: 'start'});
  }
}
