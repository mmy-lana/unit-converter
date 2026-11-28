import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app';
import { ConverterService } from './core/services/converter-state.service';
import { WeightConverterComponent } from './features/weight/weight-converter.component';
import { TempConverterComponent } from './features/temp/temp-converter.component';
import { DataConverterComponent } from './features/data/data-converter.component';
import { LengthConverterComponent } from './features/length/length-converter.component';
import { AreaConverterComponent } from './features/area/area-converter.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the app title', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Unit Converter');
  });
});

/**
 * 36-fixture conversion-math suite for ConverterService.
 *
 * Ground truth: NIST international yard-and-pound (lb = 453.59237 g,
 * oz = 28.349523125 g, st = 6350.29318 g, ac = 4046.8564224 m²,
 * ft² = 0.09290304 m²), SI prefixes, binary (IEC) data units, and the
 * exact Celsius/Fahrenheit/Kelvin relations.
 *
 * ConverterService strips results to 12 significant digits
 * (`parseFloat(n.toPrecision(12))`), so fixtures are asserted with a
 * relative tolerance of 1e-9 (well below any wrong-constant error, well
 * above the 1e-11 strip error). The five NIST-exact canonical values that
 * BATCH-02 must display verbatim are additionally asserted with exact
 * equality: the math already returns them exactly.
 */
