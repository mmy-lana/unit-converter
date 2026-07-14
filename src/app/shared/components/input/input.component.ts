import { Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="relative w-full">
      @if (label()) {
        <label class="block text-2xs font-medium text-neutral-400 uppercase tracking-wider mb-1">
          {{ label() }}
        </label>
      }
      <div class="relative flex items-center">
        <input
          type="number"
          [placeholder]="placeholder()"
          [(ngModel)]="value"
          class="w-full rounded-lg border border-neutral-200 bg-neutral-50 pl-3 pr-12 py-2 text-sm font-semibold text-neutral-800 transition-all focus:border-neutral-900 focus:bg-white focus:ring-1 focus:ring-neutral-900 focus:outline-hidden dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100 dark:focus:border-neutral-100 dark:focus:ring-neutral-100 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
        />
        @if (suffix()) {
          <span class="absolute right-3 text-xs font-semibold text-neutral-400 select-none">
            {{ suffix() }}
          </span>
        }
      </div>
    </div>
  `
})
export class InputComponent {
  value = model<number | null>(0);
  label = input<string>('');
  placeholder = input<string>('0');
  suffix = input<string>('');
}