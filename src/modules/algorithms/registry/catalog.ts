export type CatalogReadiness = 'live' | 'planned'

export type LiveToolId =
  | 'merge-sort'
  | 'bubble-sort'
  | 'insertion-sort'
  | 'selection-sort'
  | 'quick-sort'
  | 'compare-sort'
  | 'linear-search'
  | 'binary-search'
  | 'lower-bound'
  | 'stack'
  | 'circular-queue'
  | 'binary-search-tree'
  | 'bfs'
  | 'dfs'
  | 'dijkstra'
  | 'fibonacci-dp'
  | 'knapsack-01'
  | 'complexity'

export interface CatalogEntry {
  readonly id: string
  readonly title: string
  readonly family: string
  readonly stage: 'P1' | 'P2' | 'P3' | 'P4'
  readonly readiness: CatalogReadiness
  readonly timeComplexity: string
  readonly spaceComplexity: string
  readonly summary: string
}

export interface PlannedFamilySummary {
  readonly id: string
  readonly title: string
  readonly plannedCount: number
  readonly note: string
}

export const ALGORITHM_CATALOG: ReadonlyArray<CatalogEntry> = [
  // Sorting (P1 Live + P2 Planned)
  {
    id: 'merge-sort',
    title: 'Merge Sort',
    family: 'Sorting',
    stage: 'P1',
    readiness: 'live',
    timeComplexity: 'Θ(n log n)',
    spaceComplexity: 'O(n) aux + O(log n) stack',
    summary: 'Top-down divide-and-conquer stable sort with explicit auxiliary buffer and recursion range tree.',
  },
  {
    id: 'bubble-sort',
    title: 'Bubble Sort',
    family: 'Sorting',
    stage: 'P1',
    readiness: 'live',
    timeComplexity: 'O(n) best · O(n²) worst',
    spaceComplexity: 'O(1) aux',
    summary: 'Adjacent comparisons and swaps with shrinking unsorted suffix and early-exit pass detection.',
  },
  {
    id: 'insertion-sort',
    title: 'Insertion Sort',
    family: 'Sorting',
    stage: 'P1',
    readiness: 'live',
    timeComplexity: 'O(n) best · O(n²) worst',
    spaceComplexity: 'O(1) aux',
    summary: 'Lifts held key, shifts sorted prefix right with explicit logical hole, and inserts stably.',
  },
  {
    id: 'selection-sort',
    title: 'Selection Sort',
    family: 'Sorting',
    stage: 'P1',
    readiness: 'live',
    timeComplexity: 'Θ(n²)',
    spaceComplexity: 'O(1) aux',
    summary: 'Scans unsorted suffix for minimum/maximum candidate and swaps into prefix (unstable).',
  },
  {
    id: 'quick-sort',
    title: 'Quick Sort (Lomuto)',
    family: 'Sorting',
    stage: 'P1',
    readiness: 'live',
    timeComplexity: 'O(n log n) avg · O(n²) worst',
    spaceComplexity: 'O(log n) – O(n) stack',
    summary: 'Last-element Lomuto partition with store/scan pointers and pivot-only finalization.',
  },
  {
    id: 'compare-sort',
    title: 'Sorting Comparison',
    family: 'Sorting',
    stage: 'P1',
    readiness: 'live',
    timeComplexity: 'Multi-algorithm',
    spaceComplexity: 'Identical input copies',
    summary: 'Run up to 4 sorting algorithms side-by-side in lockstep on the exact same array and seed.',
  },
  {
    id: 'heap-sort',
    title: 'Heap Sort',
    family: 'Sorting',
    stage: 'P2',
    readiness: 'planned',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(1) aux',
    summary: 'Build max heap and sift down with linked array/tree view.',
  },
  {
    id: 'counting-sort',
    title: 'Counting / Radix Sort',
    family: 'Sorting',
    stage: 'P2',
    readiness: 'planned',
    timeComplexity: 'O(n + k) / O(d(n + b))',
    spaceComplexity: 'O(n + k)',
    summary: 'Non-comparison integer bucket sorting with frequency/prefix bins.',
  },

  // Searching (P1 Live)
  {
    id: 'linear-search',
    title: 'Linear Search',
    family: 'Searching',
    stage: 'P1',
    readiness: 'live',
    timeComplexity: 'O(n) worst',
    spaceComplexity: 'O(1)',
    summary: 'Left-to-right scan returning first match or exhaustion.',
  },
  {
    id: 'binary-search',
    title: 'Binary Search',
    family: 'Searching',
    stage: 'P1',
    readiness: 'live',
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(1)',
    summary: 'Halves sorted intervals with lo/mid/hi pointers and explicit sorted-input guard.',
  },
  {
    id: 'lower-bound',
    title: 'Lower & Upper Bound',
    family: 'Searching',
    stage: 'P1',
    readiness: 'live',
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(1)',
    summary: 'Half-open binary search locating first >= x and first > x insertion bounds.',
  },

  // Data Structures (P1 Live)
  {
    id: 'stack',
    title: 'Stack (LIFO)',
    family: 'Data Structures',
    stage: 'P1',
    readiness: 'live',
    timeComplexity: 'O(1) push/pop/peek',
    spaceComplexity: 'O(capacity)',
    summary: 'Bounded LIFO playground with explicit overflow and underflow state preservation.',
  },
  {
    id: 'circular-queue',
    title: 'Circular Queue',
    family: 'Data Structures',
    stage: 'P1',
    readiness: 'live',
    timeComplexity: 'O(1) enqueue/dequeue',
    spaceComplexity: 'O(capacity)',
    summary: 'Fixed-capacity ring buffer showing modulo head/tail wrap-around and occupancy.',
  },
  {
    id: 'binary-search-tree',
    title: 'Binary Search Tree',
    family: 'Data Structures',
    stage: 'P1',
    readiness: 'live',
    timeComplexity: 'O(h) avg · O(n) worst',
    spaceComplexity: 'O(n)',
    summary: 'Interactive insert, search, delete (successor policy), and preorder/inorder/postorder traversals.',
  },
  {
    id: 'avl-tree',
    title: 'AVL Tree Rotations',
    family: 'Data Structures',
    stage: 'P2',
    readiness: 'planned',
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(n)',
    summary: 'Balance factors and LL/RR/LR/RL tree rotations.',
  },

  // Graphs (P1 Live)
  {
    id: 'bfs',
    title: 'Breadth-First Search',
    family: 'Graphs',
    stage: 'P1',
    readiness: 'live',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    summary: 'Queue frontier exploration computing minimum unweighted hop distances.',
  },
  {
    id: 'dfs',
    title: 'Depth-First Search',
    family: 'Graphs',
    stage: 'P1',
    readiness: 'live',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    summary: 'Explicit stack traversal with deterministic alphabetical neighbor order.',
  },
  {
    id: 'dijkstra',
    title: "Dijkstra's Shortest Path",
    family: 'Graphs',
    stage: 'P1',
    readiness: 'live',
    timeComplexity: 'O((V + E) log V)',
    spaceComplexity: 'O(V)',
    summary: 'Weighted shortest paths with nonnegative guard, relaxation equations, and path highlight.',
  },
  {
    id: 'bellman-ford',
    title: 'Bellman-Ford & MST',
    family: 'Graphs',
    stage: 'P2',
    readiness: 'planned',
    timeComplexity: 'O(VE) / O(E log V)',
    spaceComplexity: 'O(V)',
    summary: 'Negative cycle detection, Prim/Kruskal MST, Kahn topological sort, and max flow.',
  },

  // Dynamic Programming & Complexity (P1 Live)
  {
    id: 'fibonacci-dp',
    title: 'Fibonacci DP',
    family: 'Dynamic Programming',
    stage: 'P1',
    readiness: 'live',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n) table',
    summary: 'Bottom-up tabulation highlighting dependencies vs exponential naive call count.',
  },
  {
    id: 'knapsack-01',
    title: '0/1 Knapsack',
    family: 'Dynamic Programming',
    stage: 'P2',
    readiness: 'live',
    timeComplexity: 'O(n · W)',
    spaceComplexity: 'O(n · W)',
    summary: '2D DP matrix comparing include vs exclude choices with optimal subset traceback.',
  },
  {
    id: 'complexity',
    title: 'Complexity Explorer',
    family: 'Analysis',
    stage: 'P1',
    readiness: 'live',
    timeComplexity: '1 .. 2^n',
    spaceComplexity: 'Interactive SVG',
    summary: 'Normalized theoretical growth curves with linear/log scale toggle and value table.',
  },
]

