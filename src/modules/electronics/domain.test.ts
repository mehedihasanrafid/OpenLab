import { ohmsLaw, resistanceNetwork, voltageDivider } from './domain'
function check(condition: boolean, message: string) { if (!condition) throw new Error(message) }
function near(actual: number, expected: number) { return Math.abs(actual - expected) <= 1e-10 * Math.max(1, Math.abs(expected)) }
const ohm = ohmsLaw('V', 12, 'R', 100)
check(ohm.ok && near(ohm.value.I, 0.12) && near(ohm.value.P, 1.44), '12 V / 100 Ω')
for (const [a, x, b, y] of [['V', 12, 'I', .12], ['V', 12, 'P', 1.44], ['I', .12, 'R', 100], ['I', .12, 'P', 1.44], ['R', 100, 'P', 1.44]] as const) {
  const r = ohmsLaw(a, x, b, y); check(r.ok && near(r.value.R, 100) && near(r.value.P, 1.44), `${a}/${b} pair`)
}
const zero = ohmsLaw('V', 0, 'R', 100)
check(zero.ok && zero.value.I === 0 && zero.value.P === 0, 'zero voltage with known resistance')
check(!ohmsLaw('V', 0, 'I', 0).ok && !ohmsLaw('V', 12, 'R', 0).ok && !ohmsLaw('V', NaN, 'R', 1).ok, 'invalid and underdetermined Ohm inputs')
const divider = voltageDivider(10, 1000, 1000)
check(divider.ok && divider.value === 5, 'unloaded divider')
const loaded = voltageDivider(10, 1000, 1000, 1000)
check(loaded.ok && near(loaded.value, 10 / 3), 'loaded divider')
check(!voltageDivider(10, 1000, 1000, 0).ok, 'invalid load')
check(voltageDivider(0, 1000, 1000).ok && !voltageDivider(10, 0, 1000).ok, 'divider zero cases')
const series = resistanceNetwork([100, 100], 'series'), parallel = resistanceNetwork([100, 100], 'parallel'), short = resistanceNetwork([100, 0], 'parallel')
check(series.ok && series.value === 200 && parallel.ok && parallel.value === 50 && short.ok && short.value === 0, 'network answers and short')
check(!resistanceNetwork([], 'series').ok && !resistanceNetwork([-1], 'parallel').ok && !resistanceNetwork([Infinity], 'series').ok, 'invalid networks')
console.log('Electronics domain checks passed')
