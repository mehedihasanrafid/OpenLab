import { evaluateGate, gates, truthTable } from './logic.ts'
import type { Bit, Gate } from './logic.ts'

const expected: Record<Gate, number[]> = {
  AND: [0, 0, 0, 1], OR: [0, 1, 1, 1], NOT: [1, 0],
  NAND: [1, 1, 1, 0], NOR: [1, 0, 0, 0], XOR: [0, 1, 1, 0], XNOR: [1, 0, 0, 1],
}
for (const gate of gates) {
  const rows = truthTable(gate)
  if (rows.length !== expected[gate].length) throw new Error(`${gate}: incorrect row count`)
  rows.forEach((row, index) => {
    const a = (gate === 'NOT' ? index : Math.floor(index / 2)) as Bit
    const b = (index % 2) as Bit
    if (row.a !== a || (gate !== 'NOT' && row.b !== b) || row.output !== expected[gate][index] || evaluateGate(gate, a, b) !== expected[gate][index]) {
      throw new Error(`${gate}: incorrect result or inputs at row ${index}`)
    }
  })
}
console.log('All 26 gate truth-table rows passed')
