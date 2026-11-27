import type {
  ArrayItem,
  CallFrame,
  CodeLine,
  CounterDelta,
  CounterState,
  MergeSortEvent,
  MergeSortInput,
  MergeSortState,
  MergeSortTrace,
  MergeSortVerification,
  RangeTreeNode,
  SortOrder,
} from '../../engine/types'
import { formatNumberForDisplay } from '../../engine/prng'

export const MERGE_SORT_DEFAULT_VALUES: ReadonlyArray<number> = [38, 27, 43, 3, 9, 82, 10]

export interface SortPreset {
  readonly id: string
  readonly label: string
  readonly description: string
  readonly values: ReadonlyArray<number>
}

export const MERGE_SORT_PRESETS: ReadonlyArray<SortPreset> = [
  {
    id: 'default',
    label: 'Classic (7)',
    description: 'OL-06 canonical sample [38, 27, 43, 3, 9, 82, 10]',
    values: MERGE_SORT_DEFAULT_VALUES,
  },
  {
    id: 'duplicates',
    label: 'Stability ties',
    description: 'Equal keys to verify stable left-first ordering',
    values: [3, 1, 3, 2, 1, 2],
  },
  {
    id: 'negatives',
    label: 'Negatives & zero',
    description: 'Shared zero baseline with negative values and duplicates',
    values: [-5, 12, -1, 0, 7, -5, 3],
  },
  {
    id: 'reverse',
    label: 'Reverse',
    description: 'Strictly descending input',
    values: [9, 7, 5, 3, 1, -2],
  },
  {
    id: 'sorted',
    label: 'Already sorted',
    description: 'Merge sort still splits and merges in Θ(n log n)',
    values: [2, 4, 6, 8, 10, 12],
  },
  {
    id: 'singleton',
    label: 'Singleton',
    description: 'Immediate base case hi - lo <= 1',
    values: [42],
  },
  {
    id: 'empty',
    label: 'Empty',
    description: 'Empty array edge case []',
    values: [],
  },
]

export const MERGE_SORT_CODE: ReadonlyArray<CodeLine> = [
  { id: 'fn-start', text: 'procedure mergeSort(A, lo, hi):  // half-open [lo, hi)' },
  { id: 'base-check', text: '  if hi - lo <= 1:' },
  { id: 'base-return', text: '    return  // range of length <= 1 is locally sorted' },
  { id: 'compute-mid', text: '  mid = floor((lo + hi) / 2)' },
  { id: 'recurse-left', text: '  mergeSort(A, lo, mid)' },
  { id: 'recurse-right', text: '  mergeSort(A, mid, hi)' },
  { id: 'merge-init', text: '  i = lo, j = mid, k = 0, aux = array(hi - lo)' },
  { id: 'merge-while', text: '  while i < mid and j < hi:' },
  { id: 'merge-compare', text: '    if inOrder(A[i], A[j]):  // left-first tie keeps stability' },
  { id: 'merge-take-left', text: '      aux[k++] = A[i++]' },
  { id: 'merge-take-right', text: '    else: aux[k++] = A[j++]' },
  { id: 'merge-drain-left', text: '  while i < mid: aux[k++] = A[i++]  // no comparisons' },
  { id: 'merge-drain-right', text: '  while j < hi:  aux[k++] = A[j++]  // no comparisons' },
  { id: 'copy-back', text: '  for t = 0 .. hi - lo - 1: A[lo + t] = aux[t]' },
  { id: 'done', text: '  return A  // verified sorted, permutation & stable' },
]

function makeInitialItems(values: ReadonlyArray<number>): ArrayItem[] {
  return values.map((value, index) => ({
    id: `item-${index}`,
    value: Object.is(value, -0) ? 0 : value,
    originalIndex: index,
  }))
}

function emptyCounters(): CounterState {
  return {
    comparisons: 0,
    reads: 0,
    writes: 0,
    auxWrites: 0,
    maxCallDepth: 0,
    auxPeakCells: 0,
  }
}

