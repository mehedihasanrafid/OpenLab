import type { ArrayItem, CodeLine, SortOrder } from '../../engine/types'
import { formatNumberForDisplay } from '../../engine/prng'
import {
  generateMergeSortTrace,
  reconstructMergeSortState,
  verifyMergeSortResult,
} from './mergeSort'

export type ComparisonSortId = 'merge-sort' | 'bubble-sort' | 'insertion-sort' | 'selection-sort' | 'quick-sort'

export interface GenericSortCounters {
  readonly comparisons: number
  readonly swaps: number
  readonly writes: number
  readonly reads: number
  readonly auxPeakCells: number
}

export interface GenericSortFrame {
  readonly lo: number
  readonly hi: number
  readonly pivotIndex: number | null
  readonly label: string
}

export interface GenericSortSnapshot {
  readonly items: ReadonlyArray<ArrayItem>
  readonly activeRange: readonly [number, number] | null
  readonly comparedIndices: readonly [number, number] | null
  readonly swappedIndices: readonly [number, number] | null
  readonly writtenIndex: number | null
  readonly pivotIndex: number | null
  readonly candidateIndex: number | null
  readonly heldItem: ArrayItem | null
  readonly holeIndex: number | null
  readonly pointerLabels: Readonly<Record<number, ReadonlyArray<string>>>
  readonly sortedIndices: ReadonlyArray<number>
  readonly counters: GenericSortCounters
  readonly activeCodeLineIds: ReadonlyArray<string>
  readonly caption: string
  readonly invariant: string
  readonly variables: Readonly<Record<string, string>>
  readonly callStack: ReadonlyArray<GenericSortFrame>
  readonly verification: {
    readonly sorted: boolean
    readonly permutationPreserved: boolean
    readonly stabilityPreserved: boolean
  } | null
}

export interface GenericSortTrace {
  readonly algorithmId: Exclude<ComparisonSortId, 'merge-sort'>
  readonly title: string
  readonly stable: boolean
  readonly timeComplexity: string
  readonly spaceComplexity: string
  readonly code: ReadonlyArray<CodeLine>
  readonly snapshots: ReadonlyArray<GenericSortSnapshot>
  readonly verification: {
    readonly sorted: boolean
    readonly permutationPreserved: boolean
    readonly stabilityPreserved: boolean
  }
}

export interface UnifiedSortSummary {
  readonly algorithmId: ComparisonSortId
  readonly title: string
  readonly stable: boolean
  readonly timeComplexity: string
  readonly spaceComplexity: string
  readonly totalSteps: number
  readonly getSnapshot: (step: number) => {
    readonly items: ReadonlyArray<ArrayItem>
    readonly comparedIndices: readonly [number, number] | null
    readonly writtenIndices: ReadonlyArray<number>
    readonly sortedIndices: ReadonlyArray<number>
    readonly comparisons: number
    readonly writes: number
    readonly swaps: number
    readonly auxPeakCells: number
    readonly caption: string
    readonly complete: boolean
  }
}

function makeItems(values: ReadonlyArray<number>): ArrayItem[] {
  return values.map((value, index) => ({
    id: `item-${index}`,
    value: Object.is(value, -0) ? 0 : value,
    originalIndex: index,
  }))
}

function shouldSwapForOrder(left: number, right: number, order: SortOrder): boolean {
  return order === 'asc' ? left > right : left < right
}

function isBetterCandidate(candidate: number, currentBest: number, order: SortOrder): boolean {
  return order === 'asc' ? candidate < currentBest : candidate > currentBest
}

function cloneItems(items: ReadonlyArray<ArrayItem>): ArrayItem[] {
  return [...items]
}

export const BUBBLE_SORT_CODE: ReadonlyArray<CodeLine> = [
  { id: 'init', text: 'procedure bubbleSort(A, n):' },
  { id: 'outer', text: '  for pass = 0 .. n - 2:' },
  { id: 'flag', text: '    swapped = false' },
  { id: 'inner', text: '    for j = 0 .. n - 2 - pass:' },
  { id: 'cmp', text: '      if outOfOrder(A[j], A[j + 1]):  // strict comparison keeps stability' },
  { id: 'swap', text: '        swap(A[j], A[j + 1]); swapped = true' },
  { id: 'mark-end', text: '    mark A[n - 1 - pass] sorted' },
  { id: 'early', text: '    if not swapped: break  // remaining prefix already sorted' },
  { id: 'done', text: '  return A' },
]

