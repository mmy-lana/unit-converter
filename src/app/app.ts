import { Component, signal } from '@angular/core';
import { ConverterType } from './core/models/unit.model';
import { WeightConverterComponent } from './features/weight/weight-converter.component';
import { TempConverterComponent } from './features/temp/temp-converter.component';
import { DataConverterComponent } from './features/data/data-converter.component';
import { LengthConverterComponent } from './features/length/length-converter.component';
import { AreaConverterComponent } from './features/area/area-converter.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    WeightConverterComponent,
    TempConverterComponent,
    DataConverterComponent,
    LengthConverterComponent,
    AreaConverterComponent
  ],
  template: `
    <div class="min-h-screen bg-neutral-50 px-4 py-8 text-neutral-950 select-none dark:bg-neutral-950 dark:text-neutral-50">
      <div class="mx-auto max-w-lg">
        
        <!-- App Header -->
        <header class="mb-6 text-center">
          <span class="inline-flex items-center gap-1.5 rounded-full bg-neutral-900 px-2 py-0.5 text-3xs font-semibold tracking-wider text-white uppercase dark:bg-neutral-100 dark:text-neutral-900">
            Utility Core v2.0
          </span>
          <h1 class="mt-2 text-xl font-black tracking-tight uppercase">
            Unit Converter
          </h1>
          <p class="text-xs text-neutral-400">
            Compact weight, temperature, data, length, and area converters
          </p>
        </header>

        <!-- Segmented Tab Control -->
        <div class="mb-4 grid grid-cols-5 gap-1 rounded-lg bg-neutral-200/60 p-1 dark:bg-neutral-900">
          <button
            (click)="activeTab.set('weight')"
            [class]="tabClass(activeTab() === 'weight')"
          >
            Weight
          </button>
          <button
            (click)="activeTab.set('temp')"
            [class]="tabClass(activeTab() === 'temp')"
          >
            Temp
          </button>
          <button
            (click)="activeTab.set('data')"
            [class]="tabClass(activeTab() === 'data')"
          >
            Data
          </button>
          <button
            (click)="activeTab.set('length')"
            [class]="tabClass(activeTab() === 'length')"
          >
            Len
          </button>
          <button
            (click)="activeTab.set('area')"
            [class]="tabClass(activeTab() === 'area')"
          >
            Area
          </button>
        </div>

        <!-- Render Target View -->
        <main class="transition-all duration-150">
          @switch (activeTab()) {
            @case ('weight') {
              <app-weight-converter />
            }
            @case ('temp') {
              <app-temp-converter />
            }
            @case ('data') {
              <app-data-converter />
            }
            @case ('length') {
              <app-length-converter />
            }
            @case ('area') {
              <app-area-converter />
            }
          }
        </main>

        <!-- Compact Footer -->
        <footer class="mt-8 text-center text-3xs text-neutral-400 uppercase tracking-widest">
          Engineered with Angular & Tailwind CSS
        </footer>

      </div>
    </div>
  `
})
export class AppComponent {
  activeTab = signal<ConverterType>('weight');

  tabClass(isActive: boolean): string {
    const base = 'rounded-md py-1.5 text-2xs font-extrabold tracking-wider uppercase transition-all duration-150 cursor-pointer text-center';
    const active = 'bg-white text-neutral-900 shadow-xs dark:bg-neutral-800 dark:text-white';
    const inactive = 'text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white';
    return `${base} ${isActive ? active : inactive}`;
  }
}