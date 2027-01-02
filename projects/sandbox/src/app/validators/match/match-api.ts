import {DOCUMENT} from '@angular/common';
import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {FormControl, type ValidationErrors} from '@angular/forms';
import {MatCardModule} from '@angular/material/card';
import {FpLocale, FpMatchSubject, fpMatch} from 'ngx-formpulse';
import {isObject, isString} from '../../utilities/core.utility';
import {ApiTable} from '../../validator-page/api-table';
import {CodeExample} from '../../validator-page/code-example';
import {FORM_PULSE_CONFIG_ROWS, MESSAGE_PRIORITY, PROVIDE_FORM_PULSE_EXAMPLE, PROVIDE_FORM_PULSE_SIGNATURE, RELATED_TYPE_ROWS} from '../../validator-page/form-pulse-documentation';
import {type ReferenceColumn, type ReferenceRow, ReferenceTable} from '../../validator-page/reference-table';
import {
  COMPARISON_COLUMNS,
  COMPARISON_ROWS,
  MATCH_ERROR_EXAMPLE,
  MATCH_ERROR_ROWS,
  MATCH_IMPORT_ROWS,
  MATCH_MESSAGE_FORMS,
  MATCH_OPTION_ROWS,
  MATCH_PARAMETER_ROWS,
  MATCH_REACTIVE_SIGNATURE,
  MATCH_RULES,
  MATCH_SIGNAL_SIGNATURE,
  MATCH_SOURCES,
  MATCH_SUBJECT_ROWS
} from './match-documentation';

const LANGUAGE_NAMES = new Intl.DisplayNames(['en'], {type: 'language'});

const MESSAGE_COLUMNS: readonly ReferenceColumn[] = [
  {key: 'language', header: 'Language', isCode: false},
  {key: FpMatchSubject.Password, header: 'password', isCode: false},
  {key: FpMatchSubject.Email, header: 'email', isCode: false},
  {key: FpMatchSubject.Value, header: 'value', isCode: false}
];

const CONTENTS_LINKS: readonly {readonly label: string; readonly sectionId: string}[] = [
  {label: 'Imports', sectionId: 'api-imports'},
  {label: 'Signatures', sectionId: 'api-signatures'},
  {label: 'Rules', sectionId: 'api-rules'},
  {label: 'Subjects', sectionId: 'api-subjects'},
  {label: 'Comparison', sectionId: 'api-comparison'},
  {label: 'Messages', sectionId: 'api-messages'},
  {label: 'Configuration', sectionId: 'api-configuration'},
  {label: 'Types', sectionId: 'api-types'}
];

function readMatchMessage(validation_errors: ValidationErrors | null): string {
  const matchError: unknown = validation_errors?.['fpMatch'];
  if (!isObject(matchError) || !('message' in matchError)) {
    return '';
  }
  return isString(matchError.message) ? matchError.message : '';
}

function toMessageRow(locale: FpLocale): ReferenceRow {
  const messages = Object.fromEntries(Object.values(FpMatchSubject).map((subject) => [
    subject,
    readMatchMessage(fpMatch(new FormControl('a'), {subject, locale})(new FormControl('b')))
  ]));
  return {language: LANGUAGE_NAMES.of(locale) ?? locale, ...messages};
}

@Component({
  selector: 'fp-match-api',
  imports: [MatCardModule, ApiTable, CodeExample, ReferenceTable],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: '../../validator-page/validator-page.scss',
  templateUrl: './match-api.html'
})
export class MatchApi {
  private readonly hostDocument = inject(DOCUMENT);

  protected readonly contentsLinks = CONTENTS_LINKS;
  protected readonly importRows = MATCH_IMPORT_ROWS;
  protected readonly reactiveSignature = MATCH_REACTIVE_SIGNATURE;
  protected readonly signalSignature = MATCH_SIGNAL_SIGNATURE;
  protected readonly parameterRows = MATCH_PARAMETER_ROWS;
  protected readonly optionRows = MATCH_OPTION_ROWS;
  protected readonly errorRows = MATCH_ERROR_ROWS;
  protected readonly errorExample = MATCH_ERROR_EXAMPLE;
  protected readonly subjectRows = MATCH_SUBJECT_ROWS;
  protected readonly rules = MATCH_RULES;
  protected readonly comparisonColumns = COMPARISON_COLUMNS;
  protected readonly comparisonRows = COMPARISON_ROWS;
  protected readonly sources = MATCH_SOURCES;
  protected readonly messagePriority = MESSAGE_PRIORITY;
  protected readonly messageForms = MATCH_MESSAGE_FORMS;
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