export const INSERTION_SORT_CODE: ReadonlyArray<CodeLine> = [
  { id: 'init', text: 'procedure insertionSort(A, n):' },
  { id: 'outer', text: '  for i = 1 .. n - 1:' },
  { id: 'lift', text: '    key = A[i]; j = i - 1  // lift key, leaving logical hole' },
  { id: 'while', text: '    while j >= 0 and outOfOrder(A[j], key):' },
  { id: 'shift', text: '      A[j + 1] = A[j]; j = j - 1  // shift prefix right' },
  { id: 'insert', text: '    A[j + 1] = key  // place held key into sorted prefix' },
  { id: 'done', text: '  return A' },
]

export const SELECTION_SORT_CODE: ReadonlyArray<CodeLine> = [
  { id: 'init', text: 'procedure selectionSort(A, n):' },
  { id: 'outer', text: '  for i = 0 .. n - 2:' },
  { id: 'pick', text: '    best = i' },
  { id: 'inner', text: '    for j = i + 1 .. n - 1:' },
  { id: 'cmp', text: '      if better(A[j], A[best]): best = j' },
  { id: 'swap', text: '    if best != i: swap(A[i], A[best])  // unstable swap' },
  { id: 'mark', text: '    mark A[i] sorted' },
  { id: 'done', text: '  return A' },
]

export const QUICK_SORT_CODE: ReadonlyArray<CodeLine> = [
  { id: 'fn', text: 'procedure quickSort(A, lo, hi):  // inclusive [lo..hi], Lomuto last pivot' },
  { id: 'base', text: '  if lo >= hi: return' },
  { id: 'pivot', text: '  pivot = A[hi]; store = lo' },
  { id: 'scan', text: '  for j = lo .. hi - 1:' },
  { id: 'cmp', text: '    if inLeftPartition(A[j], pivot):' },
  { id: 'swap-j', text: '      swap(A[store], A[j]); store = store + 1' },
  { id: 'place-pivot', text: '  swap(A[store], A[hi])  // pivot at store is now final' },
  { id: 'rec-left', text: '  quickSort(A, lo, store - 1)' },
  { id: 'rec-right', text: '  quickSort(A, store + 1, hi)' },
  { id: 'done', text: '  return A' },
]

