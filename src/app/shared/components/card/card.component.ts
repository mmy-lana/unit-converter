import { Component, input } from '@angular/core';

@Component({
  selector: 'app-card',
  standalone: true,
  template: `
    <div class="rounded-xl border border-neutral-200 bg-white p-4 shadow-xs dark:border-neutral-800 dark:bg-neutral-900">
      @if (title()) {
        <h3 class="mb-3 text-xs font-semibold tracking-wider text-neutral-500 uppercase dark:text-neutral-400">
          {{ title() }}
        </h3>
      }
      <ng-content></ng-content>
    </div>
  `
})
export class CardComponent {
  title = input<string>('');
}