export const PLANNED_FAMILIES: ReadonlyArray<PlannedFamilySummary> = [
  { id: 'arrays', title: 'Arrays & Windows', plannedCount: 10, note: 'Prefix sums, difference array, two pointers, sliding window, Kadane.' },
  { id: 'linked-lists', title: 'Linked Lists', plannedCount: 7, note: 'Singly/doubly/circular lists, reversal, Floyd cycle detection.' },
  { id: 'hashing', title: 'Hashing', plannedCount: 4, note: 'Separate chaining, linear/quadratic probing, double hashing.' },
  { id: 'backtracking', title: 'Backtracking & Greedy', plannedCount: 13, note: 'N-Queens, Sudoku, permutations, activity selection, Huffman coding.' },
  { id: 'strings-math', title: 'Strings & Math', plannedCount: 14, note: 'KMP, Rabin-Karp, Z-algorithm, Euclidean GCD, Sieve of Eratosthenes.' },
]

export const LIVE_TOOL_COUNT = ALGORITHM_CATALOG.filter((e) => e.readiness === 'live').length
export const CATALOG_GROUPS = ['Sorting', 'Searching', 'Data Structures', 'Graphs', 'Dynamic Programming', 'Analysis'] as const

export function isLiveToolId(id: string): id is LiveToolId {
  return ALGORITHM_CATALOG.some((entry) => entry.id === id && entry.readiness === 'live')
}
