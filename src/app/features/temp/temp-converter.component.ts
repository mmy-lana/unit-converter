import { Component, computed, inject, signal } from '@angular/core';
import { CardComponent } from '../../shared/components/card/card.component';
import { InputComponent } from '../../shared/components/input/input.component';
import { SelectComponent } from '../../shared/components/select/select.component';
import { TEMP_UNITS } from '../../core/models/unit.model';
import { ConverterService } from '../../core/services/converter-state.service';

@Component({
  selector: 'app-temp-converter',
  standalone: true,
  imports: [CardComponent, InputComponent, SelectComponent],
  template: `
    <app-card title="Temperature Engine">
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div class="flex flex-col gap-3">
          <app-select 
            label="From Unit" 
            [options]="units" 
            [(selected)]="fromUnit"
          />
          <app-input 
            label="Source Value" 
            [suffix]="fromSymbol()" 
            [errorMessage]="validationMessage()"
            [(value)]="inputValue"
          />
        </div>

        <div class="flex flex-col gap-3">
          <app-select 
            label="To Unit" 
            [options]="units" 
            [(selected)]="toUnit"
          />
          <div class="flex flex-col">
            <span id="temp-result-label" class="text-2xs font-medium text-neutral-400 uppercase tracking-wider mb-1">
              Resulting Value
            </span>
            <div role="status" aria-live="polite" aria-atomic="true" aria-labelledby="temp-result-label" class="flex h-9.5 items-center justify-between rounded-lg border border-neutral-100 bg-neutral-100/50 px-3 text-sm font-semibold text-neutral-800 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
              @if (validationMessage()) {
                <span class="font-mono text-red-600 dark:text-red-400">{{ validationMessage() }}</span>
              } @else {
                <span class="font-mono">{{ resultText() || '—' }}</span>
              }
              <span class="text-neutral-400 text-xs">{{ toSymbol() }}</span>
            </div>
          </div>
        </div>
      </div>
    </app-card>
  `
})
export class TempConverterComponent {
  private converterService = inject(ConverterService);

  units = TEMP_UNITS;
  fromUnit = signal<string>('C');
  toUnit = signal<string>('F');
  inputValue = signal<number | null>(0);

  fromSymbol = computed(() => this.units.find(u => u.value === this.fromUnit())?.symbol || '');
  toSymbol = computed(() => this.units.find(u => u.value === this.toUnit())?.symbol || '');

  /** Absolute zero per source unit (UI-005): 0 K / -273.15 °C / -459.67 °F. */
  private readonly absoluteZero: Record<string, number> = {
    C: -273.15,
    F: -459.67,
    K: 0
  };

  isBelowAbsoluteZero = computed(() => {
    const val = this.inputValue();
    if (val === null || Number.isNaN(val)) return false;
    const min = this.absoluteZero[this.fromUnit()];
    return min !== undefined && val < min;
  });

  validationMessage = computed(() => {
    if (!this.isBelowAbsoluteZero()) return '';
    const min = this.absoluteZero[this.fromUnit()];
    return `Below absolute zero (minimum ${min} ${this.fromSymbol()})`;
  });

  result = computed<number | null>(() => {
    const val = this.inputValue();
    if (val === null || Number.isNaN(val) || this.isBelowAbsoluteZero()) return null;
    return this.converterService.convertTemperature(val, this.fromUnit(), this.toUnit());
  });

  resultText = computed(() => this.converterService.formatResult(this.result()));
}