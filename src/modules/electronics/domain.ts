export type Quantity = 'V' | 'I' | 'R' | 'P'
export type OhmResult = Record<Quantity, number>

type Result<T> = { ok: true; value: T } | { ok: false; error: string }
const fail = (error: string): Result<never> => ({ ok: false, error })
const valid = (n: number) => Number.isFinite(n) && n >= 0

/** Passive resistor magnitude model. Zero resistance and underdetermined pairs are excluded. */
export function ohmsLaw(a: Quantity, x: number, b: Quantity, y: number): Result<OhmResult> {
  if (a === b || !valid(x) || !valid(y)) return fail('Enter two different, finite, non-negative values.')
  const input: Partial<OhmResult> = { [a]: x, [b]: y }
  const { V, I, R, P } = input
  if (R === 0) return fail('Resistance must be greater than zero; an ideal short is outside this model.')
  let v: number, i: number, r: number, p: number
  if (V !== undefined && I !== undefined) {
    if (I === 0 || V === 0) return fail('Voltage and current must both be positive to determine resistance. At zero, the pair is underdetermined or inconsistent.')
    v = V; i = I; r = v / i; p = v * i
  } else if (V !== undefined && R !== undefined) {
    v = V; r = R; i = v / r; p = v * i
  } else if (I !== undefined && R !== undefined) {
    i = I; r = R; v = i * r; p = v * i
  } else if (V !== undefined && P !== undefined) {
    if (V === 0 || P === 0) return fail('Voltage and power must both be positive to determine resistance; zero is underdetermined or inconsistent.')
    v = V; p = P; i = p / v; r = v / i
  } else if (I !== undefined && P !== undefined) {
    if (I === 0 || P === 0) return fail('Current and power must both be positive to determine resistance; zero is underdetermined or inconsistent.')
    i = I; p = P; v = p / i; r = v / i
  } else if (R !== undefined && P !== undefined) {
    r = R; p = P; v = Math.sqrt(p * r); i = v / r
  } else return fail('Choose two different quantities.')
  if (![v, i, r, p].every(Number.isFinite) || r <= 0) return fail('Values are outside the supported numerical range.')
  return { ok: true, value: { V: v, I: i, R: r, P: p } }
}

export function voltageDivider(vin: number, r1: number, r2: number, load?: number): Result<number> {
  if (!valid(vin)) return fail('Input voltage must be a finite, non-negative number.')
  if (!Number.isFinite(r1) || !Number.isFinite(r2) || r1 <= 0 || r2 <= 0) return fail('Both resistances must be finite and greater than zero.')
  if (load !== undefined && (!Number.isFinite(load) || load <= 0)) return fail('Load resistance must be finite and greater than zero, or left empty.')
  // Ratio form avoids overflow when combining large resistances.
  const bottom = load === undefined ? r2 : Math.min(r2, load) / (1 + Math.min(r2, load) / Math.max(r2, load))
  const output = vin * (bottom / Math.max(r1, bottom)) / (r1 / Math.max(r1, bottom) + bottom / Math.max(r1, bottom))
  return Number.isFinite(output) ? { ok: true, value: output } : fail('Values are outside the supported numerical range.')
}

export function resistanceNetwork(values: number[], mode: 'series' | 'parallel'): Result<number> {
  if (!values.length) return fail('Add at least one resistor.')
  if (values.some(n => !valid(n))) return fail('Each resistance must be a finite, non-negative number.')
  if (mode === 'parallel' && values.includes(0)) return { ok: true, value: 0 }
  const result = mode === 'series' ? values.reduce((a, b) => a + b, 0) : 1 / values.reduce((a, b) => a + 1 / b, 0)
  return Number.isFinite(result) ? { ok: true, value: result } : fail('Values are outside the supported numerical range.')
}