export function generateBubbleSortTrace(values: ReadonlyArray<number>, order: SortOrder): GenericSortTrace {
  const initial = makeItems(values)
  const arr = cloneItems(initial)
  const n = arr.length
  const sorted = new Set<number>()
  let comparisons = 0
  let swaps = 0
  let writes = 0
  let reads = 0
  const snapshots: GenericSortSnapshot[] = []

  const push = (partial: Omit<GenericSortSnapshot, 'items' | 'sortedIndices' | 'counters'>) => {
    snapshots.push({
      ...partial,
      items: cloneItems(arr),
      sortedIndices: Array.from(sorted).sort((a, b) => a - b),
      counters: { comparisons, swaps, writes, reads, auxPeakCells: 0 },
    })
  }

  push({
    activeRange: n > 0 ? [0, n] : null,
    comparedIndices: null,
    swappedIndices: null,
    writtenIndex: null,
    pivotIndex: null,
    candidateIndex: null,
    heldItem: null,
    holeIndex: null,
    pointerLabels: {},
    activeCodeLineIds: ['init'],
    caption:
      n === 0
        ? 'Initial state: empty array [].'
        : `Initial state: ${n} items ready for Bubble Sort (${order === 'asc' ? 'ascending' : 'descending'}).`,
    invariant: 'After pass p, the last p elements occupy their final sorted positions.',
    variables: { n: String(n), pass: '—', j: '—', swapped: '—' },
    callStack: [],
    verification: null,
  })

  for (let pass = 0; pass < n - 1; pass += 1) {
    let swapped = false
    const limit = n - 1 - pass
    for (let j = 0; j < limit; j += 1) {
      comparisons += 1
      reads += 2
      const outOfOrder = shouldSwapForOrder(arr[j].value, arr[j + 1].value, order)
      push({
        activeRange: [0, limit + 1],
        comparedIndices: [j, j + 1],
        swappedIndices: null,
        writtenIndex: null,
        pivotIndex: null,
        candidateIndex: null,
        heldItem: null,
        holeIndex: null,
        pointerLabels: { [j]: ['j'], [j + 1]: ['j+1'] },
        activeCodeLineIds: ['inner', 'cmp'],
        caption: `Compare A[${j}]=${formatNumberForDisplay(arr[j].value)} and A[${j + 1}]=${formatNumberForDisplay(arr[j + 1].value)}: ${outOfOrder ? 'out of order, swap required.' : 'already in order (strict tie preserves stability).'}`,
        invariant: `Unsorted prefix is [0, ${limit + 1}); suffix [${limit + 1}, ${n}) is finalized.`,
        variables: { n: String(n), pass: String(pass), j: String(j), swapped: String(swapped) },
        callStack: [],
        verification: null,
      })

      if (outOfOrder) {
        const tmp = arr[j]
        arr[j] = arr[j + 1]
        arr[j + 1] = tmp
        swapped = true
        swaps += 1
        writes += 2
        push({
          activeRange: [0, limit + 1],
          comparedIndices: null,
          swappedIndices: [j, j + 1],
          writtenIndex: null,
          pivotIndex: null,
          candidateIndex: null,
          heldItem: null,
          holeIndex: null,
          pointerLabels: { [j]: ['j'], [j + 1]: ['j+1'] },
          activeCodeLineIds: ['swap'],
          caption: `Swap A[${j}] and A[${j + 1}] -> now A[${j}]=${formatNumberForDisplay(arr[j].value)}, A[${j + 1}]=${formatNumberForDisplay(arr[j + 1].value)}.`,
          invariant: 'Swapping adjacent out-of-order elements removes one inversion without disturbing equal-key order.',
          variables: { n: String(n), pass: String(pass), j: String(j), swapped: 'true' },
          callStack: [],
          verification: null,
        })
      }
    }

    sorted.add(limit)
    push({
      activeRange: [0, limit],
      comparedIndices: null,
      swappedIndices: null,
      writtenIndex: null,
      pivotIndex: null,
      candidateIndex: null,
      heldItem: null,
      holeIndex: null,
      pointerLabels: { [limit]: ['final'] },
      activeCodeLineIds: ['mark-end'],
      caption: `Pass ${pass} complete: A[${limit}]=${formatNumberForDisplay(arr[limit].value)} settled at its final index.`,
      invariant: `Suffix [${limit}, ${n}) is globally sorted.`,
      variables: { n: String(n), pass: String(pass), j: '—', swapped: String(swapped) },
      callStack: [],
      verification: null,
    })

    if (!swapped) {
      for (let k = 0; k < limit; k += 1) sorted.add(k)
      push({
        activeRange: [0, n],
        comparedIndices: null,
        swappedIndices: null,
        writtenIndex: null,
        pivotIndex: null,
        candidateIndex: null,
        heldItem: null,
        holeIndex: null,
        pointerLabels: {},
        activeCodeLineIds: ['early'],
        caption: `Early exit: zero swaps during pass ${pass}, so the remaining prefix is already sorted!`,
        invariant: 'No adjacent inversions means the entire array is monotonic.',
        variables: { n: String(n), pass: String(pass), j: '—', swapped: 'false' },
        callStack: [],
        verification: null,
      })
      break
    }
  }

  for (let k = 0; k < n; k += 1) sorted.add(k)
  const verification = verifyMergeSortResult(initial, arr, order)
  push({
    activeRange: n > 0 ? [0, n] : null,
    comparedIndices: null,
    swappedIndices: null,
    writtenIndex: null,
    pivotIndex: null,
    candidateIndex: null,
    heldItem: null,
    holeIndex: null,
    pointerLabels: {},
    activeCodeLineIds: ['done'],
    caption: `Bubble Sort complete (${comparisons} comparisons, ${swaps} swaps). Verified monotonic & stable.`,
    invariant: 'All elements are globally sorted with original equal-key order preserved.',
    variables: { n: String(n), pass: 'done', j: '—', swapped: '—' },
    callStack: [],
    verification,
  })

  return {
    algorithmId: 'bubble-sort',
    title: 'Bubble Sort',
    stable: true,
    timeComplexity: 'O(n) best · O(n²) avg/worst',
    spaceComplexity: 'O(1) auxiliary',
    code: BUBBLE_SORT_CODE,
    snapshots,
    verification,
  }
}