export function createInitialMergeSortState(input: MergeSortInput): MergeSortState {
  const items = makeInitialItems(input.values)
  const count = items.length
  return {
    items,
    activeRange: count > 0 ? [0, count] : null,
    splitMid: null,
    comparedIndices: null,
    writtenIndex: null,
    readyRange: null,
    sortedIndices: [],
    mergeBuffer: null,
    callStack: [],
    rangeTree: [],
    counters: emptyCounters(),
    activeCodeLineIds: [],
    caption:
      count === 0
        ? 'Initial state: empty array []. Press Play or Step to verify the trivial base case.'
        : `Initial state: ${count} ${count === 1 ? 'element' : 'elements'} ready for top-down Merge Sort (${input.order === 'asc' ? 'ascending' : 'descending'}, half-open [0, ${count})).`,
    invariant: 'Stable left-first merge preserves the original index order of equal keys.',
    phase: 'initial',
    verification: null,
  }
}

function isLeftPreferred(left: number, right: number, order: SortOrder): boolean {
  return order === 'asc' ? left <= right : left >= right
}

/**
 * Independent correctness oracle verifying monotonic ordering,
 * exact permutation of item identities, and stability for equal keys.
 */
export function verifyMergeSortResult(
  initialItems: ReadonlyArray<ArrayItem>,
  finalItems: ReadonlyArray<ArrayItem>,
  order: SortOrder,
): MergeSortVerification {
  let sorted = true
  let stabilityPreserved = true

  for (let idx = 1; idx < finalItems.length; idx += 1) {
    const prev = finalItems[idx - 1]
    const curr = finalItems[idx]
    if (order === 'asc' ? prev.value > curr.value : prev.value < curr.value) {
      sorted = false
    }
    if (prev.value === curr.value && prev.originalIndex > curr.originalIndex) {
      stabilityPreserved = false
    }
  }

  let permutationPreserved = initialItems.length === finalItems.length
  if (permutationPreserved) {
    const seen = new Map<string, number>()
    for (const item of initialItems) {
      seen.set(item.id, item.value)
    }
    const used = new Set<string>()
    for (const item of finalItems) {
      const expectedValue = seen.get(item.id)
      if (expectedValue === undefined || expectedValue !== item.value || used.has(item.id)) {
        permutationPreserved = false
        break
      }
      used.add(item.id)
    }
    if (used.size !== seen.size) {
      permutationPreserved = false
    }
  }

  return {
    sorted,
    permutationPreserved,
    stabilityPreserved,
    order,
  }
}

/**
 * Pure deterministic Merge Sort generator producing real semantic execution events.
 * Uses half-open ranges [lo, hi), midpoint floor((lo + hi) / 2), stable left-first ties,
 * explicit auxiliary buffer writes, and explicit copy-back steps.
 */
