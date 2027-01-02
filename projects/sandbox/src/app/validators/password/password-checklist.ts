import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import type {FpPasswordErrorReason, FpPasswordOptions} from 'ngx-formpulse';

export interface PasswordChecklistItem {
  readonly reason: FpPasswordErrorReason;
  readonly label: string;
  readonly isMet: boolean;
}

const DEFAULT_MIN_LENGTH = 8;
const DEFAULT_MAX_LENGTH = 64;

function plural(count: number, one_form: string, other_form: string): string {
  return `${String(count)} ${count === 1 ? one_form : other_form}`;
}

export function buildChecklistItems(validator_options: FpPasswordOptions, failed_reasons: readonly FpPasswordErrorReason[]): PasswordChecklistItem[] {
  const minLength = validator_options.minLength ?? DEFAULT_MIN_LENGTH;
  const maxLength = validator_options.maxLength ?? DEFAULT_MAX_LENGTH;
  const rules: readonly (readonly [FpPasswordErrorReason, string, boolean])[] = [
    ['minLength', `At least ${plural(minLength, 'character', 'characters')}`, true],
    ['maxLength', `At most ${plural(maxLength, 'character', 'characters')}`, true],
    ['lowercase', plural(validator_options.minLowercase ?? 0, 'lowercase letter', 'lowercase letters'), (validator_options.minLowercase ?? 0) > 0],
    ['uppercase', plural(validator_options.minUppercase ?? 0, 'uppercase letter', 'uppercase letters'), (validator_options.minUppercase ?? 0) > 0],
    ['digit', plural(validator_options.minDigits ?? 0, 'digit', 'digits'), (validator_options.minDigits ?? 0) > 0],
    ['symbol', plural(validator_options.minSymbols ?? 0, 'symbol', 'symbols'), (validator_options.minSymbols ?? 0) > 0],
    ['whitespace', 'No spaces', validator_options.allowWhitespace === false],
    ['unicode', 'Only Latin letters, digits and symbols', validator_options.allowUnicode === false],
    ['repeated', `No character more than ${plural(validator_options.maxRepeatedCharacters ?? 0, 'time', 'times')} in a row`, validator_options.maxRepeatedCharacters !== undefined],
    ['common', 'Not a common password', (validator_options.forbiddenPasswords ?? []).length > 0]
  ];
  return rules
    .filter(([, , is_active]) => is_active)
    .map(([reason, label]) => ({reason, label, isMet: !failed_reasons.includes('format') && !failed_reasons.includes(reason)}));
}

@Component({
  selector: 'fp-password-checklist',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .checklist {
      display: grid;
      gap: var(--fp-space-small, 0.5rem);
      margin: var(--fp-space-medium, 1rem) 0 0;
      padding: 0;
      list-style: none;
    }

    .checklist-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--fp-invalid);
    }

    .checklist-item-met {
      color: var(--fp-valid);
    }

    .checklist-idle .checklist-item {
      color: var(--mat-sys-on-surface-variant);
    }
  `,
  template: `
    <ul class="checklist" [class.checklist-idle]="isIdle()" [attr.aria-label]="label()">
      @for (checklistItem of items(); track checklistItem.reason) {
        <li class="checklist-item" [class.checklist-item-met]="checklistItem.isMet" [attr.data-reason]="checklistItem.reason">
          <mat-icon aria-hidden="true">{{ isIdle() ? 'radio_button_unchecked' : (checklistItem.isMet ? 'check_circle' : 'cancel') }}</mat-icon>
          <span>{{ checklistItem.label }}</span>
          <span class="visually-hidden">{{ isIdle() ? '' : (checklistItem.isMet ? ': met' : ': not met') }}</span>
        </li>
      }
    </ul>
  `
})
export class PasswordChecklist {
  readonly label = input.required<string>();
  readonly options = input.required<FpPasswordOptions>();
  readonly reasons = input.required<readonly FpPasswordErrorReason[]>();
  readonly isIdle = input(false);

  protected readonly items = computed(() => buildChecklistItems(this.options(), this.reasons()));
}