export function generateInsertionSortTrace(values: ReadonlyArray<number>, order: SortOrder): GenericSortTrace {
  const initial = makeItems(values)
  const arr = cloneItems(initial)
  const n = arr.length
  const sorted = new Set<number>(n > 0 ? [0] : [])
  let comparisons = 0
  let swaps = 0
  let writes = 0
  let reads = 0
  const snapshots: GenericSortSnapshot[] = []

  const push = (partial: Omit<GenericSortSnapshot, 'items' | 'sortedIndices' | 'counters'>) => {
    snapshots.push({
      ...partial,
      items: cloneItems(arr),
      sortedIndices: Array.from(sorted).sort((a, b) => a - b),
      counters: { comparisons, swaps, writes, reads, auxPeakCells: 1 },
    })
  }

  push({
    activeRange: n > 0 ? [0, n] : null,
    comparedIndices: null,
    swappedIndices: null,
    writtenIndex: null,
    pivotIndex: null,
    candidateIndex: null,
    heldItem: null,
    holeIndex: null,
    pointerLabels: {},
    activeCodeLineIds: ['init'],
    caption:
      n === 0
        ? 'Initial state: empty array [].'
        : `Initial state: prefix A[0] is trivially sorted; Insertion Sort will insert indices 1..${Math.max(0, n - 1)}.`,
    invariant: 'At the start of iteration i, prefix A[0..i-1] is sorted.',
    variables: { n: String(n), i: '—', j: '—', key: '—' },
    callStack: [],
    verification: null,
  })

  for (let i = 1; i < n; i += 1) {
    const key = arr[i]
    reads += 1
    let j = i - 1

    push({
      activeRange: [0, i + 1],
      comparedIndices: null,
      swappedIndices: null,
      writtenIndex: null,
      pivotIndex: null,
      candidateIndex: null,
      heldItem: key,
      holeIndex: i,
      pointerLabels: { [i]: ['hole/i'], [j]: ['j'] },
      activeCodeLineIds: ['outer', 'lift'],
      caption: `Lift key = A[${i}]=${formatNumberForDisplay(key.value)} (#${key.originalIndex}) to insert into sorted prefix [0..${i - 1}].`,
      invariant: 'Held key is kept in temporary storage while larger prefix items shift right.',
      variables: { n: String(n), i: String(i), j: String(j), key: `${formatNumberForDisplay(key.value)} (#${key.originalIndex})` },
      callStack: [],
      verification: null,
    })

    while (j >= 0) {
      comparisons += 1
      reads += 1
      const needsShift = shouldSwapForOrder(arr[j].value, key.value, order)
      push({
        activeRange: [0, i + 1],
        comparedIndices: [j, j + 1],
        swappedIndices: null,
        writtenIndex: null,
        pivotIndex: null,
        candidateIndex: null,
        heldItem: key,
        holeIndex: j + 1,
        pointerLabels: { [j]: ['j'], [j + 1]: ['hole'] },
        activeCodeLineIds: ['while'],
        caption: `Compare prefix item A[${j}]=${formatNumberForDisplay(arr[j].value)} with held key ${formatNumberForDisplay(key.value)}: ${needsShift ? 'shift right.' : 'stop shifting (strict shift preserves stability).'}`,
        invariant: `Items in A[${j + 1}..${i}] are shifted strictly beyond key.`,
        variables: { n: String(n), i: String(i), j: String(j), key: `${formatNumberForDisplay(key.value)} (#${key.originalIndex})` },
        callStack: [],
        verification: null,
      })

      if (!needsShift) break

      arr[j + 1] = arr[j]
      writes += 1
      push({
        activeRange: [0, i + 1],
        comparedIndices: null,
        swappedIndices: null,
        writtenIndex: j + 1,
        pivotIndex: null,
        candidateIndex: null,
        heldItem: key,
        holeIndex: j,
        pointerLabels: { [j]: ['hole'], [j + 1]: ['shifted'] },
        activeCodeLineIds: ['shift'],
        caption: `Shift A[${j}]=${formatNumberForDisplay(arr[j + 1].value)} right into A[${j + 1}]; logical hole moves to ${j}.`,
        invariant: 'Prefix remains monotonic with one temporary hole awaiting key.',
        variables: { n: String(n), i: String(i), j: String(j - 1), key: `${formatNumberForDisplay(key.value)} (#${key.originalIndex})` },
        callStack: [],
        verification: null,
      })
      j -= 1
    }

    arr[j + 1] = key
    writes += 1
    sorted.add(i)
    push({
      activeRange: [0, i + 1],
      comparedIndices: null,
      swappedIndices: null,
      writtenIndex: j + 1,
      pivotIndex: null,
      candidateIndex: null,
      heldItem: null,
      holeIndex: null,
      pointerLabels: { [j + 1]: ['inserted'] },
      activeCodeLineIds: ['insert'],
      caption: `Insert held key ${formatNumberForDisplay(key.value)} (#${key.originalIndex}) at A[${j + 1}]. Prefix [0..${i}] is now sorted.`,
      invariant: `Prefix A[0..${i}] is sorted and stable.`,
      variables: { n: String(n), i: String(i), j: String(j), key: 'placed' },
      callStack: [],
      verification: null,
    })
  }

  for (let k = 0; k < n; k += 1) sorted.add(k)
  const verification = verifyMergeSortResult(initial, arr, order)
  push({
    activeRange: n > 0 ? [0, n] : null,
    comparedIndices: null,
    swappedIndices: null,
    writtenIndex: null,
    pivotIndex: null,
    candidateIndex: null,
    heldItem: null,
    holeIndex: null,
    pointerLabels: {},
    activeCodeLineIds: ['done'],
    caption: `Insertion Sort complete (${comparisons} comparisons, ${writes} writes). Verified monotonic & stable.`,
    invariant: 'All elements are globally sorted in stable order.',
    variables: { n: String(n), i: 'done', j: '—', key: '—' },
    callStack: [],
    verification,
  })

  return {
    algorithmId: 'insertion-sort',
    title: 'Insertion Sort',
    stable: true,
    timeComplexity: 'O(n) best · O(n²) avg/worst',
    spaceComplexity: 'O(1) auxiliary',
    code: INSERTION_SORT_CODE,
    snapshots,
    verification,
  }
}