export function* runMergeSort(
  input: MergeSortInput,
): Generator<MergeSortEvent, MergeSortVerification, void> {
  const initialItems = makeInitialItems(input.values)
  const working: ArrayItem[] = [...initialItems]
  const order = input.order
  let seq = 0
  let frameCounter = 0

  const nextSeq = () => {
    const current = seq
    seq += 1
    return current
  }

  function* sortRange(
    lo: number,
    hi: number,
    depth: number,
    parentId: string | null,
    side: 'root' | 'left' | 'right',
  ): Generator<MergeSortEvent, void, void> {
    const frameId = `f-${frameCounter}`
    frameCounter += 1

    yield {
      kind: 'frame-enter',
      seq: nextSeq(),
      frameId,
      parentId,
      side,
      lo,
      hi,
      depth,
      codeLineIds: ['fn-start'],
      caption: `Enter mergeSort(lo=${lo}, hi=${hi}) on half-open range [${lo}, ${hi}) (length ${hi - lo}).`,
      invariant: `Call stack depth is ${depth}. Unrelated indices outside [${lo}, ${hi}) are untouched.`,
      delta: {},
    }

    if (hi - lo <= 1) {
      yield {
        kind: 'base-case',
        seq: nextSeq(),
        frameId,
        lo,
        hi,
        codeLineIds: ['base-check', 'base-return'],
        caption:
          hi - lo === 0
            ? `Base case: empty range [${lo}, ${hi}) is trivially sorted.`
            : `Base case: singleton range [${lo}, ${hi}) holding A[${lo}]=${formatNumberForDisplay(working[lo].value)} is locally ready (not globally sorted yet).`,
        invariant: 'A subrange of length <= 1 satisfies the sorted invariant locally.',
        delta: {},
      }

      yield {
        kind: 'frame-exit',
        seq: nextSeq(),
        frameId,
        lo,
        hi,
        codeLineIds: ['base-return'],
        caption: `Return from mergeSort(${lo}, ${hi}).`,
        delta: {},
      }
      return
    }

    const mid = Math.floor((lo + hi) / 2)

    yield {
      kind: 'split',
      seq: nextSeq(),
      frameId,
      lo,
      mid,
      hi,
      codeLineIds: ['compute-mid', 'recurse-left'],
      caption: `Split [${lo}, ${hi}) at mid=${mid} into left [${lo}, ${mid}) and right [${mid}, ${hi}).`,
      invariant: `Subranges [${lo}, ${mid}) and [${mid}, ${hi}) partition [${lo}, ${hi}) with balanced lengths.`,
      delta: {},
    }

    yield* sortRange(lo, mid, depth + 1, frameId, 'left')
    yield* sortRange(mid, hi, depth + 1, frameId, 'right')

    yield {
      kind: 'merge-start',
      seq: nextSeq(),
      frameId,
      lo,
      mid,
      hi,
      codeLineIds: ['merge-init'],
      caption: `Merge sorted runs [${lo}, ${mid}) and [${mid}, ${hi}) into auxiliary buffer of size ${hi - lo}.`,
      invariant: `Both A[${lo}..${mid - 1}] and A[${mid}..${hi - 1}] are sorted; pointers start at i=${lo}, j=${mid}, k=0.`,
      delta: {},
    }

    const aux: ArrayItem[] = new Array<ArrayItem>(hi - lo)
    let i = lo
    let j = mid
    let k = 0

    while (i < mid && j < hi) {
      const leftItem = working[i]
      const rightItem = working[j]
      const isTie = leftItem.value === rightItem.value
      const takeLeft = isLeftPreferred(leftItem.value, rightItem.value, order)
      const chosenSide: 'left' | 'right' = takeLeft ? 'left' : 'right'

      const leftVal = formatNumberForDisplay(leftItem.value)
      const rightVal = formatNumberForDisplay(rightItem.value)
      const relationText = isTie
        ? `equal (${leftVal} == ${rightVal}), so take left head to preserve stability`
        : takeLeft
          ? `${leftVal} ${order === 'asc' ? '<' : '>'} ${rightVal}, so choose left head`
          : `${rightVal} ${order === 'asc' ? '<' : '>'} ${leftVal}, so choose right head`

      yield {
        kind: 'compare',
        seq: nextSeq(),
        frameId,
        leftIndex: i,
        rightIndex: j,
        leftItem,
        rightItem,
        chosenSide,
        isTie,
        codeLineIds: ['merge-while', 'merge-compare'],
        caption: `Compare A[${i}]=${leftVal} (#${leftItem.originalIndex}) with A[${j}]=${rightVal} (#${rightItem.originalIndex}): ${relationText}.`,
        invariant: 'aux[0..k-1] contains the k smallest (or largest for desc) items in sorted stable order.',
        delta: { comparisons: 1, reads: 2 },
      }

      if (takeLeft) {
        const sourceIndex = i
        const targetK = k
        aux[targetK] = leftItem
        i += 1
        k += 1
        yield {
          kind: 'buffer-write',
          seq: nextSeq(),
          frameId,
          sourceSide: 'left',
          sourceIndex,
          targetK,
          item: leftItem,
          fromExhaustedRun: false,
          nextI: i,
          nextJ: j,
          nextK: k,
          codeLineIds: ['merge-take-left'],
          caption: `Copy A[${sourceIndex}]=${leftVal} (#${leftItem.originalIndex}) into aux[${targetK}]; advance i->${i}, k->${k}.`,
          invariant: 'Source array remains intact until copy-back; aux holds a stable copy.',
          delta: { reads: 1, auxWrites: 1 },
        }
      } else {
        const sourceIndex = j
        const targetK = k
        aux[targetK] = rightItem
        j += 1
        k += 1
        yield {
          kind: 'buffer-write',
          seq: nextSeq(),
          frameId,
          sourceSide: 'right',
          sourceIndex,
          targetK,
          item: rightItem,
          fromExhaustedRun: false,
          nextI: i,
          nextJ: j,
          nextK: k,
          codeLineIds: ['merge-take-right'],
          caption: `Copy A[${sourceIndex}]=${rightVal} (#${rightItem.originalIndex}) into aux[${targetK}]; advance j->${j}, k->${k}.`,
          invariant: 'Source array remains intact until copy-back; aux holds a stable copy.',
          delta: { reads: 1, auxWrites: 1 },
        }
      }
    }

    while (i < mid) {
      const leftItem = working[i]
      const sourceIndex = i
      const targetK = k
      aux[targetK] = leftItem
      i += 1
      k += 1
      yield {
        kind: 'buffer-write',
        seq: nextSeq(),
        frameId,
        sourceSide: 'left',
        sourceIndex,
        targetK,
        item: leftItem,
        fromExhaustedRun: true,
        nextI: i,
        nextJ: j,
        nextK: k,
        codeLineIds: ['merge-drain-left'],
        caption: `Right run exhausted: copy remaining A[${sourceIndex}]=${formatNumberForDisplay(leftItem.value)} (#${leftItem.originalIndex}) to aux[${targetK}] without adding a comparison.`,
        invariant: 'Draining an unexhausted run requires zero key comparisons.',
        delta: { reads: 1, auxWrites: 1 },
      }
    }

    while (j < hi) {
      const rightItem = working[j]
      const sourceIndex = j
      const targetK = k
      aux[targetK] = rightItem
      j += 1
      k += 1
      yield {
        kind: 'buffer-write',
        seq: nextSeq(),
        frameId,
        sourceSide: 'right',
        sourceIndex,
        targetK,
        item: rightItem,
        fromExhaustedRun: true,
        nextI: i,
        nextJ: j,
        nextK: k,
        codeLineIds: ['merge-drain-right'],
        caption: `Left run exhausted: copy remaining A[${sourceIndex}]=${formatNumberForDisplay(rightItem.value)} (#${rightItem.originalIndex}) to aux[${targetK}] without adding a comparison.`,
        invariant: 'Draining an unexhausted run requires zero key comparisons.',
        delta: { reads: 1, auxWrites: 1 },
      }
    }

    for (let offset = 0; offset < aux.length; offset += 1) {
      const item = aux[offset]
      const targetIndex = lo + offset
      working[targetIndex] = item
      yield {
        kind: 'copy-back',
        seq: nextSeq(),
        frameId,
        auxIndex: offset,
        targetIndex,
        item,
        codeLineIds: ['copy-back'],
        caption: `Copy back aux[${offset}]=${formatNumberForDisplay(item.value)} (#${item.originalIndex}) into A[${targetIndex}].`,
        invariant: `A[${lo}..${targetIndex}] now holds the merged prefix from aux.`,
        delta: { reads: 1, writes: 1 },
      }
    }

    yield {
      kind: 'range-merged',
      seq: nextSeq(),
      frameId,
      lo,
      hi,
      codeLineIds: ['copy-back'],
      caption: `Range [${lo}, ${hi}) merged and written back into A.`,
      invariant: `A[${lo}..${hi - 1}] is now sorted and stable.`,
      delta: {},
    }

    yield {
      kind: 'frame-exit',
      seq: nextSeq(),
      frameId,
      lo,
      hi,
      codeLineIds: ['copy-back'],
      caption: `Return from mergeSort(${lo}, ${hi}).`,
      delta: {},
    }
  }

  yield* sortRange(0, working.length, 1, null, 'root')

  const verification = verifyMergeSortResult(initialItems, working, order)

  yield {
    kind: 'complete',
    seq: nextSeq(),
    verification,
    codeLineIds: ['done'],
    caption:
      working.length === 0
        ? 'Merge Sort complete on empty array [].'
        : `Merge Sort complete: ${working.length} items verified (${verification.sorted ? 'monotonic' : 'ORDER FAIL'}, ${verification.permutationPreserved ? 'permutation OK' : 'PERM FAIL'}, ${verification.stabilityPreserved ? 'stable OK' : 'STABILITY FAIL'}).`,
    invariant: 'All elements are globally sorted with original equal-key order preserved.',
    delta: {},
  }

  return verification
}

