import {DOCUMENT} from '@angular/common';
import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {FormControl, type ValidationErrors} from '@angular/forms';
import {MatCardModule} from '@angular/material/card';
import {FpLocale, fpUrl} from 'ngx-formpulse';
import {isObject, isString} from '../../utilities/core.utility';
import {ApiTable} from '../../validator-page/api-table';
import {CodeExample} from '../../validator-page/code-example';
import {FORM_PULSE_CONFIG_ROWS, MESSAGE_PRIORITY, PROVIDE_FORM_PULSE_EXAMPLE, PROVIDE_FORM_PULSE_SIGNATURE, RELATED_TYPE_ROWS} from '../../validator-page/form-pulse-documentation';
import {type ReferenceColumn, type ReferenceRow, ReferenceTable} from '../../validator-page/reference-table';
import {
  COMPARISON_COLUMNS,
  COMPARISON_ROWS,
  CREDENTIALS_NOTE,
  URL_ERROR_EXAMPLE,
  URL_ERROR_ROWS,
  URL_IMPORT_ROWS,
  URL_MESSAGE_FORMS,
  URL_OPTION_ROWS,
  URL_PARAMETER_ROWS,
  URL_PROTOCOL_ROWS,
  URL_REACTIVE_SIGNATURE,
  URL_REASON_ROWS,
  URL_RULES,
  URL_SIGNAL_SIGNATURE
} from './url-documentation';

const LANGUAGE_NAMES = new Intl.DisplayNames(['en'], {type: 'language'});

const REASON_SAMPLES: readonly {readonly key: string; readonly value: string}[] = [
  {key: 'protocol', value: 'example.com'},
  {key: 'credentials', value: 'https://user@example.com'},
  {key: 'host', value: 'https://example'},
  {key: 'port', value: 'https://example.com:0'},
  {key: 'format', value: 'https://'}
];

const MESSAGE_COLUMNS: readonly ReferenceColumn[] = [
  {key: 'language', header: 'Language', isCode: false},
  {key: 'protocol', header: 'protocol', isCode: false},
  {key: 'credentials', header: 'credentials', isCode: false},
  {key: 'host', header: 'host', isCode: false},
  {key: 'port', header: 'port', isCode: false},
  {key: 'format', header: 'format', isCode: false}
];

const CONTENTS_LINKS: readonly {readonly label: string; readonly sectionId: string}[] = [
  {label: 'Imports', sectionId: 'api-imports'},
  {label: 'Signatures', sectionId: 'api-signatures'},
  {label: 'Rules', sectionId: 'api-rules'},
  {label: 'Reasons', sectionId: 'api-reasons'},
  {label: 'Protocols', sectionId: 'api-protocols'},
  {label: 'Comparison', sectionId: 'api-comparison'},
  {label: 'Messages', sectionId: 'api-messages'},
  {label: 'Configuration', sectionId: 'api-configuration'},
  {label: 'Types', sectionId: 'api-types'}
];

function readUrlMessage(validation_errors: ValidationErrors | null): string {
  const urlError: unknown = validation_errors?.['fpUrl'];
  if (!isObject(urlError) || !('message' in urlError)) {
    return '';
  }
  return isString(urlError.message) ? urlError.message : '';
}

function toMessageRow(locale: FpLocale): ReferenceRow {
  const messages = Object.fromEntries(REASON_SAMPLES.map((reason_sample) => [
    reason_sample.key,
    readUrlMessage(fpUrl({locale})(new FormControl(reason_sample.value)))
  ]));
  return {language: LANGUAGE_NAMES.of(locale) ?? locale, ...messages};
}

@Component({
  selector: 'fp-url-api',
  imports: [MatCardModule, ApiTable, CodeExample, ReferenceTable],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: '../../validator-page/validator-page.scss',
  templateUrl: './url-api.html'
})
export class UrlApi {
  private readonly hostDocument = inject(DOCUMENT);

  protected readonly contentsLinks = CONTENTS_LINKS;
  protected readonly importRows = URL_IMPORT_ROWS;
  protected readonly reactiveSignature = URL_REACTIVE_SIGNATURE;
  protected readonly signalSignature = URL_SIGNAL_SIGNATURE;
  protected readonly parameterRows = URL_PARAMETER_ROWS;
  protected readonly optionRows = URL_OPTION_ROWS;
  protected readonly errorRows = URL_ERROR_ROWS;
  protected readonly errorExample = URL_ERROR_EXAMPLE;
  protected readonly reasonRows = URL_REASON_ROWS;
  protected readonly protocolRows = URL_PROTOCOL_ROWS;
  protected readonly rules = URL_RULES;
  protected readonly credentialsNote = CREDENTIALS_NOTE;
  protected readonly comparisonColumns = COMPARISON_COLUMNS;
  protected readonly comparisonRows = COMPARISON_ROWS;
  protected readonly messagePriority = MESSAGE_PRIORITY;
  protected readonly messageForms = URL_MESSAGE_FORMS;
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