describe('ConverterService — 36-fixture conversion-math suite', () => {
  type Category = 'weight' | 'temp' | 'data' | 'length' | 'area';

  interface MathFixture {
    category: Category;
    from: string;
    to: string;
    input: number;
    expected: number;
    note: string;
  }

  const fixtures: MathFixture[] = [
    // --- Weight (10 fixtures; base = 1 g) ---
    { category: 'weight', from: 'kg', to: 'g', input: 1, expected: 1000, note: '1 kg = 1000 g' },
    { category: 'weight', from: 'kg', to: 'lb', input: 1, expected: 2.204622621848776, note: 'NIST: 1 kg = 1/0.45359237 lb' },
    { category: 'weight', from: 'lb', to: 'kg', input: 1, expected: 0.45359237, note: 'NIST exact pound (UI-003 canonical)' },
    { category: 'weight', from: 'oz', to: 'g', input: 1, expected: 28.349523125, note: 'NIST exact ounce (UI-003 canonical)' },
    { category: 'weight', from: 'st', to: 'kg', input: 1, expected: 6.35029318, note: 'NIST exact stone (UI-003 canonical)' },
    { category: 'weight', from: 't', to: 'kg', input: 1, expected: 1000, note: '1 metric ton = 1000 kg' },
    { category: 'weight', from: 'mg', to: 'g', input: 1, expected: 0.001, note: '1 mg = 0.001 g' },
    { category: 'weight', from: 'lb', to: 'kg', input: 14, expected: 6.35029318, note: '14 lb = 1 st' },
    { category: 'weight', from: 'oz', to: 'lb', input: 16, expected: 1, note: '16 oz = 1 lb' },
    { category: 'weight', from: 'g', to: 'kg', input: 1000, expected: 1, note: '1000 g = 1 kg' },

    // --- Temperature (8 fixtures; exact C/F/K relations) ---
    { category: 'temp', from: 'C', to: 'K', input: 0, expected: 273.15, note: '0 °C = 273.15 K' },
    { category: 'temp', from: 'C', to: 'F', input: 100, expected: 212, note: '100 °C = 212 °F' },
    { category: 'temp', from: 'F', to: 'C', input: 32, expected: 0, note: '32 °F = 0 °C' },
    { category: 'temp', from: 'C', to: 'F', input: -40, expected: -40, note: '-40 °C = -40 °F crossover' },
    { category: 'temp', from: 'K', to: 'C', input: 273.15, expected: 0, note: '273.15 K = 0 °C' },
    { category: 'temp', from: 'F', to: 'C', input: 98.6, expected: 37, note: '98.6 °F = 37 °C' },
    { category: 'temp', from: 'K', to: 'C', input: 0, expected: -273.15, note: '0 K = absolute zero = -273.15 °C' },
    { category: 'temp', from: 'C', to: 'K', input: 1, expected: 274.15, note: '1 °C = 274.15 K' },

    // --- Data (7 fixtures; binary IEC ladder, base = 1 B) ---
    { category: 'data', from: 'KB', to: 'B', input: 1, expected: 1024, note: '1 KB = 1024 B' },
    { category: 'data', from: 'MB', to: 'B', input: 1, expected: 1048576, note: '1 MB = 1024^2 B' },
    { category: 'data', from: 'GB', to: 'MB', input: 1, expected: 1024, note: '1 GB = 1024 MB' },
    { category: 'data', from: 'TB', to: 'GB', input: 1, expected: 1024, note: '1 TB = 1024 GB' },
    { category: 'data', from: 'PB', to: 'TB', input: 1, expected: 1024, note: '1 PB = 1024 TB' },
    { category: 'data', from: 'EB', to: 'B', input: 1, expected: 1152921504606846976, note: '1 EB = 2^60 B' },
    { category: 'data', from: 'GB', to: 'MB', input: 2, expected: 2048, note: '2 GB = 2048 MB' },

    // --- Length (7 fixtures; international yard-and-pound, base = 1 m) ---
    { category: 'length', from: 'in', to: 'cm', input: 1, expected: 2.54, note: '1 in = 2.54 cm (exact)' },
    { category: 'length', from: 'ft', to: 'm', input: 1, expected: 0.3048, note: '1 ft = 0.3048 m (exact)' },
    { category: 'length', from: 'yd', to: 'm', input: 1, expected: 0.9144, note: '1 yd = 0.9144 m (exact)' },
    { category: 'length', from: 'mi', to: 'km', input: 1, expected: 1.609344, note: '1 mi = 1609.344 m (exact)' },
    { category: 'length', from: 'km', to: 'm', input: 1, expected: 1000, note: '1 km = 1000 m' },
    { category: 'length', from: 'nm', to: 'm', input: 1, expected: 1e-9, note: '1 nm = 1e-9 m' },
    { category: 'length', from: 'ft', to: 'm', input: 100, expected: 30.48, note: '100 ft = 30.48 m' },

    // --- Area (4 fixtures; base = 1 m²) ---
    { category: 'area', from: 'ac', to: 'm2', input: 1, expected: 4046.8564224, note: 'NIST exact acre (UI-003 canonical)' },
    { category: 'area', from: 'ft2', to: 'm2', input: 1, expected: 0.09290304, note: 'NIST exact square foot (UI-003 canonical)' },
    { category: 'area', from: 'ha', to: 'm2', input: 1, expected: 10000, note: '1 ha = 10000 m²' },
    { category: 'area', from: 'km2', to: 'cm2', input: 1, expected: 1e10, note: '1 km² = 1e10 cm²' },
  ];

  /** Exact canonical values BATCH-02 must be able to render verbatim. */
  const canonicalExact = [
    { category: 'weight' as Category, from: 'lb', to: 'kg', input: 1, expected: 0.45359237 },
    { category: 'weight' as Category, from: 'oz', to: 'g', input: 1, expected: 28.349523125 },
    { category: 'weight' as Category, from: 'st', to: 'kg', input: 1, expected: 6.35029318 },
    { category: 'area' as Category, from: 'ac', to: 'm2', input: 1, expected: 4046.8564224 },
    { category: 'area' as Category, from: 'ft2', to: 'm2', input: 1, expected: 0.09290304 },
  ];

  let service: ConverterService;

  beforeEach(() => {
    service = new ConverterService();
  });

  function convert(f: { category: Category; from: string; to: string; input: number }): number {
    switch (f.category) {
      case 'weight': return service.convertWeight(f.input, f.from, f.to);
      case 'temp': return service.convertTemperature(f.input, f.from, f.to);
      case 'data': return service.convertData(f.input, f.from, f.to);
      case 'length': return service.convertLength(f.input, f.from, f.to);
      case 'area': return service.convertArea(f.input, f.from, f.to);
    }
  }

  it('covers 36 fixtures across all 5 categories', () => {
    expect(fixtures.length).toBe(36);
    const categories = new Set(fixtures.map((f) => f.category));
    expect(categories.size).toBe(5);
  });

  for (const f of fixtures) {
    it(`${f.category}: ${f.input} ${f.from} -> ${f.to} = ${f.expected} (${f.note})`, () => {
      const actual = convert(f);
      expect(Number.isFinite(actual)).toBe(true);
      // Relative tolerance 1e-9: the 12-significant-digit strip error is
      // ~1e-11; any wrong conversion constant is off far more than this.
      const relError = Math.abs(actual - f.expected) / Math.max(Math.abs(f.expected), Number.MIN_VALUE);
      expect(relError).toBeLessThan(1e-9);
    });
  }

  it('returns the 5 NIST-exact canonical values bit-exactly (UI-003 display fix anchor)', () => {
    for (const f of canonicalExact) {
      expect(convert(f)).toBe(f.expected);
    }
  });

  it('unknown target unit resolves to 0 without throwing', () => {
    expect(service.convertWeight(1, 'kg', 'nope')).toBe(0);
    expect(service.convertLength(1, 'm', 'nope')).toBe(0);
    expect(service.convertArea(1, 'm2', 'nope')).toBe(0);
    expect(service.convertData(1, 'B', 'nope')).toBe(0);
    expect(service.convertTemperature(1, 'C', 'nope')).toBe(0);
  });
});

/**
 * Display-correctness suite (BATCH-02 — UI-002 / UI-003).
 *
 * Locks the documented display policy of ConverterService.formatResult:
 * explicit empty state instead of `0`, exact canonical strings verbatim,
 * and consistent scientific notation outside the 1e-6 .. 1e15 plain range.
 * Component tests assert the DOM text the user actually sees.
 */
