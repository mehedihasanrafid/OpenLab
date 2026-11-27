import type { CodeLine } from '../../engine/types'
import { formatNumberForDisplay } from '../../engine/prng'

export type SearchAlgorithmId = 'linear-search' | 'binary-search' | 'lower-bound'

export interface SearchSnapshot {
  readonly values: ReadonlyArray<number>
  readonly target: number
  readonly currentIndex: number | null
  readonly lo: number | null
  readonly mid: number | null
  readonly hi: number | null
  readonly discardedIndices: ReadonlyArray<number>
  readonly matchedIndices: ReadonlyArray<number>
  readonly insertionMarker: number | null
  readonly comparisons: number
  readonly activeCodeLineIds: ReadonlyArray<string>
  readonly caption: string
  readonly invariant: string
  readonly resultLabel: string | null
  readonly variables: Readonly<Record<string, string>>
}

export interface SearchTrace {
  readonly algorithmId: SearchAlgorithmId
  readonly title: string
  readonly requiresSorted: boolean
  readonly timeComplexity: string
  readonly spaceComplexity: string
  readonly code: ReadonlyArray<CodeLine>
  readonly snapshots: ReadonlyArray<SearchSnapshot>
  readonly resultIndex: number | null
  readonly upperIndex?: number
}

export function isSortedAscending(values: ReadonlyArray<number>): boolean {
  for (let i = 1; i < values.length; i += 1) {
    if (values[i - 1] > values[i]) return false
  }
  return true
}

export const LINEAR_SEARCH_CODE: ReadonlyArray<CodeLine> = [
  { id: 'init', text: 'procedure linearSearch(A, target):' },
  { id: 'loop', text: '  for i = 0 .. n - 1:' },
  { id: 'cmp', text: '    if A[i] == target: return i  // first match' },
  { id: 'miss', text: '  return -1  // target not present' },
]

export const BINARY_SEARCH_CODE: ReadonlyArray<CodeLine> = [
  { id: 'init', text: 'procedure binarySearch(A, target):  // requires sorted ascending A' },
  { id: 'bounds', text: '  lo = 0, hi = n - 1' },
  { id: 'while', text: '  while lo <= hi:' },
  { id: 'mid', text: '    mid = floor((lo + hi) / 2)' },
  { id: 'eq', text: '    if A[mid] == target: return mid' },
  { id: 'go-right', text: '    else if A[mid] < target: lo = mid + 1  // discard [lo..mid]' },
  { id: 'go-left', text: '    else: hi = mid - 1  // discard [mid..hi]' },
  { id: 'miss', text: '  return -1' },
]

export const LOWER_BOUND_CODE: ReadonlyArray<CodeLine> = [
  { id: 'init', text: 'procedure lowerUpperBound(A, x):  // half-open [lo, hi)' },
  { id: 'lb-loop', text: '  lo = 0, hi = n; while lo < hi:' },
  { id: 'lb-mid', text: '    mid = floor((lo + hi) / 2)' },
  { id: 'lb-branch', text: '    if A[mid] < x: lo = mid + 1 else hi = mid' },
  { id: 'lb-done', text: '  lower = lo  // first index with A[idx] >= x' },
  { id: 'ub-loop', text: '  lo = 0, hi = n; while lo < hi:' },
  { id: 'ub-branch', text: '    if A[mid] <= x: lo = mid + 1 else hi = mid' },
  { id: 'ub-done', text: '  return [lower, lo]  // half-open match range [lower, upper)' },
]