export function generateSelectionSortTrace(values: ReadonlyArray<number>, order: SortOrder): GenericSortTrace {
  const initial = makeItems(values)
  const arr = cloneItems(initial)
  const n = arr.length
  const sorted = new Set<number>()
  let comparisons = 0
  let swaps = 0
  let writes = 0
  let reads = 0
  const snapshots: GenericSortSnapshot[] = []

  const push = (partial: Omit<GenericSortSnapshot, 'items' | 'sortedIndices' | 'counters'>) => {
    snapshots.push({
      ...partial,
      items: cloneItems(arr),
      sortedIndices: Array.from(sorted).sort((a, b) => a - b),
      counters: { comparisons, swaps, writes, reads, auxPeakCells: 0 },
    })
  }

  push({
    activeRange: n > 0 ? [0, n] : null,
    comparedIndices: null,
    swappedIndices: null,
    writtenIndex: null,
    pivotIndex: null,
    candidateIndex: null,
    heldItem: null,
    holeIndex: null,
    pointerLabels: {},
    activeCodeLineIds: ['init'],
    caption:
      n === 0
        ? 'Initial state: empty array [].'
        : `Initial state: Selection Sort scans for the ${order === 'asc' ? 'minimum' : 'maximum'} in each unsorted suffix.`,
    invariant: 'Prefix A[0..i-1] holds the i final elements; standard swap variant is NOT stable.',
    variables: { n: String(n), i: '—', best: '—', j: '—' },
    callStack: [],
    verification: null,
  })

  for (let i = 0; i < n - 1; i += 1) {
    let best = i
    push({
      activeRange: [i, n],
      comparedIndices: null,
      swappedIndices: null,
      writtenIndex: null,
      pivotIndex: null,
      candidateIndex: best,
      heldItem: null,
      holeIndex: null,
      pointerLabels: { [i]: ['i', 'best'] },
      activeCodeLineIds: ['outer', 'pick'],
      caption: `Start pass i=${i}: assume best candidate is A[${i}]=${formatNumberForDisplay(arr[i].value)}.`,
      invariant: `Searching suffix [${i}, ${n}) for the ${order === 'asc' ? 'minimum' : 'maximum'} key.`,
      variables: { n: String(n), i: String(i), best: String(best), j: '—' },
      callStack: [],
      verification: null,
    })

    for (let j = i + 1; j < n; j += 1) {
      comparisons += 1
      reads += 2
      const improved = isBetterCandidate(arr[j].value, arr[best].value, order)
      const prevBest = best
      if (improved) best = j
      push({
        activeRange: [i, n],
        comparedIndices: [prevBest, j],
        swappedIndices: null,
        writtenIndex: null,
        pivotIndex: null,
        candidateIndex: best,
        heldItem: null,
        holeIndex: null,
        pointerLabels: {
          [i]: i === best ? ['i', 'best'] : ['i'],
          ...(best !== i ? { [best]: ['best'] } : {}),
          ...(j !== best ? { [j]: ['j'] } : {}),
        },
        activeCodeLineIds: ['inner', 'cmp'],
        caption: `Compare A[${j}]=${formatNumberForDisplay(arr[j].value)} with current best A[${prevBest}]=${formatNumberForDisplay(arr[prevBest].value)}: ${improved ? `new best at index ${j}.` : 'keep current best.'}`,
        invariant: `A[${best}] is the ${order === 'asc' ? 'minimum' : 'maximum'} across A[${i}..${j}].`,
        variables: { n: String(n), i: String(i), best: String(best), j: String(j) },
        callStack: [],
        verification: null,
      })
    }

    if (best !== i) {
      const tmp = arr[i]
      arr[i] = arr[best]
      arr[best] = tmp
      swaps += 1
      writes += 2
      push({
        activeRange: [i, n],
        comparedIndices: null,
        swappedIndices: [i, best],
        writtenIndex: null,
        pivotIndex: null,
        candidateIndex: null,
        heldItem: null,
        holeIndex: null,
        pointerLabels: { [i]: ['swapped'], [best]: ['swapped'] },
        activeCodeLineIds: ['swap'],
        caption: `Swap A[${i}] with best candidate A[${best}] -> A[${i}]=${formatNumberForDisplay(arr[i].value)} (long-range swap can break equal-key stability).`,
        invariant: `A[${i}] is now in its final position.`,
        variables: { n: String(n), i: String(i), best: String(best), j: '—' },
        callStack: [],
        verification: null,
      })
    }

    sorted.add(i)
    push({
      activeRange: [i + 1, n],
      comparedIndices: null,
      swappedIndices: null,
      writtenIndex: null,
      pivotIndex: null,
      candidateIndex: null,
      heldItem: null,
      holeIndex: null,
      pointerLabels: { [i]: ['final'] },
      activeCodeLineIds: ['mark'],
      caption: `Mark A[${i}]=${formatNumberForDisplay(arr[i].value)} finalized.`,
      invariant: `Prefix [0..${i}] is globally sorted.`,
      variables: { n: String(n), i: String(i), best: String(best), j: '—' },
      callStack: [],
      verification: null,
    })
  }

  for (let k = 0; k < n; k += 1) sorted.add(k)
  const verification = verifyMergeSortResult(initial, arr, order)
  push({
    activeRange: n > 0 ? [0, n] : null,
    comparedIndices: null,
    swappedIndices: null,
    writtenIndex: null,
    pivotIndex: null,
    candidateIndex: null,
    heldItem: null,
    holeIndex: null,
    pointerLabels: {},
    activeCodeLineIds: ['done'],
    caption: `Selection Sort complete (${comparisons} comparisons, ${swaps} swaps). Order verified (${verification.stabilityPreserved ? 'equal keys happened to stay in order' : 'equal keys reordered — demonstrating instability'}).`,
    invariant: 'All elements are globally sorted in O(n²) comparisons and at most n - 1 swaps.',
    variables: { n: String(n), i: 'done', best: '—', j: '—' },
    callStack: [],
    verification,
  })

  return {
    algorithmId: 'selection-sort',
    title: 'Selection Sort',
    stable: false,
    timeComplexity: 'Θ(n²) always',
    spaceComplexity: 'O(1) auxiliary',
    code: SELECTION_SORT_CODE,
    snapshots,
    verification,
  }
}

