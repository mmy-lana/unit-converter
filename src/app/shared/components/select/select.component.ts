import { Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Unit } from '../../../core/models/unit.model';

let nextSelectId = 0;

@Component({
  selector: 'app-select',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="w-full">
      @if (label()) {
        <label [attr.for]="controlId" class="block text-2xs font-medium text-neutral-400 uppercase tracking-wider mb-1">
          {{ label() }}
        </label>
      }
      <select
        [id]="controlId"
        [(ngModel)]="selected"
        class="w-full cursor-pointer rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2 text-xs font-semibold text-neutral-800 transition-all focus:border-neutral-900 focus:bg-white focus:outline-hidden dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100 dark:focus:border-neutral-100"
      >
        @for (option of options(); track option.value) {
          <option [value]="option.value">
            {{ option.label }} ({{ option.symbol }})
          </option>
        }
      </select>
    </div>
  `
})
export class SelectComponent {
  readonly controlId = `app-select-${++nextSelectId}`;

  selected = model<string>('');
  options = input.required<Unit[]>();
  label = input<string>('');
}