export function generateLinearSearchTrace(values: ReadonlyArray<number>, target: number): SearchTrace {
  const snapshots: SearchSnapshot[] = []
  let comparisons = 0
  const discarded: number[] = []
  let resultIndex: number | null = null

  snapshots.push({
    values,
    target,
    currentIndex: null,
    lo: null,
    mid: null,
    hi: null,
    discardedIndices: [],
    matchedIndices: [],
    insertionMarker: null,
    comparisons: 0,
    activeCodeLineIds: ['init'],
    caption: `Start Linear Search for target ${formatNumberForDisplay(target)} across ${values.length} items.`,
    invariant: 'Scans left-to-right and returns the first matching index.',
    resultLabel: null,
    variables: { target: formatNumberForDisplay(target), i: '—', found: '—' },
  })

  for (let i = 0; i < values.length; i += 1) {
    comparisons += 1
    const match = values[i] === target
    snapshots.push({
      values,
      target,
      currentIndex: i,
      lo: null,
      mid: null,
      hi: null,
      discardedIndices: [...discarded],
      matchedIndices: match ? [i] : [],
      insertionMarker: null,
      comparisons,
      activeCodeLineIds: ['loop', 'cmp'],
      caption: match
        ? `Match! A[${i}]=${formatNumberForDisplay(values[i])} equals target ${formatNumberForDisplay(target)}. Return index ${i}.`
        : `Compare A[${i}]=${formatNumberForDisplay(values[i])} != ${formatNumberForDisplay(target)}; advance to next cell.`,
      invariant: `Indices [0..${i - 1}] have been ruled out.`,
      resultLabel: match ? `Found at index ${i}` : null,
      variables: { target: formatNumberForDisplay(target), i: String(i), found: match ? String(i) : 'no' },
    })
    if (match) {
      resultIndex = i
      break
    }
    discarded.push(i)
  }

  if (resultIndex === null) {
    snapshots.push({
      values,
      target,
      currentIndex: null,
      lo: null,
      mid: null,
      hi: null,
      discardedIndices: [...discarded],
      matchedIndices: [],
      insertionMarker: null,
      comparisons,
      activeCodeLineIds: ['miss'],
      caption: `Exhausted all ${values.length} elements. Target ${formatNumberForDisplay(target)} not found (return -1).`,
      invariant: 'Every index has been inspected with no match.',
      resultLabel: 'Not found (-1)',
      variables: { target: formatNumberForDisplay(target), i: 'end', found: '-1' },
    })
  }

  return {
    algorithmId: 'linear-search',
    title: 'Linear Search',
    requiresSorted: false,
    timeComplexity: 'O(1) best · O(n) worst',
    spaceComplexity: 'O(1)',
    code: LINEAR_SEARCH_CODE,
    snapshots,
    resultIndex,
  }
}

