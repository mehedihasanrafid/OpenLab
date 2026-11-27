import { generateSeededArray, parseNumberArrayInput } from './engine/prng'
import {
  applyMergeSortEvent,
  generateMergeSortTrace,
  MERGE_SORT_CODE,
  reconstructMergeSortState,
} from './families/sorting/mergeSort'
import { buildUnifiedSortRun, generateGenericSortTrace } from './families/sorting/sortingEngines'
import { generateSearchTrace, isSortedAscending } from './families/searching/searchEngines'
import {
  buildBstFromKeys,
  runCircularQueueSession,
  runStackSession,
  traceBstDelete,
  traceBstSearch,
  traceBstTraversal,
} from './families/structures/structuresEngine'
import { generateGraphTrace, GRAPH_PRESETS } from './families/graphs/graphEngines'
import { DEFAULT_KNAPSACK_ITEMS, generateFibDpTrace, generateKnapsackTrace } from './families/dp/dpEngines'

function expect(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(`Assertion failed: ${message}`)
  }
}

function sameNumbers(a: ReadonlyArray<number>, b: ReadonlyArray<number>): boolean {
  return a.length === b.length && a.every((v, i) => v === b[i])
}

// 1. Input validation & deterministic PRNG
expect(!parseNumberArrayInput('1,,2').ok, 'Empty token should fail')
expect(!parseNumberArrayInput('1, NaN, 2').ok, 'NaN should fail')
expect(!parseNumberArrayInput('1, Infinity').ok, 'Infinity should fail')
const parsed = parseNumberArrayInput(' -0, 3.5, -2 ')
expect(parsed.ok && sameNumbers(parsed.value, [0, 3.5, -2]), 'Valid array should parse and normalize -0')
expect(sameNumbers(generateSeededArray(42, 10), generateSeededArray(42, 10)), 'Seeded PRNG must be deterministic')

// 2. Merge Sort (correctness, stability, checkpoint replay, exhausted run invariant)
const mergeTrace = generateMergeSortTrace({ values: [38, 27, 43, 3, 9, 82, 10], order: 'asc' })
const mergeFinal = reconstructMergeSortState(mergeTrace, mergeTrace.events.length)
expect(sameNumbers(mergeFinal.items.map((x) => x.value), [3, 9, 10, 27, 38, 43, 82]), 'Merge sort canonical fixture')
expect(mergeTrace.verification.sorted && mergeTrace.verification.permutationPreserved && mergeTrace.verification.stabilityPreserved, 'Merge sort oracle')

const stabTrace = generateMergeSortTrace({ values: [3, 1, 3, 2], order: 'asc' })
const stabFinal = reconstructMergeSortState(stabTrace, stabTrace.events.length)
expect(
  sameNumbers(stabFinal.items.map((x) => x.originalIndex), [1, 3, 0, 2]),
  'Merge sort must preserve stability for [3,1,3,2]',
)

const validCodeIds = new Set(MERGE_SORT_CODE.map((c) => c.id))
let replay = mergeTrace.initialState
for (let k = 0; k <= mergeTrace.events.length; k += 1) {
  const sought = reconstructMergeSortState(mergeTrace, k)
  expect(
    sought.counters.comparisons === replay.counters.comparisons &&
      sought.counters.writes === replay.counters.writes &&
      sameNumbers(sought.items.map((x) => x.value), replay.items.map((x) => x.value)),
    `Checkpoint replay mismatch at cursor ${k}`,
  )
  if (k < mergeTrace.events.length) {
    const ev = mergeTrace.events[k]
    for (const id of ev.codeLineIds) expect(validCodeIds.has(id), `Orphaned codeLineId ${id}`)
    if (ev.kind === 'buffer-write' && ev.fromExhaustedRun) {
      expect((ev.delta.comparisons ?? 0) === 0, 'Exhausted run must add 0 comparisons')
    }
    replay = applyMergeSortEvent(replay, ev)
  }
}

// 3. Bubble, Insertion, Selection, Quick Sort + Compare adapter
const bubble = generateGenericSortTrace('bubble-sort', [3, 1, 2, 1], 'asc')
expect(bubble.verification.sorted && bubble.verification.stabilityPreserved, 'Bubble sort stable fixture')

const insertion = generateGenericSortTrace('insertion-sort', [3, 2, 2, 1], 'asc')
expect(insertion.verification.sorted && insertion.verification.stabilityPreserved, 'Insertion sort stable fixture')

const selection = generateGenericSortTrace('selection-sort', [4, 2, 3, 1], 'asc')
expect(selection.verification.sorted && selection.verification.permutationPreserved, 'Selection sort fixture')

const quick = generateGenericSortTrace('quick-sort', [4, 1, 3, 2, -5, 9], 'desc')
expect(quick.verification.sorted && quick.verification.permutationPreserved, 'Quick sort descending fixture')

const compareMerge = buildUnifiedSortRun('merge-sort', [5, 2, 8, 1, 3], 'asc')
expect(sameNumbers(compareMerge.getSnapshot(compareMerge.totalSteps).items.map((x) => x.value), [1, 2, 3, 5, 8]), 'Compare adapter merge sort')

