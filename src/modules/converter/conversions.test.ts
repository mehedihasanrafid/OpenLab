import { categories, convert, formatValue } from './conversions'

function check(categoryId: string, fromId: string, toId: string, input: string, expected: number) {
  const category = categories.find(item => item.id === categoryId)!
  const result = convert(input, category, category.units.find(unit => unit.id === fromId)!, category.units.find(unit => unit.id === toId)!)
  if (result.kind !== 'ok' || Math.abs(result.value - expected) > Math.max(1, Math.abs(expected)) * 1e-10) throw new Error(`${categoryId}: ${input} ${fromId} to ${toId} failed`)
}
check('length', 'km', 'm', '1', 1000)
check('mass', 'lb', 'kg', '1', .45359237)
check('temperature', 'f', 'c', '32', 0)
check('temperature', 'c', 'f', '100', 212)
check('temperature', 'c', 'k', '-273.15', 0)
check('area', 'ft2', 'm2', '1', .09290304)
check('volume', 'usgal', 'l', '1', 3.785411784)
check('time', 'day', 'h', '1', 24)
check('speed', 'mph', 'ms', '1', .44704)
check('storage', 'kib', 'byte', '1', 1024)
check('storage', 'kb', 'byte', '1', 1000)
const temp = categories.find(item => item.id === 'temperature')!
if (convert('-274', temp, temp.units[0], temp.units[2]).kind !== 'error') throw new Error('Below absolute zero accepted')
if (convert('1e-', temp, temp.units[0], temp.units[1]).kind !== 'error') throw new Error('Invalid input accepted')
if (convert('', temp, temp.units[0], temp.units[1]).kind !== 'empty') throw new Error('Empty input accepted')
if (formatValue(-0) !== '0') throw new Error('Negative zero displayed')
console.log('Converter known-answer checks passed')
