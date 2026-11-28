import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ConverterService {

  // Weight Multipliers relative to 1 Gram (g)
  private readonly weightRates: Record<string, number> = {
    g: 1,
    kg: 1000,
    mg: 0.001,
    t: 1000000,
    lb: 453.59237,
    oz: 28.349523125,
    st: 6350.29318
  };

  // Data Multipliers relative to 1 Byte (B)
  private readonly dataRates: Record<string, number> = {
    B: 1,
    KB: 1024,
    MB: 1024 ** 2,
    GB: 1024 ** 3,
    TB: 1024 ** 4,
    PB: 1024 ** 5,
    EB: 1024 ** 6
  };

  // Length Multipliers relative to 1 Meter (m)
  private readonly lengthRates: Record<string, number> = {
    m: 1,
    nm: 1e-9,
    um: 1e-6,
    mm: 0.001,
    cm: 0.01,
    km: 1000,
    in: 0.0254,
    ft: 0.3048,
    yd: 0.9144,
    mi: 1609.344
  };

  // Area Multipliers relative to 1 Square Meter (m²)
  private readonly areaRates: Record<string, number> = {
    m2: 1,
    cm2: 0.0001,
    km2: 1000000,
    ha: 10000, // 1 Hectare = 10,000 m²
    ac: 4046.8564224,
    ft2: 0.09290304
  };

  private strip(num: number): number {
    return parseFloat(num.toPrecision(12));
  }

  /**
   * Display formatting policy (UI-002 / UI-003).
   *
   * - No input (`null` / `NaN`) renders as `''` — components show an explicit
   *   empty marker ('—'), never a numeric `0`.
   * - `0` renders as '0'.
   * - Finite values with 1e-6 <= |x| < 1e15 render as plain decimal with up
   *   to 12 significant digits (the internal `strip` precision), trailing
   *   zeros trimmed and no thousands grouping, so the NIST-exact constants
   *   display verbatim: 0.45359237, 28.349523125, 6.35029318, 4046.8564224,
   *   0.09290304.
   * - Any other finite value (|x| < 1e-6 or |x| >= 1e15) renders in scientific
   *   notation with 12 significant digits ('1e-12', '1e+24').
   * - Overflow (non-finite result) renders as '∞' / '-∞'.
   */
  formatResult(value: number | null): string {
    if (value === null || Number.isNaN(value)) return '';
    if (value === 0) return '0';
    if (!Number.isFinite(value)) return value > 0 ? '∞' : '-∞';
    const abs = Math.abs(value);
    if (abs >= 1e-6 && abs < 1e15) {
      const exp = Number.parseInt(abs.toExponential(11).split('e')[1], 10);
      const fractionDigits = Math.min(100, Math.max(0, 11 - exp));
      return this.trimZeros(value.toFixed(fractionDigits));
    }
    const [mantissa, exponent] = value.toExponential(11).split('e');
    return `${this.trimZeros(mantissa)}e${exponent}`;
  }

  private trimZeros(str: string): string {
    return str.includes('.') ? str.replace(/\.?0+$/, '') : str;
  }

  convertWeight(value: number, from: string, to: string): number {
    const fromRate = this.weightRates[from];
    const toRate = this.weightRates[to];
    if (!fromRate || !toRate) return 0;
    return this.strip((value * fromRate) / toRate);
  }

  convertData(value: number, from: string, to: string): number {
    const fromRate = this.dataRates[from];
    const toRate = this.dataRates[to];
    if (!fromRate || !toRate) return 0;
    return this.strip((value * fromRate) / toRate);
  }

  convertLength(value: number, from: string, to: string): number {
    const fromRate = this.lengthRates[from];
    const toRate = this.lengthRates[to];
    if (!fromRate || !toRate) return 0;
    return this.strip((value * fromRate) / toRate);
  }

  convertArea(value: number, from: string, to: string): number {
    const fromRate = this.areaRates[from];
    const toRate = this.areaRates[to];
    if (!fromRate || !toRate) return 0;
    return this.strip((value * fromRate) / toRate);
  }

  convertTemperature(value: number, from: string, to: string): number {
    if (from === to) return value;

    // Convert input to base Celsius first
    let celsius = 0;
    switch (from) {
      case 'C': celsius = value; break;
      case 'F': celsius = (value - 32) * 5 / 9; break;
      case 'K': celsius = value - 273.15; break;
    }

    // Convert from Celsius to target Unit
    switch (to) {
      case 'C': return this.strip(celsius);
      case 'F': return this.strip((celsius * 9 / 5) + 32);
      case 'K': return this.strip(celsius + 273.15);
    }
    return 0;
  }
}