export function generateQuickSortTrace(values: ReadonlyArray<number>, order: SortOrder): GenericSortTrace {
  const initial = makeItems(values)
  const arr = cloneItems(initial)
  const n = arr.length
  const sorted = new Set<number>()
  let comparisons = 0
  let swaps = 0
  let writes = 0
  let reads = 0
  const stack: GenericSortFrame[] = []
  const snapshots: GenericSortSnapshot[] = []

  const push = (partial: Omit<GenericSortSnapshot, 'items' | 'sortedIndices' | 'counters' | 'callStack'>) => {
    snapshots.push({
      ...partial,
      items: cloneItems(arr),
      sortedIndices: Array.from(sorted).sort((a, b) => a - b),
      counters: { comparisons, swaps, writes, reads, auxPeakCells: 0 },
      callStack: [...stack],
    })
  }

  push({
    activeRange: n > 0 ? [0, n] : null,
    comparedIndices: null,
    swappedIndices: null,
    writtenIndex: null,
    pivotIndex: null,
    candidateIndex: null,
    heldItem: null,
    holeIndex: null,
    pointerLabels: {},
    activeCodeLineIds: ['fn'],
    caption:
      n === 0
        ? 'Initial state: empty array [].'
        : `Initial state: Quick Sort (Lomuto partition, last-element pivot) on inclusive range [0..${n - 1}].`,
    invariant: 'After each partition, only the pivot is guaranteed to be at its final global index.',
    variables: { lo: '0', hi: String(Math.max(0, n - 1)), pivot: '—', store: '—', j: '—' },
    verification: null,
  })

  function quickSort(lo: number, hi: number): void {
    stack.push({ lo, hi, pivotIndex: hi >= lo ? hi : null, label: `quickSort(${lo}, ${hi})` })
    if (lo >= hi) {
      if (lo === hi && lo >= 0 && lo < n) {
        sorted.add(lo)
      }
      push({
        activeRange: lo >= 0 && hi >= lo ? [lo, hi + 1] : null,
        comparedIndices: null,
        swappedIndices: null,
        writtenIndex: null,
        pivotIndex: null,
        candidateIndex: null,
        heldItem: null,
        holeIndex: null,
        pointerLabels: lo === hi && lo >= 0 ? { [lo]: ['base'] } : {},
        activeCodeLineIds: ['base'],
        caption: lo === hi ? `Base case: single element A[${lo}] is finalized.` : `Base case: empty subrange (${lo} > ${hi}), return.`,
        invariant: 'Subranges of length <= 1 require no partitioning.',
        variables: { lo: String(lo), hi: String(hi), pivot: '—', store: '—', j: '—' },
        verification: null,
      })
      stack.pop()
      return
    }

    const pivotItem = arr[hi]
    reads += 1
    let store = lo

    push({
      activeRange: [lo, hi + 1],
      comparedIndices: null,
      swappedIndices: null,
      writtenIndex: null,
      pivotIndex: hi,
      candidateIndex: null,
      heldItem: null,
      holeIndex: null,
      pointerLabels: { [store]: ['p'], [hi]: ['pivot'] },
      activeCodeLineIds: ['pivot'],
      caption: `Choose Lomuto pivot A[${hi}]=${formatNumberForDisplay(pivotItem.value)} for range [${lo}..${hi}]; store pointer p=${store}.`,
      invariant: `Partition invariant: A[${lo}..p-1] belong left of pivot; A[p..j-1] belong right of pivot.`,
      variables: { lo: String(lo), hi: String(hi), pivot: formatNumberForDisplay(pivotItem.value), store: String(store), j: '—' },
      verification: null,
    })

    for (let j = lo; j < hi; j += 1) {
      comparisons += 1
      reads += 1
      const goesLeft = order === 'asc' ? arr[j].value <= pivotItem.value : arr[j].value >= pivotItem.value
      push({
        activeRange: [lo, hi + 1],
        comparedIndices: [j, hi],
        swappedIndices: null,
        writtenIndex: null,
        pivotIndex: hi,
        candidateIndex: null,
        heldItem: null,
        holeIndex: null,
        pointerLabels: {
          [hi]: ['pivot'],
          [store]: store === j ? ['p', 'j'] : ['p'],
          ...(j !== store ? { [j]: ['j'] } : {}),
        },
        activeCodeLineIds: ['scan', 'cmp'],
        caption: `Compare A[${j}]=${formatNumberForDisplay(arr[j].value)} with pivot ${formatNumberForDisplay(pivotItem.value)}: ${goesLeft ? `belongs in left partition -> swap with store p=${store}.` : 'stays in right partition.'}`,
        invariant: `A[${lo}..${store - 1}] ${order === 'asc' ? '<=' : '>='} pivot; A[${store}..${j - 1}] ${order === 'asc' ? '>' : '<'} pivot.`,
        variables: { lo: String(lo), hi: String(hi), pivot: formatNumberForDisplay(pivotItem.value), store: String(store), j: String(j) },
        verification: null,
      })

      if (goesLeft) {
        if (store !== j) {
          const tmp = arr[store]
          arr[store] = arr[j]
          arr[j] = tmp
          swaps += 1
          writes += 2
        }
        const swappedPair: readonly [number, number] | null = store !== j ? [store, j] : null
        const prevStore = store
        store += 1
        push({
          activeRange: [lo, hi + 1],
          comparedIndices: null,
          swappedIndices: swappedPair,
          writtenIndex: store === j + 1 && !swappedPair ? prevStore : null,
          pivotIndex: hi,
          candidateIndex: null,
          heldItem: null,
          holeIndex: null,
          pointerLabels: {
            [hi]: ['pivot'],
            [store]: ['p'],
            ...(prevStore !== store ? { [prevStore]: ['left'] } : {}),
          },
          activeCodeLineIds: ['swap-j'],
          caption:
            swappedPair
              ? `Swap A[${prevStore}] and A[${j}], advance store p -> ${store}.`
              : `A[${j}] already at store p=${prevStore}, advance store p -> ${store}.`,
          invariant: `Left partition grew to [${lo}..${store - 1}].`,
          variables: { lo: String(lo), hi: String(hi), pivot: formatNumberForDisplay(pivotItem.value), store: String(store), j: String(j) },
          verification: null,
        })
      }
    }

    if (store !== hi) {
      const tmp = arr[store]
      arr[store] = arr[hi]
      arr[hi] = tmp
      swaps += 1
      writes += 2
    }
    sorted.add(store)
    stack[stack.length - 1] = { lo, hi, pivotIndex: store, label: `quickSort(${lo}, ${hi}) · pivot@${store}` }

    push({
      activeRange: [lo, hi + 1],
      comparedIndices: null,
      swappedIndices: store !== hi ? [store, hi] : null,
      writtenIndex: store === hi ? store : null,
      pivotIndex: store,
      candidateIndex: null,
      heldItem: null,
      holeIndex: null,
      pointerLabels: { [store]: ['pivot final'] },
      activeCodeLineIds: ['place-pivot'],
      caption: `Place pivot ${formatNumberForDisplay(arr[store].value)} at index ${store}. ONLY index ${store} is globally final; recurse on [${lo}..${store - 1}] and [${store + 1}..${hi}].`,
      invariant: `Pivot A[${store}] separates [${lo}..${store - 1}] and [${store + 1}..${hi}].`,
      variables: { lo: String(lo), hi: String(hi), pivot: `${formatNumberForDisplay(arr[store].value)} @ ${store}`, store: String(store), j: 'done' },
      verification: null,
    })

    quickSort(lo, store - 1)
    quickSort(store + 1, hi)
    stack.pop()
  }

  if (n > 0) {
    quickSort(0, n - 1)
  }

  for (let k = 0; k < n; k += 1) sorted.add(k)
  const verification = verifyMergeSortResult(initial, arr, order)
  push({
    activeRange: n > 0 ? [0, n] : null,
    comparedIndices: null,
    swappedIndices: null,
    writtenIndex: null,
    pivotIndex: null,
    candidateIndex: null,
    heldItem: null,
    holeIndex: null,
    pointerLabels: {},
    activeCodeLineIds: ['done'],
    caption: `Quick Sort complete (${comparisons} comparisons, ${swaps} swaps). Verified monotonic order (${verification.stabilityPreserved ? 'equal keys kept order' : 'equal keys reordered — unstable'}).`,
    invariant: 'All pivots and base elements have settled into their globally sorted positions.',
    variables: { lo: '—', hi: '—', pivot: 'done', store: '—', j: '—' },
    verification,
  })

  return {
    algorithmId: 'quick-sort',
    title: 'Quick Sort (Lomuto)',
    stable: false,
    timeComplexity: 'O(n log n) avg · O(n²) worst',
    spaceComplexity: 'O(log n) – O(n) stack',
    code: QUICK_SORT_CODE,
    snapshots,
    verification,
  }
}

