import { Component, computed, inject, signal } from '@angular/core';
import { CardComponent } from '../../shared/components/card/card.component';
import { InputComponent } from '../../shared/components/input/input.component';
import { SelectComponent } from '../../shared/components/select/select.component';
import { LENGTH_UNITS } from '../../core/models/unit.model';
import { ConverterService } from '../../core/services/converter-state.service';

@Component({
	selector: 'app-length-converter',
	standalone: true,
	imports: [CardComponent, InputComponent, SelectComponent],
	template: `
    <app-card title="Length / Distance Engine">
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
            <span id="length-result-label" class="text-2xs font-medium text-neutral-400 uppercase tracking-wider mb-1">
              Resulting Value
            </span>
            <div role="status" aria-live="polite" aria-atomic="true" aria-labelledby="length-result-label" class="flex h-9.5 items-center justify-between rounded-lg border border-neutral-100 bg-neutral-100/50 px-3 text-sm font-semibold text-neutral-800 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
              <span class="font-mono overflow-x-auto whitespace-nowrap mr-1 select-all scrollbar-none">{{ resultText() || '—' }}</span>
              <span class="text-neutral-400 text-xs shrink-0 select-none">{{ toSymbol() }}</span>
            </div>
          </div>
        </div>
      </div>
    </app-card>
  `
})
export class LengthConverterComponent {
	private converterService = inject(ConverterService);

	units = LENGTH_UNITS;
	fromUnit = signal<string>('m');
	toUnit = signal<string>('nm');
	inputValue = signal<number | null>(1);

	fromSymbol = computed(() => this.units.find(u => u.value === this.fromUnit())?.symbol || '');
	toSymbol = computed(() => this.units.find(u => u.value === this.toUnit())?.symbol || '');

	result = computed<number | null>(() => {
		const val = this.inputValue();
		if (val === null || Number.isNaN(val)) return null;
		return this.converterService.convertLength(val, this.fromUnit(), this.toUnit());
	});

	resultText = computed(() => this.converterService.formatResult(this.result()));
}