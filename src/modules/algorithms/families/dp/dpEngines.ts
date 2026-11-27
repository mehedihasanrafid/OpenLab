import type { CodeLine } from '../../engine/types'

export interface FibDpSnapshot {
  readonly n: number
  readonly table: ReadonlyArray<number | null>
  readonly activeIndex: number | null
  readonly dependencyIndices: ReadonlyArray<number>
  readonly activeCodeLineIds: ReadonlyArray<string>
  readonly caption: string
  readonly recurrence: string
  readonly naiveCallEstimate: number
}

export interface FibDpTrace {
  readonly code: ReadonlyArray<CodeLine>
  readonly snapshots: ReadonlyArray<FibDpSnapshot>
  readonly result: number
}

export const FIB_DP_CODE: ReadonlyArray<CodeLine> = [
  { id: 'init', text: 'procedure fibTabulation(n):' },
  { id: 'base', text: '  dp[0] = 0; if n >= 1: dp[1] = 1' },
  { id: 'loop', text: '  for i = 2 .. n:' },
  { id: 'recur', text: '    dp[i] = dp[i - 1] + dp[i - 2]' },
  { id: 'done', text: '  return dp[n]' },
]

function estimateNaiveFibCalls(n: number): number {
  if (n <= 1) return 1
  let a = 1
  let b = 1
  for (let i = 2; i <= n; i += 1) {
    const next = a + b + 1
    a = b
    b = next
  }
  return b
}

export function generateFibDpTrace(rawN: number): FibDpTrace {
  const n = Math.max(0, Math.min(20, Math.floor(rawN)))
  const table: (number | null)[] = new Array<number | null>(n + 1).fill(null)
  const snapshots: FibDpSnapshot[] = []
  const naiveCalls = estimateNaiveFibCalls(n)

  snapshots.push({
    n,
    table: [...table],
    activeIndex: null,
    dependencyIndices: [],
    activeCodeLineIds: ['init'],
    caption: `Allocate 1D DP table of length ${n + 1} for F(0)..F(${n}).`,
    recurrence: 'F(i) = F(i - 1) + F(i - 2) for i >= 2',
    naiveCallEstimate: naiveCalls,
  })

  table[0] = 0
  snapshots.push({
    n,
    table: [...table],
    activeIndex: 0,
    dependencyIndices: [],
    activeCodeLineIds: ['base'],
    caption: 'Base case: dp[0] = 0.',
    recurrence: 'dp[0] = 0',
    naiveCallEstimate: naiveCalls,
  })

  if (n >= 1) {
    table[1] = 1
    snapshots.push({
      n,
      table: [...table],
      activeIndex: 1,
      dependencyIndices: [],
      activeCodeLineIds: ['base'],
      caption: 'Base case: dp[1] = 1.',
      recurrence: 'dp[1] = 1',
      naiveCallEstimate: naiveCalls,
    })
  }

  for (let i = 2; i <= n; i += 1) {
    const a = table[i - 1] as number
    const b = table[i - 2] as number
    table[i] = a + b
    snapshots.push({
      n,
      table: [...table],
      activeIndex: i,
      dependencyIndices: [i - 1, i - 2],
      activeCodeLineIds: ['loop', 'recur'],
      caption: `Compute dp[${i}] = dp[${i - 1}] + dp[${i - 2}] = ${a} + ${b} = ${table[i]}.`,
      recurrence: `dp[${i}] = ${a} + ${b} = ${table[i]}`,
      naiveCallEstimate: naiveCalls,
    })
  }

  const result = table[n] as number
  snapshots.push({
    n,
    table: [...table],
    activeIndex: n,
    dependencyIndices: [],
    activeCodeLineIds: ['done'],
    caption: `Done! F(${n}) = ${result} computed in ${n + 1} table fills (naive recursion would make ${naiveCalls.toLocaleString()} calls).`,
    recurrence: `Result: F(${n}) = ${result}`,
    naiveCallEstimate: naiveCalls,
  })

  return { code: FIB_DP_CODE, snapshots, result }
}

// 0/1 Knapsack DP
export interface KnapsackItem {
  readonly name: string
  readonly weight: number
  readonly value: number
}

export interface KnapsackSnapshot {
  readonly items: ReadonlyArray<KnapsackItem>
  readonly capacity: number
  readonly matrix: ReadonlyArray<ReadonlyArray<number | null>>
  readonly activeCell: readonly [number, number] | null
  readonly dependencyCells: ReadonlyArray<readonly [number, number]>
  readonly tracebackCells: ReadonlyArray<readonly [number, number]>
  readonly chosenItemIndices: ReadonlyArray<number>
  readonly activeCodeLineIds: ReadonlyArray<string>
  readonly caption: string
  readonly recurrence: string
}

export interface KnapsackTrace {
  readonly code: ReadonlyArray<CodeLine>
  readonly snapshots: ReadonlyArray<KnapsackSnapshot>
  readonly optimalValue: number
  readonly chosenItemIndices: ReadonlyArray<number>
}

export const DEFAULT_KNAPSACK_ITEMS: ReadonlyArray<KnapsackItem> = [
  { name: 'Sensor', weight: 2, value: 3 },
  { name: 'Battery', weight: 3, value: 4 },
  { name: 'Camera', weight: 4, value: 5 },
  { name: 'Radio', weight: 5, value: 8 },
]

