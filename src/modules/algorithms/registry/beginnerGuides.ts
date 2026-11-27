export type BeginnerLevel = 'Starter' | 'Core' | 'Intermediate'

export interface BeginnerGuide {
  readonly level: BeginnerLevel
  readonly plainSummary: string
  readonly watchFor: string
  readonly bigIdea: string
}

export const BEGINNER_GUIDES: Readonly<Record<string, BeginnerGuide>> = {
  'merge-sort': {
    level: 'Core',
    plainSummary: 'Splits the list in half over and over until each piece has 1 item, then zips sorted halves back together.',
    bigIdea: 'Divide in half -> sort tiny pieces -> zip together in order',
    watchFor: 'Yellow CMP tags compare the front of each half; pink WRT copies the smaller one into the aux tray.',
  },
  'bubble-sort': {
    level: 'Starter',
    plainSummary: 'Walks across the list comparing neighbors and swapping any pair that is out of order.',
    bigIdea: 'Largest unsorted value "bubbles" to the right end on each pass',
    watchFor: 'After each full pass, one more green DONE item locks into place on the right.',
  },
  'insertion-sort': {
    level: 'Starter',
    plainSummary: 'Picks up the next card, slides bigger cards one spot right, and drops it into the open gap.',
    bigIdea: 'Build a sorted left hand one item at a time, like sorting playing cards',
    watchFor: 'Look at the Held Key box and the dashed HOLE slot shifting left until the key fits.',
  },
  'selection-sort': {
    level: 'Starter',
    plainSummary: 'Scans the remaining unsorted items to find the smallest one, then swaps it into the next slot.',
    bigIdea: 'Find the smallest remaining value -> put it next -> repeat',
    watchFor: 'Notice how every pass scans the whole unsorted tail before making at most one swap.',
  },
  'quick-sort': {
    level: 'Core',
    plainSummary: 'Picks a pivot value, moves smaller items left of it and larger items right, then repeats on both sides.',
    bigIdea: 'Pick pivot -> partition smaller left & bigger right -> recurse',
    watchFor: 'After each partition, only the cyan PIV item locks into its final green DONE position.',
  },
  'compare-sort': {
    level: 'Starter',
    plainSummary: 'Runs 2 to 4 sorting algorithms side-by-side on the exact same numbers so you can see how they differ.',
    bigIdea: 'Same input, different strategies — compare steps, comparisons, and writes',
    watchFor: 'Watch how Merge and Quick Sort finish with far fewer comparisons as the list grows.',
  },
  'linear-search': {
    level: 'Starter',
    plainSummary: 'Checks each box from left to right until it finds your target number or reaches the end.',
    bigIdea: 'Check one item at a time — works on any order, even unsorted lists',
    watchFor: 'Every yellow CMP box is one check; the first green HIT stops the search.',
  },
  'binary-search': {
    level: 'Starter',
    plainSummary: 'Checks the middle of a sorted list and throws away the half where the target cannot be.',
    bigIdea: 'Cut the remaining search range in half on every single comparison',
    watchFor: 'Watch lo, mid, and hi squeeze inward while dashed dimmed boxes are eliminated.',
  },
  'lower-bound': {
    level: 'Core',
    plainSummary: 'Finds the exact slice where a value belongs: first index >= target and first index > target.',
    bigIdea: 'Pinpoint both ends of a duplicate run using half-open binary search',
    watchFor: 'Useful for counting how many times a number appears in a sorted array.',
  },
  stack: {
    level: 'Starter',
    plainSummary: 'A vertical pile where the last item you push onto the top is the first item you pop off (LIFO).',
    bigIdea: 'Last-In, First-Out — like a stack of cafeteria trays',
    watchFor: 'Try pushing past capacity or popping when empty to see safe overflow/underflow guards.',
  },
  'circular-queue': {
    level: 'Core',
    plainSummary: 'A waiting line stored in a fixed ring where HEAD leaves from the front and TAIL wraps around to slot 0.',
    bigIdea: 'First-In, First-Out without shifting elements, using modulo wrap-around',
    watchFor: 'Notice how TAIL jumps from the last slot back to ring[0] when front slots free up.',
  },
  'binary-search-tree': {
    level: 'Core',
    plainSummary: 'A branching tree where smaller keys always go left and larger keys always go right.',
    bigIdea: 'Every node splits values into smaller (left) and larger (right) subtrees',
    watchFor: 'Run Inorder traversal to confirm a valid BST always visits keys in sorted order.',
  },
  bfs: {
    level: 'Core',
    plainSummary: 'Explores a graph ripple by ripple using a queue, visiting all 1-hop neighbors before 2-hop ones.',
    bigIdea: 'Level-by-level ripples guarantee the fewest hops on unweighted graphs',
    watchFor: 'Watch the Queue Frontier strip grow and drain in strict first-in, first-out order.',
  },
  dfs: {
    level: 'Core',
    plainSummary: 'Follows one path as deep as it can using a stack, then backtracks when it hits a dead end.',
    bigIdea: 'Go deep first, backtrack when stuck',
    watchFor: 'Compare the Explicit Stack strip and visit order with BFS on the same graph.',
  },
  dijkstra: {
    level: 'Intermediate',
    plainSummary: 'Always settles the closest unvisited node next, updating neighbor distances whenever a cheaper route appears.',
    bigIdea: 'Greedy shortest paths for nonnegative edge weights',
    watchFor: 'Watch yellow active edges relax distances in the table and highlight the green shortest path.',
  },
  'fibonacci-dp': {
    level: 'Starter',
    plainSummary: 'Fills dp[0], dp[1], dp[2]... in order so each number reuses the two answers already saved.',
    bigIdea: 'Save each subproblem once instead of redoing work exponentially',
    watchFor: 'Yellow DEP cells are the two previous answers being added into the pink SET cell.',
  },
  'knapsack-01': {
    level: 'Intermediate',
    plainSummary: 'Builds a table of best values for every capacity, choosing to skip or take each item at most once.',
    bigIdea: 'Best value = max(skip item, take item + best value for leftover weight)',
    watchFor: 'At the end, green ✓ cells trace backward to show which items made the optimal bag.',
  },
  complexity: {
    level: 'Starter',
    plainSummary: 'Shows how fast operation counts grow as input size n gets larger — from flat O(1) to exploding O(2^n).',
    bigIdea: 'See why an O(n log n) algorithm scales far better than O(n^2) or O(2^n)',
    watchFor: 'Drag n up and toggle Log scale to see how quickly O(2^n) outruns every other curve.',
  },
}

export function getBeginnerGuide(id: string): BeginnerGuide | null {
  return BEGINNER_GUIDES[id] ?? null
}
