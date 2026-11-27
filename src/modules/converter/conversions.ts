/** Factors convert to the category's base unit. Definitions: BIPM SI Brochure,
 * https://www.bipm.org/en/si-brochure-9; NIST SP 811 Appendix B,
 * https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors;
 * NIST SI and binary prefixes, https://www.nist.gov/pml/owm/metric-si-prefixes.
 * International customary units and US liquid gallons are used. */
export type Unit = { id: string; label: string; symbol: string; factor: number; offset?: number }
export type Category = { id: string; name: string; description: string; units: Unit[] }
const u = (id: string, label: string, symbol: string, factor: number, offset = 0): Unit => ({ id, label, symbol, factor, offset })
export const categories: Category[] = [
  { id: 'length', name: 'Length', description: 'Distance from here to there.', units: [u('mm','Millimetre','mm',.001),u('cm','Centimetre','cm',.01),u('m','Metre','m',1),u('km','Kilometre','km',1000),u('in','Inch','in',.0254),u('ft','Foot','ft',.3048),u('yd','Yard','yd',.9144),u('mi','Mile','mi',1609.344)] },
  { id: 'mass', name: 'Mass', description: 'How much matter something contains.', units: [u('mg','Milligram','mg',.000001),u('g','Gram','g',.001),u('kg','Kilogram','kg',1),u('t','Metric tonne','t',1000),u('oz','Ounce','oz',.028349523125),u('lb','Pound','lb',.45359237)] },
  { id: 'temperature', name: 'Temperature', description: 'Absolute temperature scales.', units: [u('c','Celsius','°C',1,273.15),u('f','Fahrenheit','°F',5/9,255.3722222222222),u('k','Kelvin','K',1)] },
  { id: 'area', name: 'Area', description: 'A measure of surface.', units: [u('cm2','Square centimetre','cm²',.0001),u('m2','Square metre','m²',1),u('km2','Square kilometre','km²',1000000),u('ha','Hectare','ha',10000),u('ft2','Square foot','ft²',.09290304),u('acre','Acre','ac',4046.8564224)] },
  { id: 'volume', name: 'Volume', description: 'Space occupied by a substance.', units: [u('ml','Millilitre','mL',.000001),u('l','Litre','L',.001),u('m3','Cubic metre','m³',1),u('in3','Cubic inch','in³',.000016387064),u('ft3','Cubic foot','ft³',.028316846592),u('usgal','US liquid gallon','US gal',.003785411784)] },
  { id: 'time', name: 'Time', description: 'Fixed durations, from seconds to weeks.', units: [u('ms','Millisecond','ms',.001),u('s','Second','s',1),u('min','Minute','min',60),u('h','Hour','h',3600),u('day','Day (24 hours)','d',86400),u('week','Week (7 days)','wk',604800)] },
  { id: 'speed', name: 'Speed', description: 'Distance travelled per unit of time.', units: [u('ms','Metres per second','m/s',1),u('kmh','Kilometres per hour','km/h',1/3.6),u('mph','Miles per hour','mph',.44704),u('knot','Knot','kn',1852/3600),u('fts','Feet per second','ft/s',.3048)] },
  { id: 'storage', name: 'Digital storage', description: 'Decimal and binary data sizes.', units: [u('bit','Bit','bit',1),u('byte','Byte','B',8),u('kb','Kilobyte','kB',8000),u('mb','Megabyte','MB',8000000),u('gb','Gigabyte','GB',8000000000),u('kib','Kibibyte','KiB',8192),u('mib','Mebibyte','MiB',8388608),u('gib','Gibibyte','GiB',8589934592)] },
]
export type Conversion = { kind: 'ok'; value: number } | { kind: 'empty' } | { kind: 'error'; message: string }
export function convert(raw: string, category: Category, from: Unit, to: Unit): Conversion {
  const input = raw.trim()
  if (!input) return { kind: 'empty' }
  if (input.length > 128 || !/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(input)) return { kind: 'error', message: 'Enter a number, such as 12.5 or 1e3.' }
  const value = Number(input)
  if (!Number.isFinite(value) || (value === 0 && /[1-9]/.test(input.split(/[eE]/)[0]))) return { kind: 'error', message: 'This number is outside the supported range.' }
  // Check in the original scale to avoid cancellation around absolute zero.
  if (category.id === 'temperature' && value < ({ c: -273.15, f: -459.67, k: 0 } as Record<string, number>)[from.id]) return { kind: 'error', message: 'Temperature cannot be below absolute zero.' }
  const result = from.id === to.id ? value : (value * from.factor + (from.offset || 0) - (to.offset || 0)) / to.factor
  if (!Number.isFinite(result) || (result === 0 && value !== 0 && category.id !== 'temperature')) return { kind: 'error', message: 'The result is outside the supported range.' }
  return { kind: 'ok', value: Object.is(result, -0) ? 0 : result }
}
export function formatValue(value: number): string {
  if (value === 0) return '0'
  return Number(value.toPrecision(10)).toString()
}