export const KNAPSACK_CODE: ReadonlyArray<CodeLine> = [
  { id: 'init', text: 'procedure knapsack01(items, W):' },
  { id: 'base', text: '  dp[0][w] = 0 for all w in 0..W' },
  { id: 'loop', text: '  for i = 1 .. n, w = 0 .. W:' },
  { id: 'skip', text: '    exclude = dp[i - 1][w]' },
  { id: 'take', text: '    if weight[i] <= w: include = value[i] + dp[i - 1][w - weight[i]]' },
  { id: 'max', text: '    dp[i][w] = max(exclude, include)' },
  { id: 'trace', text: '  traceback from dp[n][W] to recover chosen items' },
]

function cloneMatrix(m: (number | null)[][]): ReadonlyArray<ReadonlyArray<number | null>> {
  return m.map((row) => [...row])
}

export function generateKnapsackTrace(
  items: ReadonlyArray<KnapsackItem>,
  rawCapacity: number,
): KnapsackTrace {
  const capacity = Math.max(1, Math.min(12, Math.floor(rawCapacity)))
  const n = items.length
  const matrix: (number | null)[][] = Array.from({ length: n + 1 }, () =>
    new Array<number | null>(capacity + 1).fill(null),
  )
  const snapshots: KnapsackSnapshot[] = []

  for (let w = 0; w <= capacity; w += 1) {
    matrix[0][w] = 0
  }

  snapshots.push({
    items,
    capacity,
    matrix: cloneMatrix(matrix),
    activeCell: null,
    dependencyCells: [],
    tracebackCells: [],
    chosenItemIndices: [],
    activeCodeLineIds: ['init', 'base'],
    caption: `Initialized 0/1 Knapsack table (${n + 1} rows × ${capacity + 1} capacities). Base row i=0 filled with 0.`,
    recurrence: 'dp[0][w] = 0 (zero items -> zero value)',
  })

  for (let i = 1; i <= n; i += 1) {
    const item = items[i - 1]
    for (let w = 0; w <= capacity; w += 1) {
      const exclude = matrix[i - 1][w] as number
      const deps: Array<readonly [number, number]> = [[i - 1, w]]

      if (item.weight <= w) {
        const rem = w - item.weight
        const include = item.value + (matrix[i - 1][rem] as number)
        deps.push([i - 1, rem])
        const best = Math.max(exclude, include)
        matrix[i][w] = best
        const choseInclude = include > exclude
        snapshots.push({
          items,
          capacity,
          matrix: cloneMatrix(matrix),
          activeCell: [i, w],
          dependencyCells: deps,
          tracebackCells: [],
          chosenItemIndices: [],
          activeCodeLineIds: ['loop', 'skip', 'take', 'max'],
          caption: `Cell dp[${i}][${w}] (${item.name}, wt=${item.weight}, val=${item.value}): exclude=${exclude}, include=${item.value}+dp[${i - 1}][${rem}]=${include} -> ${choseInclude ? 'INCLUDE' : 'EXCLUDE'} (${best}).`,
          recurrence: `dp[${i}][${w}] = max(${exclude}, ${item.value} + ${matrix[i - 1][rem]}) = ${best}`,
        })
      } else {
        matrix[i][w] = exclude
        snapshots.push({
          items,
          capacity,
          matrix: cloneMatrix(matrix),
          activeCell: [i, w],
          dependencyCells: deps,
          tracebackCells: [],
          chosenItemIndices: [],
          activeCodeLineIds: ['loop', 'skip', 'max'],
          caption: `Cell dp[${i}][${w}] (${item.name}, wt=${item.weight} > cap ${w}): item does not fit -> carry exclude = ${exclude}.`,
          recurrence: `dp[${i}][${w}] = dp[${i - 1}][${w}] = ${exclude}`,
        })
      }
    }
  }

  // Traceback chosen items
  const tracebackCells: Array<readonly [number, number]> = []
  const chosen: number[] = []
  let w = capacity
  for (let i = n; i >= 1; i -= 1) {
    tracebackCells.push([i, w])
    if (matrix[i][w] !== matrix[i - 1][w]) {
      chosen.push(i - 1)
      w -= items[i - 1].weight
    }
  }
  tracebackCells.push([0, w])
  chosen.reverse()

  const optimalValue = (matrix[n][capacity] ?? 0) as number
  const chosenLabel =
    chosen.length > 0 ? chosen.map((idx) => `${items[idx].name} (wt ${items[idx].weight}, val ${items[idx].value})`).join(', ') : 'none'

  snapshots.push({
    items,
    capacity,
    matrix: cloneMatrix(matrix),
    activeCell: [n, capacity],
    dependencyCells: [],
    tracebackCells,
    chosenItemIndices: chosen,
    activeCodeLineIds: ['trace'],
    caption: `Traceback complete! Optimal value for capacity ${capacity} is ${optimalValue}. Chosen items: ${chosenLabel}.`,
    recurrence: `Optimal dp[${n}][${capacity}] = ${optimalValue}`,
  })

  return {
    code: KNAPSACK_CODE,
    snapshots,
    optimalValue,
    chosenItemIndices: chosen,
  }
}