describe('Display correctness — UI-002 / UI-003 (BATCH-02)', () => {
  type ConverterSignals = {
    inputValue: { set(value: number | null): void };
    fromUnit: { set(value: string): void };
    toUnit: { set(value: string): void };
  };

  let service: ConverterService;

  beforeEach(() => {
    service = new ConverterService();
  });

  async function displayOf(
    type: new (...args: any[]) => ConverterSignals,
    setup: (c: ConverterSignals) => void,
  ): Promise<string> {
    TestBed.resetTestingModule();
    await TestBed.configureTestingModule({ imports: [type] }).compileComponents();
    const fixture = TestBed.createComponent(type);
    setup(fixture.componentInstance);
    fixture.detectChanges();
    const span = (fixture.nativeElement as HTMLElement).querySelector('.font-mono');
    return (span?.textContent ?? '').trim();
  }

  it('renders the 5 NIST-exact canonical conversions as exact strings (UI-003)', () => {
    expect(service.formatResult(service.convertWeight(1, 'lb', 'kg'))).toBe('0.45359237');
    expect(service.formatResult(service.convertWeight(1, 'oz', 'g'))).toBe('28.349523125');
    expect(service.formatResult(service.convertWeight(1, 'st', 'kg'))).toBe('6.35029318');
    expect(service.formatResult(service.convertArea(1, 'ac', 'm2'))).toBe('4046.8564224');
    expect(service.formatResult(service.convertArea(1, 'ft2', 'm2'))).toBe('0.09290304');
  });

  it('weight DOM: 1 lb -> kg displays 0.45359237', async () => {
    expect(
      await displayOf(WeightConverterComponent, (c) => {
        c.fromUnit.set('lb');
        c.toUnit.set('kg');
        c.inputValue.set(1);
      }),
    ).toBe('0.45359237');
  });

  it('weight DOM: 1 oz -> g displays 28.349523125', async () => {
    expect(
      await displayOf(WeightConverterComponent, (c) => {
        c.fromUnit.set('oz');
        c.toUnit.set('g');
        c.inputValue.set(1);
      }),
    ).toBe('28.349523125');
  });

  it('weight DOM: 1 st -> kg displays 6.35029318', async () => {
    expect(
      await displayOf(WeightConverterComponent, (c) => {
        c.fromUnit.set('st');
        c.toUnit.set('kg');
        c.inputValue.set(1);
      }),
    ).toBe('6.35029318');
  });

  it('area DOM: 1 ac -> m2 displays 4046.8564224', async () => {
    expect(
      await displayOf(AreaConverterComponent, (c) => {
        c.fromUnit.set('ac');
        c.toUnit.set('m2');
        c.inputValue.set(1);
      }),
    ).toBe('4046.8564224');
  });

  it('area DOM: 1 ft2 -> m2 displays 0.09290304', async () => {
    expect(
      await displayOf(AreaConverterComponent, (c) => {
        c.fromUnit.set('ft2');
        c.toUnit.set('m2');
        c.inputValue.set(1);
      }),
    ).toBe('0.09290304');
  });

  it('empty/invalid input renders no numeric result (UI-002)', () => {
    expect(service.formatResult(null)).toBe('');
    expect(service.formatResult(Number.NaN)).toBe('');
  });

  it('every converter DOM shows an explicit empty state instead of 0', async () => {
    for (const type of [
      WeightConverterComponent,
      TempConverterComponent,
      DataConverterComponent,
      LengthConverterComponent,
      AreaConverterComponent,
    ]) {
      expect(await displayOf(type, (c) => c.inputValue.set(null))).toBe('—');
    }
  });

  it('zero input renders 0, distinguishable from the empty state', () => {
    expect(service.formatResult(0)).toBe('0');
  });

  it('sub-display-precision results render scientific, never 0 (UI-002 edge battery)', () => {
    expect(service.formatResult(service.convertWeight(1e-15, 'kg', 'g'))).toBe('1e-12');
    expect(service.formatResult(service.convertWeight(1e-15, 'kg', 'mg'))).toBe('1e-9');
    expect(service.formatResult(service.convertLength(1e-15, 'm', 'km'))).toBe('1e-18');
  });

  it('out-of-range magnitudes render scientific consistently', () => {
    expect(service.formatResult(service.convertLength(1e15, 'm', 'nm'))).toBe('1e+24');
    expect(service.formatResult(service.convertArea(1e15, 'km2', 'cm2'))).toBe('1e+25');
    expect(service.formatResult(service.convertTemperature(1e308, 'C', 'K'))).toBe('1e+308');
  });

  it('overflow renders an explicit infinity state', () => {
    expect(service.formatResult(service.convertWeight(1e308, 'kg', 'mg'))).toBe('∞');
  });
});