export function generateBinarySearchTrace(values: ReadonlyArray<number>, target: number): SearchTrace {
  const snapshots: SearchSnapshot[] = []
  let comparisons = 0
  let lo = 0
  let hi = values.length - 1
  let resultIndex: number | null = null

  const discardedOutside = (l: number, h: number): number[] => {
    const out: number[] = []
    for (let idx = 0; idx < values.length; idx += 1) {
      if (idx < l || idx > h) out.push(idx)
    }
    return out
  }

  snapshots.push({
    values,
    target,
    currentIndex: null,
    lo: values.length > 0 ? 0 : null,
    mid: null,
    hi: values.length > 0 ? hi : null,
    discardedIndices: [],
    matchedIndices: [],
    insertionMarker: null,
    comparisons: 0,
    activeCodeLineIds: ['init', 'bounds'],
    caption: `Start Binary Search for ${formatNumberForDisplay(target)} on sorted array [0..${Math.max(0, hi)}].`,
    invariant: 'If target exists, it must lie within closed interval [lo..hi].',
    resultLabel: null,
    variables: { target: formatNumberForDisplay(target), lo: String(lo), mid: '—', hi: String(hi) },
  })

  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2)
    comparisons += 1
    const midVal = values[mid]

    if (midVal === target) {
      resultIndex = mid
      snapshots.push({
        values,
        target,
        currentIndex: mid,
        lo,
        mid,
        hi,
        discardedIndices: discardedOutside(lo, hi),
        matchedIndices: [mid],
        insertionMarker: null,
        comparisons,
        activeCodeLineIds: ['while', 'mid', 'eq'],
        caption: `Match! A[mid=${mid}]=${formatNumberForDisplay(midVal)} equals ${formatNumberForDisplay(target)}. Return index ${mid}.`,
        invariant: 'Standard binary search returns any matching index (use Lower/Upper Bound for duplicate endpoints).',
        resultLabel: `Found at index ${mid}`,
        variables: { target: formatNumberForDisplay(target), lo: String(lo), mid: String(mid), hi: String(hi) },
      })
      break
    }

    if (midVal < target) {
      const nextLo = mid + 1
      snapshots.push({
        values,
        target,
        currentIndex: mid,
        lo,
        mid,
        hi,
        discardedIndices: discardedOutside(lo, hi),
        matchedIndices: [],
        insertionMarker: null,
        comparisons,
        activeCodeLineIds: ['while', 'mid', 'go-right'],
        caption: `A[${mid}]=${formatNumberForDisplay(midVal)} < ${formatNumberForDisplay(target)}: discard left half [${lo}..${mid}], move lo -> ${nextLo}.`,
        invariant: `Since A is sorted ascending, all indices <= ${mid} are strictly smaller than target.`,
        resultLabel: null,
        variables: { target: formatNumberForDisplay(target), lo: `${lo} -> ${nextLo}`, mid: String(mid), hi: String(hi) },
      })
      lo = nextLo
    } else {
      const nextHi = mid - 1
      snapshots.push({
        values,
        target,
        currentIndex: mid,
        lo,
        mid,
        hi,
        discardedIndices: discardedOutside(lo, hi),
        matchedIndices: [],
        insertionMarker: null,
        comparisons,
        activeCodeLineIds: ['while', 'mid', 'go-left'],
        caption: `A[${mid}]=${formatNumberForDisplay(midVal)} > ${formatNumberForDisplay(target)}: discard right half [${mid}..${hi}], move hi -> ${nextHi}.`,
        invariant: `Since A is sorted ascending, all indices >= ${mid} are strictly greater than target.`,
        resultLabel: null,
        variables: { target: formatNumberForDisplay(target), lo: String(lo), mid: String(mid), hi: `${hi} -> ${nextHi}` },
      })
      hi = nextHi
    }
  }

  if (resultIndex === null) {
    snapshots.push({
      values,
      target,
      currentIndex: null,
      lo,
      mid: null,
      hi,
      discardedIndices: values.map((_, idx) => idx),
      matchedIndices: [],
      insertionMarker: lo,
      comparisons,
      activeCodeLineIds: ['miss'],
      caption: `Interval empty (lo=${lo} > hi=${hi}). Target ${formatNumberForDisplay(target)} not found (return -1).`,
      invariant: 'Search space shrank to empty without finding target.',
      resultLabel: 'Not found (-1)',
      variables: { target: formatNumberForDisplay(target), lo: String(lo), mid: '—', hi: String(hi) },
    })
  }

  return {
    algorithmId: 'binary-search',
    title: 'Binary Search',
    requiresSorted: true,
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(1)',
    code: BINARY_SEARCH_CODE,
    snapshots,
    resultIndex,
  }
}