function applyDelta(
  counters: CounterState,
  delta: CounterDelta,
  callDepth: number,
  auxLen: number,
): CounterState {
  return {
    comparisons: counters.comparisons + (delta.comparisons ?? 0),
    reads: counters.reads + (delta.reads ?? 0),
    writes: counters.writes + (delta.writes ?? 0),
    auxWrites: counters.auxWrites + (delta.auxWrites ?? 0),
    maxCallDepth: Math.max(counters.maxCallDepth, callDepth),
    auxPeakCells: Math.max(counters.auxPeakCells, auxLen),
  }
}

function updateFrameStatus(
  stack: ReadonlyArray<CallFrame>,
  frameId: string,
  updater: (frame: CallFrame) => CallFrame,
): CallFrame[] {
  return stack.map((frame) => (frame.frameId === frameId ? updater(frame) : frame))
}

function updateTreeNode(
  tree: ReadonlyArray<RangeTreeNode>,
  frameId: string,
  updater: (node: RangeTreeNode) => RangeTreeNode,
): RangeTreeNode[] {
  return tree.map((node) => (node.frameId === frameId ? updater(node) : node))
}

/**
 * Pure event reducer: derives the exact next MergeSortState from an immutable prior state
 * and a single semantic TraceEvent.
 */
export function applyMergeSortEvent(state: MergeSortState, event: MergeSortEvent): MergeSortState {
  switch (event.kind) {
    case 'frame-enter': {
      const nextFrame: CallFrame = {
        frameId: event.frameId,
        lo: event.lo,
        hi: event.hi,
        mid: null,
        depth: event.depth,
        status: 'splitting',
      }
      const nextStack = [...state.callStack, nextFrame]
      const nextNode: RangeTreeNode = {
        frameId: event.frameId,
        parentId: event.parentId,
        lo: event.lo,
        hi: event.hi,
        mid: null,
        depth: event.depth,
        side: event.side,
        status: 'active',
      }
      const nextTree = [...state.rangeTree, nextNode]
      return {
        ...state,
        activeRange: [event.lo, event.hi],
        splitMid: null,
        comparedIndices: null,
        writtenIndex: null,
        readyRange: null,
        mergeBuffer: null,
        callStack: nextStack,
        rangeTree: nextTree,
        counters: applyDelta(state.counters, event.delta, nextStack.length, 0),
        activeCodeLineIds: event.codeLineIds,
        caption: event.caption,
        invariant: event.invariant ?? state.invariant,
        phase: 'dividing',
      }
    }

    case 'base-case': {
      const nextStack = updateFrameStatus(state.callStack, event.frameId, (frame) => ({
        ...frame,
        status: 'base',
      }))
      const nextTree = updateTreeNode(state.rangeTree, event.frameId, (node) => ({
        ...node,
        status: 'base',
      }))
      return {
        ...state,
        activeRange: [event.lo, event.hi],
        splitMid: null,
        comparedIndices: null,
        writtenIndex: null,
        readyRange: [event.lo, event.hi],
        callStack: nextStack,
        rangeTree: nextTree,
        counters: applyDelta(state.counters, event.delta, nextStack.length, 0),
        activeCodeLineIds: event.codeLineIds,
        caption: event.caption,
        invariant: event.invariant ?? state.invariant,
        phase: 'base',
      }
    }

    case 'split': {
      const nextStack = updateFrameStatus(state.callStack, event.frameId, (frame) => ({
        ...frame,
        mid: event.mid,
        status: 'splitting',
      }))
      const nextTree = updateTreeNode(state.rangeTree, event.frameId, (node) => ({
        ...node,
        mid: event.mid,
        status: 'active',
      }))
      return {
        ...state,
        activeRange: [event.lo, event.hi],
        splitMid: event.mid,
        comparedIndices: null,
        writtenIndex: null,
        readyRange: null,
        callStack: nextStack,
        rangeTree: nextTree,
        counters: applyDelta(state.counters, event.delta, nextStack.length, 0),
        activeCodeLineIds: event.codeLineIds,
        caption: event.caption,
        invariant: event.invariant ?? state.invariant,
        phase: 'dividing',
      }
    }

    case 'merge-start': {
      const length = event.hi - event.lo
      const nextStack = updateFrameStatus(state.callStack, event.frameId, (frame) => ({
        ...frame,
        mid: event.mid,
        status: 'merging',
      }))
      const nextTree = updateTreeNode(state.rangeTree, event.frameId, (node) => ({
        ...node,
        mid: event.mid,
        status: 'merging',
      }))
      return {
        ...state,
        activeRange: [event.lo, event.hi],
        splitMid: event.mid,
        comparedIndices: null,
        writtenIndex: null,
        readyRange: null,
        mergeBuffer: {
          lo: event.lo,
          mid: event.mid,
          hi: event.hi,
          i: event.lo,
          j: event.mid,
          k: 0,
          slots: new Array<ArrayItem | null>(length).fill(null),
          lastWrittenK: null,
          lastSourceIndex: null,
          lastSourceSide: null,
        },
        callStack: nextStack,
        rangeTree: nextTree,
        counters: applyDelta(state.counters, event.delta, nextStack.length, length),
        activeCodeLineIds: event.codeLineIds,
        caption: event.caption,
        invariant: event.invariant ?? state.invariant,
        phase: 'merging',
      }
    }

    case 'compare': {
      const auxLen = state.mergeBuffer ? state.mergeBuffer.slots.length : 0
      return {
        ...state,
        comparedIndices: [event.leftIndex, event.rightIndex],
        writtenIndex: null,
        mergeBuffer: state.mergeBuffer
          ? {
              ...state.mergeBuffer,
              lastWrittenK: null,
              lastSourceIndex: null,
              lastSourceSide: null,
            }
          : null,
        counters: applyDelta(state.counters, event.delta, state.callStack.length, auxLen),
        activeCodeLineIds: event.codeLineIds,
        caption: event.caption,
        invariant: event.invariant ?? state.invariant,
        phase: 'merging',
      }
    }

    case 'buffer-write': {
      const prevBuffer = state.mergeBuffer
      const nextSlots = prevBuffer ? [...prevBuffer.slots] : []
      nextSlots[event.targetK] = event.item
      const nextBuffer = prevBuffer
        ? {
            ...prevBuffer,
            i: event.nextI,
            j: event.nextJ,
            k: event.nextK,
            slots: nextSlots,
            lastWrittenK: event.targetK,
            lastSourceIndex: event.sourceIndex,
            lastSourceSide: event.sourceSide,
          }
        : null
      return {
        ...state,
        comparedIndices: null,
        writtenIndex: null,
        mergeBuffer: nextBuffer,
        counters: applyDelta(
          state.counters,
          event.delta,
          state.callStack.length,
          nextSlots.length,
        ),
        activeCodeLineIds: event.codeLineIds,
        caption: event.caption,
        invariant: event.invariant ?? state.invariant,
        phase: 'merging',
      }
    }

    case 'copy-back': {
      const nextItems = [...state.items]
      nextItems[event.targetIndex] = event.item
      const nextStack = updateFrameStatus(state.callStack, event.frameId, (frame) => ({
        ...frame,
        status: 'copying',
      }))
      const auxLen = state.mergeBuffer ? state.mergeBuffer.slots.length : 0
      return {
        ...state,
        items: nextItems,
        comparedIndices: null,
        writtenIndex: event.targetIndex,
        mergeBuffer: state.mergeBuffer
          ? {
              ...state.mergeBuffer,
              lastWrittenK: event.auxIndex,
              lastSourceIndex: null,
              lastSourceSide: null,
            }
          : null,
        callStack: nextStack,
        counters: applyDelta(state.counters, event.delta, nextStack.length, auxLen),
        activeCodeLineIds: event.codeLineIds,
        caption: event.caption,
        invariant: event.invariant ?? state.invariant,
        phase: 'copying',
      }
    }

    case 'range-merged': {
      const nextStack = updateFrameStatus(state.callStack, event.frameId, (frame) => ({
        ...frame,
        status: 'done',
      }))
      const nextTree = updateTreeNode(state.rangeTree, event.frameId, (node) => ({
        ...node,
        status: 'done',
      }))
      return {
        ...state,
        activeRange: [event.lo, event.hi],
        splitMid: null,
        comparedIndices: null,
        writtenIndex: null,
        readyRange: [event.lo, event.hi],
        mergeBuffer: null,
        callStack: nextStack,
        rangeTree: nextTree,
        counters: applyDelta(state.counters, event.delta, nextStack.length, 0),
        activeCodeLineIds: event.codeLineIds,
        caption: event.caption,
        invariant: event.invariant ?? state.invariant,
        phase: 'copying',
      }
    }

    case 'frame-exit': {
      const nextStack = state.callStack.slice(0, -1)
      const parentFrame = nextStack[nextStack.length - 1] ?? null
      const nextTree = updateTreeNode(state.rangeTree, event.frameId, (node) => ({
        ...node,
        status: 'done',
      }))
      return {
        ...state,
        activeRange: parentFrame ? [parentFrame.lo, parentFrame.hi] : [event.lo, event.hi],
        splitMid: parentFrame ? parentFrame.mid : null,
        comparedIndices: null,
        writtenIndex: null,
        callStack: nextStack,
        rangeTree: nextTree,
        counters: applyDelta(state.counters, event.delta, nextStack.length, 0),
        activeCodeLineIds: event.codeLineIds,
        caption: event.caption,
        invariant: event.invariant ?? state.invariant,
      }
    }

    case 'complete': {
      return {
        ...state,
        activeRange: state.items.length > 0 ? [0, state.items.length] : null,
        splitMid: null,
        comparedIndices: null,
        writtenIndex: null,
        readyRange: null,
        sortedIndices: state.items.map((_, index) => index),
        mergeBuffer: null,
        callStack: [],
        counters: applyDelta(state.counters, event.delta, 0, 0),
        activeCodeLineIds: event.codeLineIds,
        caption: event.caption,
        invariant: event.invariant ?? state.invariant,
        phase: 'complete',
        verification: event.verification,
      }
    }
  }
}