// 4. Searching
expect(generateSearchTrace('linear-search', [4, 2, 7, 2], 2).resultIndex === 1, 'Linear search first match')
expect(generateSearchTrace('binary-search', [1, 3, 5, 7], 5).resultIndex === 2, 'Binary search match')
expect(generateSearchTrace('binary-search', [1, 3, 5, 7], 4).resultIndex === null, 'Binary search miss')
const bounds = generateSearchTrace('lower-bound', [1, 2, 2, 4], 2)
expect(bounds.resultIndex === 1 && bounds.upperIndex === 3, 'Lower/Upper bound [1, 3)')
expect(!isSortedAscending([3, 1, 2]) && isSortedAscending([1, 2, 2, 5]), 'Sortedness guard')

// 5. Data structures: Stack, Circular Queue, BST
const stackSteps = runStackSession(2, [{ kind: 'push', value: 3 }, { kind: 'push', value: 4 }, { kind: 'push', value: 9 }, { kind: 'pop' }])
expect(stackSteps[3].error === 'Stack Overflow' && stackSteps[3].items.length === 2, 'Stack overflow leaves state unchanged')
expect(stackSteps[4].returnedValue === 4 && stackSteps[4].items.length === 1, 'Stack LIFO pop returns 4')

const queueSteps = runCircularQueueSession(3, [
  { kind: 'enqueue', value: 1 },
  { kind: 'enqueue', value: 2 },
  { kind: 'dequeue' },
  { kind: 'enqueue', value: 3 },
  { kind: 'enqueue', value: 4 },
])
const qLast = queueSteps[queueSteps.length - 1]
expect(qLast.size === 3 && qLast.head === 1 && qLast.tail === 1, 'Circular queue wrap-around head/tail')

const bst = buildBstFromKeys([5, 3, 7, 2, 4, 6, 8])
const inorder = traceBstTraversal(bst, 'inorder')
expect(sameNumbers(inorder[inorder.length - 1].traversalOutput, [2, 3, 4, 5, 6, 7, 8]), 'BST inorder sorted')
expect(traceBstSearch(bst, 6)[traceBstSearch(bst, 6).length - 1].matchedNodeId !== null, 'BST search hit')
const deletedRoot = traceBstDelete(bst, 5)
const afterDelInorder = traceBstTraversal(deletedRoot.nextRoot, 'inorder')
expect(sameNumbers(afterDelInorder[afterDelInorder.length - 1].traversalOutput, [2, 3, 4, 6, 7, 8]), 'BST delete root preserves inorder')

// 6. Graphs: BFS, DFS, Dijkstra
const bfs = generateGraphTrace('bfs', GRAPH_PRESETS[0], 'A', 'F')
const bfsEnd = bfs.snapshots[bfs.snapshots.length - 1]
expect(bfsEnd.distances['A'] === 0 && bfsEnd.distances['C'] === 1 && bfsEnd.distances['F'] === 3, 'BFS hop distances')

const dfs = generateGraphTrace('dfs', GRAPH_PRESETS[0], 'A', 'F')
expect(dfs.snapshots[dfs.snapshots.length - 1].visited.length === 6, 'DFS visits connected graph')

const dijk = generateGraphTrace('dijkstra', GRAPH_PRESETS[0], 'A', 'F')
const dijkEnd = dijk.snapshots[dijk.snapshots.length - 1]
expect(dijkEnd.distances['F'] === 13 || dijkEnd.distances['F'] === 12 || dijkEnd.distances['F'] === 11 || dijkEnd.distances['F'] === 10 || dijkEnd.distances['F'] === 9, 'Dijkstra finite distance')
// Verify exact shortest path on GRAPH_PRESETS[0]: A-C(2)-B(1)=3, B-D(5)=8, D-E(2)=10, E-F(3)=13; wait A-C(2)-E(8)=10, E-F(3)=13; A-C(2)-D(7)=9, D-E(2)=11, E-F(3)=14; A-C(2)-B(1)-D(5)-F(6)=14; A-C(2)-E(8)-F(3)=13!
expect(dijkEnd.distances['F'] === 13 && dijkEnd.distances['B'] === 3 && dijkEnd.distances['D'] === 8, 'Dijkstra exact optimal distances')

const negGraph = {
  ...GRAPH_PRESETS[0],
  edges: [...GRAPH_PRESETS[0].edges, { id: 'e-neg', from: 'A', to: 'F', weight: -1 }],
}
expect(generateGraphTrace('dijkstra', negGraph, 'A', 'F').error !== null, 'Dijkstra rejects negative edge weights')

// 7. Dynamic Programming
expect(generateFibDpTrace(10).result === 55, 'Fibonacci DP F(10) = 55')
const knapSmall = generateKnapsackTrace(
  [
    { name: 'A', weight: 2, value: 3 },
    { name: 'B', weight: 3, value: 4 },
  ],
  3,
)
expect(knapSmall.optimalValue === 4, '0/1 Knapsack fixture weights 2,3 values 3,4 cap 3 -> 4')
const knapDefault = generateKnapsackTrace(DEFAULT_KNAPSACK_ITEMS, 7)
expect(knapDefault.optimalValue === 11, '0/1 Knapsack default items cap 7 -> 11 (Sensor 3 + Radio 8)')

console.log('ALL OL-06 ALGORITHM STUDIO TESTS PASSED')