export function generateLowerUpperBoundTrace(values: ReadonlyArray<number>, target: number): SearchTrace {
  const snapshots: SearchSnapshot[] = []
  let comparisons = 0
  const n = values.length

  const discardedOutside = (l: number, h: number): number[] => {
    const out: number[] = []
    for (let idx = 0; idx < n; idx += 1) {
      if (idx < l || idx >= h) out.push(idx)
    }
    return out
  }

  snapshots.push({
    values,
    target,
    currentIndex: null,
    lo: 0,
    mid: null,
    hi: n,
    discardedIndices: [],
    matchedIndices: [],
    insertionMarker: null,
    comparisons: 0,
    activeCodeLineIds: ['init'],
    caption: `Compute half-open Lower Bound (>= ${formatNumberForDisplay(target)}) and Upper Bound (> ${formatNumberForDisplay(target)}) on [0, ${n}).`,
    invariant: 'Half-open [lo, hi) tracks valid insertion positions in 0..n.',
    resultLabel: null,
    variables: { x: formatNumberForDisplay(target), phase: 'lower', lo: '0', hi: String(n) },
  })

  // Phase 1: Lower bound (first index >= target)
  let lo = 0
  let hi = n
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2)
    comparisons += 1
    const lt = values[mid] < target
    const nextLo = lt ? mid + 1 : lo
    const nextHi = lt ? hi : mid
    snapshots.push({
      values,
      target,
      currentIndex: mid,
      lo,
      mid,
      hi,
      discardedIndices: discardedOutside(lo, hi),
      matchedIndices: [],
      insertionMarker: null,
      comparisons,
      activeCodeLineIds: ['lb-loop', 'lb-mid', 'lb-branch'],
      caption: lt
        ? `Lower bound: A[${mid}]=${formatNumberForDisplay(values[mid])} < ${formatNumberForDisplay(target)}, so advance lo -> ${nextLo}.`
        : `Lower bound: A[${mid}]=${formatNumberForDisplay(values[mid])} >= ${formatNumberForDisplay(target)}, so tighten hi -> ${nextHi}.`,
      invariant: 'Everything before lo is < x; everything at/after hi is >= x.',
      resultLabel: null,
      variables: { x: formatNumberForDisplay(target), phase: 'lower', lo: `${lo}->${nextLo}`, hi: `${hi}->${nextHi}`, mid: String(mid) },
    })
    lo = nextLo
    hi = nextHi
  }
  const lower = lo

  snapshots.push({
    values,
    target,
    currentIndex: lower < n ? lower : null,
    lo: lower,
    mid: null,
    hi: lower,
    discardedIndices: [],
    matchedIndices: [],
    insertionMarker: lower,
    comparisons,
    activeCodeLineIds: ['lb-done'],
    caption: `Lower bound settled at index ${lower} (first index with A[i] >= ${formatNumberForDisplay(target)}). Now finding Upper Bound.`,
    invariant: `lower = ${lower}.`,
    resultLabel: `lower = ${lower}`,
    variables: { x: formatNumberForDisplay(target), lower: String(lower), phase: 'upper', lo: '0', hi: String(n) },
  })

  // Phase 2: Upper bound (first index > target)
  lo = 0
  hi = n
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2)
    comparisons += 1
    const le = values[mid] <= target
    const nextLo = le ? mid + 1 : lo
    const nextHi = le ? hi : mid
    snapshots.push({
      values,
      target,
      currentIndex: mid,
      lo,
      mid,
      hi,
      discardedIndices: discardedOutside(lo, hi),
      matchedIndices: [],
      insertionMarker: lower,
      comparisons,
      activeCodeLineIds: ['ub-loop', 'ub-branch'],
      caption: le
        ? `Upper bound: A[${mid}]=${formatNumberForDisplay(values[mid])} <= ${formatNumberForDisplay(target)}, so advance lo -> ${nextLo}.`
        : `Upper bound: A[${mid}]=${formatNumberForDisplay(values[mid])} > ${formatNumberForDisplay(target)}, so tighten hi -> ${nextHi}.`,
      invariant: 'Everything before lo is <= x; everything at/after hi is > x.',
      resultLabel: `lower = ${lower}`,
      variables: { x: formatNumberForDisplay(target), lower: String(lower), phase: 'upper', lo: `${lo}->${nextLo}`, hi: `${hi}->${nextHi}`, mid: String(mid) },
    })
    lo = nextLo
    hi = nextHi
  }
  const upper = lo
  const matched: number[] = []
  for (let idx = lower; idx < upper; idx += 1) matched.push(idx)

  snapshots.push({
    values,
    target,
    currentIndex: null,
    lo: lower,
    mid: null,
    hi: upper,
    discardedIndices: [],
    matchedIndices: matched,
    insertionMarker: lower,
    comparisons,
    activeCodeLineIds: ['ub-done'],
    caption: `Done! lower=${lower}, upper=${upper}. Target ${formatNumberForDisplay(target)} occurs ${upper - lower} time(s) in [${lower}, ${upper}).`,
    invariant: `Count of x equals upper - lower = ${upper - lower}.`,
    resultLabel: `[lower=${lower}, upper=${upper}) · count=${upper - lower}`,
    variables: { x: formatNumberForDisplay(target), lower: String(lower), upper: String(upper), count: String(upper - lower) },
  })

  return {
    algorithmId: 'lower-bound',
    title: 'Lower & Upper Bound',
    requiresSorted: true,
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(1)',
    code: LOWER_BOUND_CODE,
    snapshots,
    resultIndex: lower,
    upperIndex: upper,
  }
}

export function generateSearchTrace(
  algorithmId: SearchAlgorithmId,
  values: ReadonlyArray<number>,
  target: number,
): SearchTrace {
  switch (algorithmId) {
    case 'linear-search':
      return generateLinearSearchTrace(values, target)
    case 'binary-search':
      return generateBinarySearchTrace(values, target)
    case 'lower-bound':
      return generateLowerUpperBoundTrace(values, target)
  }
}