export function generateMergeSortTrace(
  input: MergeSortInput,
  checkpointInterval = 64,
): MergeSortTrace {
  const initialState = createInitialMergeSortState(input)
  const events: MergeSortEvent[] = []
  const checkpoints = new Map<number, MergeSortState>([[0, initialState]])

  const generator = runMergeSort(input)
  let state = initialState
  let verification: MergeSortVerification = {
    sorted: true,
    permutationPreserved: true,
    stabilityPreserved: true,
    order: input.order,
  }

  while (true) {
    const step = generator.next()
    if (step.done) {
      verification = step.value
      break
    }
    const event = step.value
    events.push(event)
    state = applyMergeSortEvent(state, event)
    if (events.length % checkpointInterval === 0) {
      checkpoints.set(events.length, state)
    }
  }

  checkpoints.set(events.length, state)

  return {
    input,
    initialState,
    events,
    checkpoints,
    checkpointInterval,
    verification,
  }
}

/**
 * Reconstructs exact state at cursor k (0 <= k <= events.length)
 * by jumping to the nearest earlier checkpoint and replaying forward.
 */
export function reconstructMergeSortState(trace: MergeSortTrace, cursor: number): MergeSortState {
  const clamped = Math.max(0, Math.min(trace.events.length, Math.floor(cursor)))
  const exact = trace.checkpoints.get(clamped)
  if (exact) {
    return exact
  }

  const baseCursor = Math.floor(clamped / trace.checkpointInterval) * trace.checkpointInterval
  let state = trace.checkpoints.get(baseCursor) ?? trace.initialState
  for (let idx = baseCursor; idx < clamped; idx += 1) {
    state = applyMergeSortEvent(state, trace.events[idx])
  }
  return state
}