export function generateGenericSortTrace(
  algorithmId: Exclude<ComparisonSortId, 'merge-sort'>,
  values: ReadonlyArray<number>,
  order: SortOrder,
): GenericSortTrace {
  switch (algorithmId) {
    case 'bubble-sort':
      return generateBubbleSortTrace(values, order)
    case 'insertion-sort':
      return generateInsertionSortTrace(values, order)
    case 'selection-sort':
      return generateSelectionSortTrace(values, order)
    case 'quick-sort':
      return generateQuickSortTrace(values, order)
  }
}

/**
 * Unified adapter for side-by-side sorting comparison studio.
 * Runs each selected algorithm on an immutable copy of the exact same input.
 */
export function buildUnifiedSortRun(
  algorithmId: ComparisonSortId,
  values: ReadonlyArray<number>,
  order: SortOrder,
): UnifiedSortSummary {
  if (algorithmId === 'merge-sort') {
    const trace = generateMergeSortTrace({ values: [...values], order })
    return {
      algorithmId: 'merge-sort',
      title: 'Merge Sort',
      stable: true,
      timeComplexity: 'Θ(n log n)',
      spaceComplexity: 'O(n) aux',
      totalSteps: trace.events.length,
      getSnapshot: (step: number) => {
        const clamped = Math.max(0, Math.min(trace.events.length, step))
        const st = reconstructMergeSortState(trace, clamped)
        return {
          items: st.items,
          comparedIndices: st.comparedIndices,
          writtenIndices: st.writtenIndex !== null ? [st.writtenIndex] : [],
          sortedIndices: st.sortedIndices,
          comparisons: st.counters.comparisons,
          writes: st.counters.writes + st.counters.auxWrites,
          swaps: 0,
          auxPeakCells: st.counters.auxPeakCells,
          caption: st.caption,
          complete: clamped >= trace.events.length,
        }
      },
    }
  }

  const trace = generateGenericSortTrace(algorithmId, [...values], order)
  const lastIndex = Math.max(0, trace.snapshots.length - 1)
  return {
    algorithmId: trace.algorithmId,
    title: trace.title,
    stable: trace.stable,
    timeComplexity: trace.timeComplexity,
    spaceComplexity: trace.spaceComplexity,
    totalSteps: lastIndex,
    getSnapshot: (step: number) => {
      const clamped = Math.max(0, Math.min(lastIndex, step))
      const snap = trace.snapshots[clamped]
      const writtenIndices: number[] = []
      if (snap.writtenIndex !== null) writtenIndices.push(snap.writtenIndex)
      if (snap.swappedIndices) writtenIndices.push(snap.swappedIndices[0], snap.swappedIndices[1])
      return {
        items: snap.items,
        comparedIndices: snap.comparedIndices,
        writtenIndices,
        sortedIndices: snap.sortedIndices,
        comparisons: snap.counters.comparisons,
        writes: snap.counters.writes,
        swaps: snap.counters.swaps,
        auxPeakCells: snap.counters.auxPeakCells,
        caption: snap.caption,
        complete: clamped >= lastIndex,
      }
    },
  }
}
