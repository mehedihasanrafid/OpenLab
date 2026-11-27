export type Gate = 'AND' | 'OR' | 'NOT' | 'NAND' | 'NOR' | 'XOR' | 'XNOR'
export type Bit = 0 | 1
export type TruthRow = { a: Bit; b?: Bit; output: Bit }

export const gates: Gate[] = ['AND', 'OR', 'NOT', 'NAND', 'NOR', 'XOR', 'XNOR']

export function evaluateGate(gate: Gate, a: Bit, b: Bit = 0): Bit {
  switch (gate) {
    case 'AND': return a && b ? 1 : 0
    case 'OR': return a || b ? 1 : 0
    case 'NOT': return a ? 0 : 1
    case 'NAND': return a && b ? 0 : 1
    case 'NOR': return a || b ? 0 : 1
    case 'XOR': return a !== b ? 1 : 0
    case 'XNOR': return a === b ? 1 : 0
  }
}

export function truthTable(gate: Gate): TruthRow[] {
  if (gate === 'NOT') return ([0, 1] as Bit[]).map(a => ({ a, output: evaluateGate(gate, a) }))
  return ([0, 1] as Bit[]).flatMap(a => ([0, 1] as Bit[]).map(b => ({ a, b, output: evaluateGate(gate, a, b) })))
}
