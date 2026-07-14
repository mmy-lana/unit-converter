export interface Unit {
  value: string;
  label: string;
  symbol: string;
}

export type ConverterType = 'weight' | 'temp' | 'data' | 'length' | 'area';

export const WEIGHT_UNITS: Unit[] = [
  { value: 'kg', label: 'Kilogram', symbol: 'kg' },
  { value: 'g', label: 'Gram', symbol: 'g' },
  { value: 'mg', label: 'Milligram', symbol: 'mg' },
  { value: 't', label: 'Metric Ton', symbol: 't' },
  { value: 'lb', label: 'Pound', symbol: 'lb' },
  { value: 'oz', label: 'Ounce', symbol: 'oz' },
  { value: 'st', label: 'Stone', symbol: 'st' }
];

export const TEMP_UNITS: Unit[] = [
  { value: 'C', label: 'Celsius', symbol: '°C' },
  { value: 'F', label: 'Fahrenheit', symbol: '°F' },
  { value: 'K', label: 'Kelvin', symbol: 'K' }
];

export const DATA_UNITS: Unit[] = [
  { value: 'B', label: 'Byte', symbol: 'B' },
  { value: 'KB', label: 'Kilobyte', symbol: 'KB' },
  { value: 'MB', label: 'Megabyte', symbol: 'MB' },
  { value: 'GB', label: 'Gigabyte', symbol: 'GB' },
  { value: 'TB', label: 'Terabyte', symbol: 'TB' },
  { value: 'PB', label: 'Petabyte', symbol: 'PB' },
  { value: 'EB', label: 'Exabyte', symbol: 'EB' }
];

export const LENGTH_UNITS: Unit[] = [
  { value: 'nm', label: 'Nanometer (Chip Scale)', symbol: 'nm' },
  { value: 'um', label: 'Micrometer', symbol: 'µm' },
  { value: 'mm', label: 'Millimeter', symbol: 'mm' },
  { value: 'cm', label: 'Centimeter', symbol: 'cm' },
  { value: 'm', label: 'Meter', symbol: 'm' },
  { value: 'km', label: 'Kilometer', symbol: 'km' },
  { value: 'in', label: 'Inch', symbol: 'in' },
  { value: 'ft', label: 'Foot', symbol: 'ft' },
  { value: 'yd', label: 'Yard', symbol: 'yd' },
  { value: 'mi', label: 'Mile', symbol: 'mi' }
];

export const AREA_UNITS: Unit[] = [
  { value: 'm2', label: 'Square Meter', symbol: 'm²' },
  { value: 'cm2', label: 'Square Centimeter', symbol: 'cm²' },
  { value: 'km2', label: 'Square Kilometer', symbol: 'km²' },
  { value: 'ha', label: 'Hectare', symbol: 'ha' },
  { value: 'ac', label: 'Acre', symbol: 'ac' },
  { value: 'ft2', label: 'Square Foot', symbol: 'ft²' }
];