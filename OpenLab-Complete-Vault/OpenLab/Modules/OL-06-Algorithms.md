---
title: OL-06 — Algorithms & Data Structures Visualization Studio
module_id: OL-06
status: Detailed proposed implementation specification
updated: 2026-11-27
slug: algorithms
---

# OL-06 — Algorithms & Data Structures Visualization Studio

Related: [[../OpenLab]] · [[../Architecture/Platform-Architecture]] · [[../Architecture/Shared-UI-UX-Design-System]] · [[OL-07-Graph-Theory]] · [[OL-10-Number-Systems]]

## 1. Master implementation instruction

Act as a senior frontend engineer, algorithms educator, interaction designer and software tester. Implement an extensible, interactive, local-first algorithm laboratory within OpenLab, not a collection of static illustrations. This is an implementation contract; the features below are proposals, not claims of finished software.

- Read the existing platform architecture, module registry, design system and repository before editing. Preserve existing implementation conventions where they differ from proposals; report conflicts instead of silently overwriting shared code.
- Use React, TypeScript strict mode, Vite, existing React Router setup, CSS Modules and shared design tokens. No custom backend, user account, remote compiler, AI subscription or API key required.
- Build actual deterministic algorithms as pure computational logic or generator functions independent of React, timers, animation, and DOM.
- Derive every visualization, explanation, memory panel, counter and code highlight from execution events produced by the algorithm. Never fabricate a successful trace or hard-code a preset's expected output as the implementation.
- Make inputs editable; provide seeded random examples, worst/best case examples where justified, manual operations, and reset.
- Make visualizations educational first: animation must clarify the operation, not conceal it behind decorative movement.
- Use progressive delivery. Do not implement 127 tools at once or mark unfinished tools as functional. Expose planned tools as planned in the catalog.
- Keep existing shared platform architecture intact. Do not install every visualization library or introduce a global state store without justification.
- No untrusted arbitrary code execution; no eval, Function constructor, dynamic source import, or remote compilation from user text.
- At each stage return changed file list, tests executed, build results, missing features, known limitations, and next steps.

## 2. Product purpose and users

- Beginner: learn arrays, stack, queue, linked lists and sorting with plain-language explanations.
- University CSE student: study recursion, pointers, trees, graphs, dynamic programming and asymptotic analysis.
- Interview candidate: compare solution patterns, practice predicting next steps and inspect edge cases.
- Instructor: prepare reproducible examples, export diagrams and show controllable animations during lectures.
- Advanced learner: investigate invariants, stability, memory costs, algorithm variants and counterexamples.
- Developer: use data structure playgrounds, inspect intermediate outputs, and export reference pseudocode and examples.
- A learner should be able to change an input, predict a step, observe actual execution, explain it and reproduce it without memorizing animation colors.
- Treat algorithm definitions and variants as explicit. “Quick sort” must name pivot and partition strategy; “binary search” must state which duplicate result it promises.
- All common keyboard actions and readable text equivalents must remain available without the animation.

## 3. Scope and release stages

| Stage | Deliverable | Gate |
|---|---|---|
| P0 | Registry, input schemas, event engine, reducers, transport, core renderers | Deterministic replay and test fixtures pass |
| P1 | Core sorting, searching, arrays, linked lists, stack/queue, BST, heap, BFS/DFS/Dijkstra, elementary DP | Every published route accepts custom input and runs correctly |
| P2 | Additional sorting, trees, graph algorithms, greedy, string and DP tools | Domain invariants, oracle comparisons and mobile layouts pass |
| P3 | Advanced trees, SCCs, flow, recursion, hash variants and comparison studio | Stress bounds, trace memory and replay validated |
| P4 | Specialist algorithms, full TimSort, advanced matching, closest pair and optional instructor extensions | Individual algorithm review and verified complexity claims |

Priorities per catalog entry are proposed minimum stages; move individual entries later if verification is incomplete. The initial release is a coherent subset, not all 127 items. P0 is infrastructure, not a published visualizer. A family route can contain several related operations; no requirement to duplicate algorithms across categories. Never promise a completion date or unsupported algorithm coverage.

## 4. Information architecture

| Route under `/labs/algorithms` | Purpose |
|---|---|
| `/` | Overview and quick start, categories, real released tool counts |
| `/catalog` | Search, tags, difficulty, complexity, prerequisites, readiness |
| `/sorting` | Sorting family workspace, default Bubble or Merge based on release |
| `/searching` | Search family selector and sortedness requirements |
| `/arrays` | Array operations, prefix sums and window patterns |
| `/linked-lists` | Pointer and node operations |
| `/stack-queue` | LIFO/FIFO and expression tools |
| `/trees` | Tree editors, traversals and balancing |
| `/heaps` | Heap and priority queue operations |
| `/hashing` | Hash tables and collision strategies |
| `/graphs` | Graph traversal, shortest paths, MST, SCC, flow |
| `/dynamic-programming` | Recurrences, memoization, tables and traceback |
| `/backtracking` | Search tree, constraints, undo, solutions |
| `/greedy` | Selection, scheduling and counterexamples |
| `/divide-conquer` | Recursive range splitting and combination |
| `/strings` | Pattern matching and prefix tables |
| `/math` | Integer and number-theoretic algorithms |
| `/complexity` | Growth functions, measured operations and theoretical comparison |
| `/compare` | Lockstep or independent comparison |
| `/practice` | Prediction exercises and local progress |
| `/studio` | Saved presets, notebooks and prompt exports |
| `/methodology` | Algorithms, references, limits and counter semantics |

Use `/sorting?algorithm=merge-sort` or equivalent existing router query conventions to deep-link. Keep slugs stable; invalid selections show an accessible error and supported alternatives. No large serialized trace in the URL. A seed and small bounded input can be shareable with explicit copy. Full projects export as files.

## 5. Shared UI layout (desktop)

- Reuse 64 px global header, 224 px workspace sidebar and 320 px inspector from design system; do not add a competing global navigation.
- Primary workspace fills remaining width. At 1440 px, with 16 px gaps and padding, aim for ~820 px main canvas when both side panels are open; panels may collapse to improve space.
- Workspace header: algorithm title, family, difficulty, status, favorite, help and reset; clear primary Run action.
- Left panel: searchable grouped algorithm catalog; favorites/recent items from actual usage; collapsed group state local only.
- Main toolbar: algorithm variant, input editor, seed, sample presets, ascending/descending where supported, size control, clear errors.
- Main stage: visualization canvas, legend, view tabs (bars/array/tree/etc.), current step and status text.
- Inspector: Code, Variables, Call Stack, Memory and Explanation tabs; optional side-by-side code/variables on wide displays.
- Bottom transport: first, previous, play/pause, next, last if complete, speed, scrubber, event count, semantic-step mode.
- Bottom metrics drawer: reads, writes, comparisons, swaps, allocations, recursion depth or domain-specific counters; not all counters apply to every algorithm.
- Bottom lesson panel: concept, prerequisites, invariant, complexity, edge cases, challenges and related tools.
- Minimum control height 40 px desktop and 44 px touch; control radius 4–6 px; panel radius 8 px; 1 px boundaries.
- Use 16 px default body, 14 px labels, 13–14 px monospace code, tabular numerals for counters. No fake terminal texture or tiny decorative code.
- Avoid UI overlays covering active values. Pin scale/legend when chart scrolls. Separate data values from indices and operation statuses.

## 6. Mobile and responsive behavior

- At widths below 1200 px, allow one side panel to collapse or dock as a drawer.
- Below 900 px, inspector becomes a tab below visualization; collapse catalog into accessible drawer.
- Below 640 px, use 56 px header, stacked input/visualization/transport/inspector; primary action remains reachable.
- For large tables and graphs, provide a bounded internal scroll/zoom region with keyboard pan/zoom and explicit reset view; no whole-page horizontal overflow.
- Touch users must be able to create nodes/edges via forms and move values with controls; dragging is optional.
- Maintain playback controls during panel transitions. Resizing does not reset trace, lose cursor or change algorithm semantics.
- At 360 px, verify input editing, playback, trace inspection, code scrolling and results.
- Reduced-motion mode replaces movement with immediate state changes and preserves all trace events.
- Support zoom and reflow: don't use viewport-fixed font sizes that prevent scaling.

## 7. Visualization language

Use existing shared light/dark tokens. Introduce namespaced semantic aliases, not new global colors. Example proposed dark colors must be contrast-tested in implementation.

| Meaning | Suggested visual treatment |
|---|---|
| Neutral data | Blue-gray fill and normal outline |
| Selected / current | Blue outline + CURRENT label |
| Compared | Amber outline + compare marker |
| Swapped / written | Violet outline + operation glyph |
| Sorted / finalized | Green outline + check / sorted label |
| Discarded | Muted fill + hatch or dashed outline |
| Frontier | Cyan outline + queue/stack position |
| Visited | Muted blue fill + visited marker |
| Invalid / conflict | Red outline + explicit error icon/text |
| Path / chosen solution | Thicker line and numbered path marker |
| Auxiliary / temporary | Dashed boundary + buffer name |

- Never communicate semantic state by color alone. Labels, outlines, patterns and text must carry the meaning.
- Preserve stable item IDs through moves. Use position-based animation only for display, never as algorithm state.
- Array bars share a baseline; negative values extend below zero; zero has a visible minimum marker; labels show exact values.
- Use index boxes for duplicates, dense arrays and string symbols. Duplicate keys display original index when stability is being taught.
- SVG for small diagrams, graphs and trees; HTML for code, tables and controls; Canvas only if measured rendering needs justify it, with text equivalent.
- Tree rotations and pointer rewiring animate logical changes after commits. No intermediate misleading graph state without a clearly marked transition.
- Visual graph layout positions are independent of algorithm state. Dragging vertices never modifies edge weight or trace semantics.
- Tooltips explain labels and values but are never the only access to information.

## 8. Algorithm registry and contracts

Use a typed registry and lazy route mapping. Each entry must declare stable ID, family, variant, readiness, description, prerequisites, supported input schema, examples, complexity assumptions, renderer kind, operation counter definitions, code lines, generator factory, final validator, reference and test fixtures. Keep metadata free of eager engine imports. One canonical ID per variant; cross-list it in other families through tags.

```ts
interface AlgorithmMeta {
  id: string;
  family: string;
  title: string;
  stage: 'P1' | 'P2' | 'P3' | 'P4';
  readiness: 'planned' | 'experimental' | 'released';
  renderer: 'array' | 'list' | 'stack' | 'tree' | 'graph' | 'matrix' | 'string' | 'hybrid';
  inputSchemaVersion: number;
  description: string;
  prerequisites: string[];
  complexity: { time: string; auxiliarySpace: string; assumptions: string[] };
  counterIds: string[];
  code: readonly { id: string; text: string }[];
  referenceIds: string[];
}
interface AlgorithmDefinition<I, S, R> {
  meta: AlgorithmMeta;
  validateInput(raw: unknown): ValidationResult<I>;
  initialState(input: I): S;
  run(input: I, context: RunContext): Generator<TraceEvent, R, void>;
  applyEvent(state: S, event: TraceEvent): S;
  validateResult(input: I, output: R): ValidationResult<R>;
}
```

Types above are proposed; adapt to real shared types. `ValidationResult` must discriminate success/failure with field-specific errors. `RunContext` contains seeded PRNG, run ID, deterministic budget checks and cancellation; no DOM. Use exhaustive union handling; no `any` or unvalidated casts at input boundaries.

## 9. Execution-event engine

- Source of truth is initial state + ordered immutable semantic events. Rendering, playback speed and UI layout are downstream concerns.
- Events are serializable typed discriminated unions; use `runId`, zero-based monotonic `seq`, `kind`, stable `codeLineIds`, structured payload, optional named invariant and counter deltas.
- Examples: compare, read, write, swap, mark range, set pointer, allocate/free node, link/unlink, push/pop, enter/exit frame, enqueue/dequeue, discover/finish vertex, relax edge, set DP cell, choose/undo, emit result, complete, fail.
- State mutations must be explicit. Read-only compare/highlight events must not alter data. Operation counts come from emitted defined operations, not animation frames.
- For state-changing events record enough before/after information or use checkpoint replay; never implement reverse by guessing previous values.
- Code highlights use stable semantic IDs, not fragile editor line numbers. One event can highlight multiple lines; empty highlights are valid for setup/completion.
- Explanations are templates driven by payload, e.g. “Compare A[2]=7 and A[3]=4; 7 is greater, so swap.” Do not generate prose with a runtime LLM.
- Maintain code text and event mapping together in a definition, and test for orphaned IDs. Source language switching is allowed only with a reviewed mapping for that language.
- Event stream includes explicit completion status; incomplete traces must never claim final result or complexity measurements for a finished run.
- Run result verification compares actual output against invariant/reference checks outside rendering.
- Store lightweight events and periodic snapshots, not a full deep copy for every comparison. Immutable or structurally shared snapshots must never be mutated in place.
- Initial checkpoint at cursor 0; store after every 128 events by default, configurable by measured memory; nearest earlier checkpoint + replay for random seek.
- Cursor k means exactly k events applied (0 = initial state, N = final). Explanation at cursor 0 is initialization; at k>0 it describes event k-1.
- Replay and step backward must reproduce array identities, graph labels, memory, recursion frames, variables, counters and code highlights exactly.
- Retain only current run unless user exports or explicitly saves preset. Trace cache is ephemeral; persistence of traces is optional advanced feature.
- Deterministic tie-breaking and seeded inputs ensure same input + variant + seed + engine version yields equivalent semantic trace.
- Use stable IDs rather than random UUID per event; independent render keys must not affect reproducibility.

```ts
type TraceEvent =
  | { kind: 'compare'; runId: string; seq: number; codeLineIds: string[]; a: ItemRef; b: ItemRef; delta: CounterDelta }
  | { kind: 'swap'; runId: string; seq: number; codeLineIds: string[]; left: number; right: number; before: [Item, Item]; delta: CounterDelta }
  | { kind: 'write'; runId: string; seq: number; codeLineIds: string[]; target: ItemRef; before: unknown; after: unknown; delta: CounterDelta }
  | { kind: 'frame-enter'; runId: string; seq: number; codeLineIds: string[]; frame: CallFrame; delta: CounterDelta }
  | { kind: 'frame-exit'; runId: string; seq: number; codeLineIds: string[]; frameId: string; delta: CounterDelta }
  | { kind: 'complete'; runId: string; seq: number; codeLineIds: string[]; result: SerializableResult; delta: CounterDelta };
```

This union illustrates the shape; implement domain-specific typed payloads (including graph, tree and matrix events) rather than `unknown` for actual state-changing operations. Define item references with container ID, index and stable element ID. Use tagged serializations for BigInt and unreachable distance, not nonstandard JSON values.

## 10. Playback state machine and worker protocol

- States: idle, generating, ready, playing, paused, completed, cancelled, truncated, error.
- Input edit while playing: pause/cancel current run, show changes are pending, require Run to produce new trace. Never reuse incompatible trace.
- Step forward/back pauses first; clamps to available range. First jumps to initial checkpoint. Last is enabled only after complete trace, otherwise labelled latest available event.
- Speed options: 0.25×, 0.5×, 1×, 2×, 4×, 8×, and instant semantic step mode. Speed affects scheduling only; not event ordering or counters.
- One scheduler per workspace. Use animation frames for visual interpolation and an elapsed-time accumulator for playback; cap events per frame and yield.
- Pause on hidden tab by default; restore paused state rather than racing through missed steps. Cancel animation handles on unmount.
- Single-run worker messages: start {runId, input, algorithmId, variant, seed, budget}; batch {runId, events}; progress; complete {result}; fail; cancel.
- Stream ordered batches (e.g. 128–512 events); validate run ID and sequence; ignore stale messages after reset or route changes.
- Use credit/backpressure or bounded buffers to prevent producer outrunning consumer. Cancellation checks at batches and recursion/search loops.
- Dedicated worker for expensive runs; terminate on failed cancellation or timeout. Main-thread fallback only for small bounded input and cooperative yielding.
- Scrubbing while generation is active is limited to available event count; show “generating” rather than fake total. Never jump to ungenerated events.
- Stop at event/byte/time budget with explicit truncated state and last valid cursor. Users can reduce input or choose summary mode; never silently drop correctness-relevant events.
- Optional coarse trace mode groups operations into phases with clearly different granularity; measured counters remain correct.
- Export includes trace granularity and engine version. Do not claim browser execution is truly hardware-realistic timing.

## 11. Input editor and datasets

- Arrays: comma-separated signed integers/decimals where supported; no empty tokens, NaN, Infinity or implicit blank-to-zero conversion. Normalize -0 for display only.
- Integer algorithms: safe integer bounds or BigInt where specified, not accidental bitwise 32-bit coercion.
- Array presets: empty where supported, singleton, sorted, reverse, nearly sorted, equal values, duplicates, negatives, random uniform, adversarial documented for exact variant.
- Graph input: stable string node IDs, directed/undirected flag, unique edge IDs, explicit numeric weights/capacities, valid endpoints. Permit parallel edges only in algorithms that support them; reject unsupported self loops with explanation.
- Tree/list input: operation sequence editor with Add/Remove/Search/Peek etc.; preserve identity and distinguish keys from node IDs. Provide empty-state start and example sequence.
- Strings: define symbol semantics (Unicode code points for common matching; grapheme handling optional); UI must display index policy and not silently normalize strings.
- DP: bounded dimensions/capacity, recurrence-specific validation; ensure count of cells and integer arithmetic fit budget.
- Backtracking: validate givens/constraints before run; separate first solution from all solutions. Limit solutions and mark truncation.
- Seeded PRNG uses documented implementation; no Math.random in reproducible trace. Seed editor and regenerate button.
- Manual operations may be added to a data structure session after a completed operation; preserve history and provide explicit branch/clear if editing previous operations.
- Data structure operations produce transactional events; invalid operation returns typed error and leaves state unchanged.
- Imported JSON and CSV parsed as data, validated against size, schema and version; do not execute embedded text or links.
- Support input copy, download JSON and restore example. Never silently sort binary-search input; offer explicit “sort copy” with note that returned indices refer to sorted copy.

## 12. Complete proposed algorithm catalog

Each entry below is an implementation contract: visual events, complexity/prerequisites and a minimal expected-result fixture. Add edge cases and independent correctness oracles before release. The registry enumerates educational variants; many further algorithms can be added with the same contract.


### Sorting
- **Bubble sort** — `bubble-sort` · P1.
  - Animation: Adjacent comparison and swap; shrink unsorted suffix; early stop.
  - Contract: Stable with strict comparison; O(n) best, O(n²) worst; O(1) auxiliary.
  - Acceptance fixture: [3,1,2,1] → [1,1,2,3].
- **Selection sort** — `selection-sort` · P1.
  - Animation: Scan for minimum, mark candidate, swap into prefix.
  - Contract: Standard swap variant unstable; O(n²) comparisons, O(1) auxiliary.
  - Acceptance fixture: [4,2,3,1] → [1,2,3,4].
- **Insertion sort** — `insertion-sort` · P1.
  - Animation: Lift key, shift prefix, insert key; animate empty slot.
  - Contract: Stable with strict shift; O(n) best/O(n²) worst; O(1) auxiliary.
  - Acceptance fixture: [3,2,2,1] → [1,2,2,3].
- **Merge sort** — `merge-sort` · P1.
  - Animation: Split ranges, recurse, compare heads, write auxiliary buffer, copy back.
  - Contract: Stable on left-first ties; Θ(n log n), O(n) auxiliary plus recursion.
  - Acceptance fixture: [5,2,8,1,3] → [1,2,3,5,8].
- **Quick sort** — `quick-sort` · P1.
  - Animation: Lomuto partition, pivot selection, scan, swap, recurse on ranges.
  - Contract: Unstable; expected O(n log n) randomized pivot; worst O(n²); stack depends on partition balance.
  - Acceptance fixture: [4,1,3,2] → [1,2,3,4].
- **Heap sort** — `heap-sort` · P2.
  - Animation: Build max heap, exchange root/end, sift down remaining heap.
  - Contract: Unstable; O(n log n), O(1) auxiliary iterative sift.
  - Acceptance fixture: [4,1,7,2] → [1,2,4,7].
- **Shell sort** — `shell-sort` · P2.
  - Animation: Show gap groups and gapped insertion passes.
  - Contract: Unstable; complexity depends on gap sequence; specify halving gaps.
  - Acceptance fixture: [9,8,3,7,5] → [3,5,7,8,9].
- **Counting sort** — `counting-sort` · P2.
  - Animation: Frequency bins, cumulative counts, reverse stable placement.
  - Contract: O(n+k) time and space with output; integer range k capped.
  - Acceptance fixture: [-2,1,-2,0] → [-2,-2,0,1].
- **LSD radix sort** — `radix-sort` · P2.
  - Animation: Digit passes, stable buckets, concatenate; nonnegative integers only.
  - Contract: O(d(n+b)) time, O(n+b) auxiliary; fixed base b=10.
  - Acceptance fixture: [170,45,75,90,2] → [2,45,75,90,170].
- **Bucket sort** — `bucket-sort` · P2.
  - Animation: Distribute normalized values, insertion-sort buckets, concatenate.
  - Contract: Expected O(n+k) under stated distribution; O(n²) worst with insertion buckets.
  - Acceptance fixture: [0.8,0.1,0.4] → [0.1,0.4,0.8].
- **Cocktail shaker sort** — `cocktail-sort` · P2.
  - Animation: Forward and backward adjacent passes with boundary shrink.
  - Contract: Stable strict comparison; O(n²) worst.
  - Acceptance fixture: [5,1,4,2] → [1,2,4,5].
- **Comb sort** — `comb-sort` · P3.
  - Animation: Compare gap-separated entries, shrink gap, finish at gap 1.
  - Contract: Unstable; O(n²) worst; disclose shrink factor.
  - Acceptance fixture: [9,3,5,1] → [1,3,5,9].
- **TimSort** — `timsort` · P4.
  - Animation: Natural runs, reverse strictly descending runs, minrun extension, run stack and stable merges.
  - Contract: Full documented TimSort variant only; O(n log n) worst/O(n) best; do not label simplified merge-insertion hybrid TimSort.
  - Acceptance fixture: Equal keys retain original relative order.


### Searching
- **Linear search** — `linear-search` · P1.
  - Animation: Scan each cell, mark matched index or exhaustion.
  - Contract: O(n) worst; returns first match.
  - Acceptance fixture: [4,2,7,2], target 2 → 1.
- **Binary search** — `binary-search` · P1.
  - Animation: Highlight lo/hi/mid; discard half using sorted ascending input.
  - Contract: O(log n); find any or explicit first/last variant.
  - Acceptance fixture: [1,3,5,7], target 5 → 2.
- **Jump search** — `jump-search` · P2.
  - Animation: Jump blocks of floor(sqrt(n)), then scan selected block.
  - Contract: O(sqrt(n)) on sorted array.
  - Acceptance fixture: [1,3,5,7,9], target 7 → 3.
- **Interpolation search** — `interpolation-search` · P2.
  - Animation: Estimate position from endpoint values; guard equal endpoints and bounds.
  - Contract: Expected O(log log n) under uniform distribution; O(n) worst.
  - Acceptance fixture: [10,20,30,40], target 30 → 2.
- **Exponential search** — `exponential-search` · P2.
  - Animation: Double search bound then binary search within interval.
  - Contract: O(log i) for target position i with sorted data; handle i=0.
  - Acceptance fixture: [1,2,4,8,16], target 16 → 4.
- **Ternary search on sorted array** — `ternary-search` · P2.
  - Animation: Use two midpoints; select one of three intervals.
  - Contract: O(log n); distinguish unimodal optimization.
  - Acceptance fixture: [1,2,3,4,5], target 4 → 3.
- **Lower and upper bound** — `lower-bound` · P1.
  - Animation: Binary search half-open interval and show insertion position.
  - Contract: O(log n); lower ≥ x, upper > x.
  - Acceptance fixture: [1,2,2,4], x=2 → [1,3].


### Arrays
- **Array operations** — `array-operations` · P1.
  - Animation: Index access, traversal, insert with shifts, delete with shifts.
  - Contract: Fixed logical array model; access O(1), middle insert/delete O(n).
  - Acceptance fixture: Insert 9 at index 1 in [1,2] → [1,9,2].
- **Dynamic array** — `dynamic-array` · P2.
  - Animation: Length vs capacity, grow, allocate and copy, append.
  - Contract: Amortized O(1) append with geometric growth; O(n) resize.
  - Acceptance fixture: Capacity 2, append third → capacity 4.
- **Array rotation** — `array-rotation` · P2.
  - Animation: Normalize k, animate triple reversal for right rotation.
  - Contract: O(n) time, O(1) auxiliary.
  - Acceptance fixture: [1,2,3,4], k=1 → [4,1,2,3].
- **Prefix sums** — `prefix-sum` · P1.
  - Animation: Build prefix array with leading zero, highlight query endpoints.
  - Contract: O(n) build, O(1) range sum.
  - Acceptance fixture: [2,3,5], inclusive 1..2 → 8.
- **Difference array** — `difference-array` · P2.
  - Animation: Range increments at endpoints then prefix reconstruction.
  - Contract: O(1) update, O(n) materialize.
  - Acceptance fixture: [0,0,0], +2 on 0..1 → [2,2,0].
- **Two pointers** — `two-pointers` · P1.
  - Animation: Sorted two-sum move left/right based on sum.
  - Contract: O(n); sorted input required.
  - Acceptance fixture: [1,2,4,6], target 8 → indices 1,3.
- **Sliding window** — `sliding-window` · P1.
  - Animation: Fixed-size window remove/add, running sum and max.
  - Contract: O(n); window size 1..n.
  - Acceptance fixture: [1,4,2,5], k=2 → 7.
- **Variable sliding window** — `variable-window` · P2.
  - Animation: Expand and shrink nonnegative array for minimum sum threshold.
  - Contract: O(n); negative numbers rejected for this variant.
  - Acceptance fixture: [2,3,1,2,4,3], target 7 → length 2.
- **Kadane algorithm** — `kadane` · P2.
  - Animation: Track ending-here and best subarray, record indices.
  - Contract: O(n), O(1) auxiliary; nonempty input.
  - Acceptance fixture: [-5,-2,-7] → -2.
- **Inversion counting** — `inversion-count` · P3.
  - Animation: Merge recursion; add remaining left count on right-head win.
  - Contract: O(n log n) time, O(n) auxiliary.
  - Acceptance fixture: [3,1,2] → 2.


### Linked lists
- **Singly linked list** — `singly-list` · P1.
  - Animation: Allocate node, update next and head/tail; traverse pointers.
  - Contract: Access O(n); insertion after known node O(1).
  - Acceptance fixture: Insert after head in 1→2 yields 1→9→2.
- **Doubly linked list** — `doubly-list` · P1.
  - Animation: Animate both next/prev updates and endpoint repair.
  - Contract: Known-node deletion O(1); locating node O(n).
  - Acceptance fixture: Remove middle from 1↔2↔3.
- **Circular linked list** — `circular-list` · P2.
  - Animation: Show tail-to-head link and stop after one cycle.
  - Contract: Bound traversal by node count; empty/singleton handled.
  - Acceptance fixture: One node points to itself.
- **Reverse linked list** — `reverse-list` · P1.
  - Animation: Three pointers prev/current/next, preserve next before rewire.
  - Contract: O(n), O(1) auxiliary.
  - Acceptance fixture: 1→2→3 becomes 3→2→1.
- **Floyd cycle detection** — `cycle-detection` · P2.
  - Animation: Slow/fast pointers, meeting, reset one pointer, locate entry.
  - Contract: O(n), O(1) auxiliary.
  - Acceptance fixture: A→B→C→B identifies B.
- **Merge sorted lists** — `merge-lists` · P2.
  - Animation: Compare heads and advance, relink output tail.
  - Contract: O(n+m); stable left tie convention.
  - Acceptance fixture: 1→4 + 2→3 → 1→2→3→4.
- **Middle node** — `middle-node` · P2.
  - Animation: Slow/fast pointers with explicit even-length policy.
  - Contract: O(n), O(1) auxiliary.
  - Acceptance fixture: 1→2→3→4 returns 3.


### Stack/queue
- **Stack** — `stack` · P1.
  - Animation: Push/pop/peek, LIFO cells and top pointer.
  - Contract: O(1) abstract operations; underflow explicit.
  - Acceptance fixture: push 3, push 4, pop → 4.
- **Queue** — `queue` · P1.
  - Animation: Enqueue/dequeue, front/rear indices.
  - Contract: O(1) with linked or ring implementation; no hidden array shift.
  - Acceptance fixture: enqueue 3,4; dequeue → 3.
- **Circular queue** — `circular-queue` · P1.
  - Animation: Wrap head/tail modulo capacity and track size.
  - Contract: O(1), bounded capacity; full vs empty distinguish.
  - Acceptance fixture: Capacity 3, wrap after dequeue/enqueue.
- **Deque** — `deque` · P2.
  - Animation: Push/pop on both ends with ring positions.
  - Contract: O(1) fixed ring operations.
  - Acceptance fixture: push front 2, back 3, pop back → 3.
- **Balanced brackets** — `balanced-brackets` · P1.
  - Animation: Push open token, match close token, report error index.
  - Contract: O(n) time/space.
  - Acceptance fixture: ([{}]) valid; ([)] invalid.
- **Postfix evaluation** — `postfix-evaluation` · P2.
  - Animation: Token stack; pop rhs then lhs; apply safe arithmetic.
  - Contract: O(n) tokens; invalid arity and zero division rejected.
  - Acceptance fixture: 5 2 - → 3.
- **Shunting-yard** — `infix-postfix` · P2.
  - Animation: Operator stack, output queue, precedence/associativity.
  - Contract: O(n); explicitly supported grammar; no eval.
  - Acceptance fixture: 2+3*4 → 2 3 4 * +.
- **Next greater element** — `monotonic-stack` · P2.
  - Animation: Pop smaller entries, write answer indices.
  - Contract: O(n) amortized; strict greater convention.
  - Acceptance fixture: [2,1,3] → [3,3,null].
- **Sliding window maximum** — `monotonic-deque` · P3.
  - Animation: Expire indices, remove dominated entries, output front.
  - Contract: O(n), O(k) auxiliary.
  - Acceptance fixture: [1,3,2,5], k=2 → [3,3,5].


### Trees
- **Binary tree traversals** — `tree-traversals` · P1.
  - Animation: Preorder/inorder/postorder recursion, level-order queue.
  - Contract: O(n); stack O(h), BFS queue O(width).
  - Acceptance fixture: Root 2 with 1 and 3: inorder 1,2,3.
- **Binary search tree** — `binary-search-tree` · P1.
  - Animation: Compare descend, insert, delete leaf/one child/two children.
  - Contract: O(h), unbalanced worst O(n); duplicates use count.
  - Acceptance fixture: Delete root 5 with children 3,7.
- **AVL tree** — `avl-tree` · P2.
  - Animation: Update heights, balance factors, LL/RR/LR/RL rotations.
  - Contract: O(log n) search/update; balance invariant.
  - Acceptance fixture: Insert 30,20,10 → root 20.
- **Red-black tree** — `red-black-tree` · P3.
  - Animation: Color and rotate after insert/delete; sentinel leaves.
  - Contract: O(log n) search/update; verify black heights.
  - Acceptance fixture: Insert 10,20,30 then delete 20.
- **B-tree** — `b-tree` · P3.
  - Animation: Multi-key node search, split, borrow, merge by minimum degree.
  - Contract: O(log n) node visits; key comparisons depend on node degree.
  - Acceptance fixture: Degree 2 insert 1..8; delete 4.
- **Trie** — `trie` · P2.
  - Animation: Character path, terminal marker, prefix matches and prune.
  - Contract: O(L) for bounded alphabet lookup; prefix output extra.
  - Acceptance fixture: Insert cat, car; prefix ca → both.
- **Segment tree** — `segment-tree` · P2.
  - Animation: Build ranges, visit overlap classes, combine sums; point update.
  - Contract: O(n) build, O(log n) query/update.
  - Acceptance fixture: [1,3,5], query 0..1 → 4.
- **Lazy propagation** — `lazy-segment-tree` · P3.
  - Animation: Range add, pending tags, push/pull, range sum.
  - Contract: O(log n) range update/query.
  - Acceptance fixture: [1,2,3], add 2 to 0..1 → sum 10.
- **Fenwick tree** — `fenwick-tree` · P2.
  - Animation: Lowbit jumps in update and prefix; one-based internal indices.
  - Contract: O(log n) update/query.
  - Acceptance fixture: [2,4,6], prefix 2 items → 6.
- **Lowest common ancestor** — `lowest-common-ancestor` · P3.
  - Animation: Binary lifting ancestor table, depth equalization and jumps.
  - Contract: O(n log n) preprocessing, O(log n) query.
  - Acceptance fixture: Children of root have root as LCA.


### Heap
- **Binary heap / priority queue** — `binary-heap` · P1.
  - Animation: Array/tree linked view, sift up/down, min/max toggle.
  - Contract: O(log n) insert/extract; O(1) peek; O(n) heapify.
  - Acceptance fixture: Min heap insert 5,2,7; extract 2.
- **Bottom-up heapify** — `heapify` · P2.
  - Animation: Start at last parent and sift down each subtree.
  - Contract: O(n) build, not O(n log n).
  - Acceptance fixture: [5,3,1,4] → valid min heap.
- **Top-k streaming** — `top-k` · P2.
  - Animation: Bounded min heap for k largest, replace root when larger.
  - Contract: O(n log k) for k≥2; O(k) space.
  - Acceptance fixture: [3,1,8,5], k=2 → 8,5.


### Hashing
- **Separate chaining** — `hash-chaining` · P1.
  - Animation: Compute illustrative hash, bucket index, traverse collisions.
  - Contract: Expected O(1) under assumptions; O(n) worst.
  - Acceptance fixture: Keys 1 and 6 collide with capacity 5.
- **Linear probing** — `linear-probing` · P2.
  - Animation: Probe indices, tombstones, load factor, resize.
  - Contract: Expected O(1) at controlled load; O(n) worst.
  - Acceptance fixture: Insert 1,6,11 with cap 5; delete 6; find 11.
- **Quadratic probing** — `quadratic-probing` · P3.
  - Animation: Show probe sequence and cycle/failure detection.
  - Contract: Coverage depends on capacity and coefficients; bounded probes.
  - Acceptance fixture: Collision sequence never loops forever.
- **Double hashing** — `double-hashing` · P3.
  - Animation: Primary hash plus nonzero coprime stride, wrap and tombstones.
  - Contract: Expected O(1) at controlled load; worst O(n).
  - Acceptance fixture: Prime capacity, stride in 1..m-1.


### Graph
- **Breadth-first search** — `bfs` · P1.
  - Animation: Queue frontier, discovery edge, visit order and unweighted distance.
  - Contract: O(V+E) adjacency list.
  - Acceptance fixture: A-B-C from A → distances 0,1,2.
- **Depth-first search** — `dfs` · P1.
  - Animation: Explicit stack or recursion, discovery/finish times.
  - Contract: O(V+E); deterministic neighbor order.
  - Acceptance fixture: A-B-C visits A,B,C.
- **Dijkstra** — `dijkstra` · P1.
  - Animation: Priority queue, settle vertex, relax edges and predecessors.
  - Contract: O((V+E) log V) with indexed heap; nonnegative edges only.
  - Acceptance fixture: A-B 2, B-C 3, A-C 9 → 5.
- **Bellman-Ford** — `bellman-ford` · P2.
  - Animation: Relax all edges in passes; extra pass detects reachable negative cycle.
  - Contract: O(VE); finite distances not claimed for affected vertices.
  - Acceptance fixture: A→B 4, A→C 5, B→C -2 → 2.
- **Floyd-Warshall** — `floyd-warshall` · P3.
  - Animation: Animate k/i/j and matrix cell min(old, via k).
  - Contract: O(V³), O(V²); handle negative cycles explicitly.
  - Acceptance fixture: A→B 2, B→C 3 → A→C 5.
- **A*** — `a-star` · P2.
  - Animation: Grid frontier, g/h/f, predecessor path, obstacle editor.
  - Contract: Optimal with stated consistent heuristic and nonnegative costs; model-dependent complexity.
  - Acceptance fixture: 4-neighbor grid Manhattan vs Dijkstra agrees.
- **Prim minimum spanning tree** — `prim` · P2.
  - Animation: Grow cut frontier, choose minimum crossing edge.
  - Contract: O(E log V) with suitable heap; undirected graph.
  - Acceptance fixture: Triangle weights 1,2,5 → weight 3.
- **Kruskal MST** — `kruskal` · P2.
  - Animation: Sort edges, find roots, accept if components differ, union.
  - Contract: O(E log E) sorting dominates; undirected forest if disconnected.
  - Acceptance fixture: Triangle weights 1,2,5 → weight 3.
- **Kahn topological sort** — `topological-sort` · P2.
  - Animation: Indegree counts, ready queue, decrement on removal.
  - Contract: O(V+E); reject cycle if output incomplete.
  - Acceptance fixture: A→B→C produces A,B,C.
- **Graph cycle detection** — `graph-cycle` · P2.
  - Animation: Directed recursion color states; undirected parent edge IDs.
  - Contract: O(V+E); separate directed/undirected modes.
  - Acceptance fixture: A→B→A detects cycle.
- **Kosaraju SCC** — `scc` · P3.
  - Animation: DFS finish order, transpose, second pass components.
  - Contract: O(V+E).
  - Acceptance fixture: A↔B, B→C → {A,B},{C}.
- **Tarjan SCC** — `tarjan-scc` · P3.
  - Animation: Index, lowlink, active stack, extract component.
  - Contract: O(V+E).
  - Acceptance fixture: A↔B and isolated C → two SCCs.
- **Bridges and articulation points** — `bridges` · P3.
  - Animation: Discovery/low values, parent edge, root child count.
  - Contract: O(V+E); undirected graph; parallel edge handling.
  - Acceptance fixture: Path A-B-C: both edges bridges; B cut vertex.
- **Bipartite checking** — `bipartite` · P2.
  - Animation: BFS color components; conflict edge.
  - Contract: O(V+E); undirected graph.
  - Acceptance fixture: Triangle fails, square passes.
- **Disjoint-set union** — `union-find` · P2.
  - Animation: Parent tree, find, path compression, rank/size union.
  - Contract: Amortized inverse Ackermann with both optimizations.
  - Acceptance fixture: Union 0,1 then 1,2 → same root.
- **Edmonds-Karp maximum flow** — `max-flow` · P3.
  - Animation: Residual graph, BFS path, bottleneck, reverse capacities, cut.
  - Contract: O(VE²); nonnegative integral capacities.
  - Acceptance fixture: s→a 3, a→t 2, s→t 1 → 3.
- **Ford-Fulkerson DFS variant** — `ford-fulkerson` · P4.
  - Animation: Residual augmenting paths and cancellation.
  - Contract: O(EF) for integral capacities under stated implementation; bounded inputs.
  - Acceptance fixture: Same network as Edmonds-Karp agrees.
- **Hierholzer Euler trail** — `euler-path` · P3.
  - Animation: Consume edges, stack, append on dead end, reverse result.
  - Contract: O(V+E) with edge IDs; degree/connectivity prerequisites.
  - Acceptance fixture: Triangle returns circuit of 3 edges.
- **0-1 BFS** — `zero-one-bfs` · P3.
  - Animation: Deque push front for 0-weight, back for 1-weight.
  - Contract: O(V+E); only weights 0 or 1.
  - Acceptance fixture: Compare distance against Dijkstra.


### DP
- **Fibonacci DP** — `fibonacci` · P1.
  - Animation: Recursion tree, memo cache, tabulation and rolling variables.
  - Contract: Naive exponential vs O(n) DP; exact integer mode.
  - Acceptance fixture: F(10)=55.
- **0/1 knapsack** — `knapsack` · P2.
  - Animation: Rows items, columns integer capacity, include/exclude cells, traceback.
  - Contract: O(nW) pseudo-polynomial; O(nW) table.
  - Acceptance fixture: Weights 2,3 values 3,4 capacity 3 → 4.
- **Unbounded knapsack** — `unbounded-knapsack` · P3.
  - Animation: Allow repeat item through current row/ascending capacity.
  - Contract: O(nW); positive weights required.
  - Acceptance fixture: Weight 2 value 3 cap 6 → 9.
- **Longest common subsequence** — `lcs` · P2.
  - Animation: Match diagonal, max up/left, reconstruct one LCS.
  - Contract: O(nm) time/space.
  - Acceptance fixture: ABC, AC → AC length 2.
- **Longest increasing subsequence** — `lis` · P2.
  - Animation: Quadratic DP predecessors then patience tails variant.
  - Contract: O(n²) or O(n log n); tails not automatically actual subsequence.
  - Acceptance fixture: [3,1,2,5] → length 3.
- **Levenshtein edit distance** — `edit-distance` · P2.
  - Animation: Matrix insertion/deletion/substitution, traceback edit script.
  - Contract: O(nm) time/space.
  - Acceptance fixture: kitten → sitting = 3.
- **Minimum coin change** — `coin-change-min` · P2.
  - Animation: Amount cells, candidate coins, predecessor; impossible sentinel.
  - Contract: O(cA); positive integer denominations.
  - Acceptance fixture: Coins 1,3,4 amount 6 → 2.
- **Coin change combinations** — `coin-change-count` · P2.
  - Animation: Coin outer loop, amounts ascending, counts exact.
  - Contract: O(cA); deduplicate denominations.
  - Acceptance fixture: Coins 1,2 amount 4 → 3.
- **Matrix chain multiplication** — `matrix-chain` · P3.
  - Animation: Intervals by length, split candidates and cost, parentheses.
  - Contract: O(n³) time/O(n²) space.
  - Acceptance fixture: 10×30×5×60 dimensions → 4500.
- **Subset sum** — `subset-sum` · P2.
  - Animation: Boolean table, include/exclude, reconstruct subset.
  - Contract: O(nS) pseudo-polynomial; nonnegative integers.
  - Acceptance fixture: [3,5,9], sum 8 true.
- **Rod cutting** — `rod-cutting` · P3.
  - Animation: Try first cut and cached remainder.
  - Contract: O(n²) time/O(n) space.
  - Acceptance fixture: Prices 1,5,8,9 length 4 → 10.
- **Grid paths with obstacles** — `grid-paths` · P2.
  - Animation: DP grid left/up recurrence, obstacles zero.
  - Contract: O(rows×cols); exact count.
  - Acceptance fixture: 2×3 free grid → 3.
- **Longest palindromic substring** — `longest-palindrome` · P3.
  - Animation: Interval truth matrix or center expansion, best range.
  - Contract: O(n²); specify algorithm variant.
  - Acceptance fixture: babad → bab or aba.
- **Weighted interval scheduling** — `weighted-interval` · P3.
  - Animation: Sort by finish, binary-search compatible p(i), choose include/exclude.
  - Contract: O(n log n) total with binary search.
  - Acceptance fixture: Two nonoverlapping jobs 4+5 beat overlap 8.


### Backtracking
- **N-Queens** — `n-queens` · P2.
  - Animation: Place queen rowwise, highlight conflicts, undo and enumerate.
  - Contract: Exponential search; capped n and solutions.
  - Acceptance fixture: n=4 has 2 solutions.
- **Sudoku solver** — `sudoku` · P3.
  - Animation: Choose empty cell with MRV, candidates, propagate/check, undo.
  - Contract: Worst exponential; reject invalid givens.
  - Acceptance fixture: Bundled puzzle solution verifies rows/columns/boxes.
- **Maze backtracking** — `maze` · P2.
  - Animation: Mark path, explore neighbors, undo dead ends.
  - Contract: Exponential enumeration if all simple paths; DFS reachability O(V+E).
  - Acceptance fixture: Blocked target → no path.
- **Permutations** — `permutations` · P2.
  - Animation: Choose unused item, recurse, undo; duplicate-skip variant.
  - Contract: Output-sensitive Θ(n·n!) distinct inputs.
  - Acceptance fixture: [1,2,3] → 6 permutations.
- **Combinations** — `combinations` · P2.
  - Animation: Increasing chosen index, prune insufficient remaining items.
  - Contract: Output-sensitive O(k·C(n,k)) plus traversal.
  - Acceptance fixture: n=5,k=2 → 10.
- **Power set** — `subsets` · P2.
  - Animation: Include/exclude recursion tree.
  - Contract: Θ(n·2^n) materialized output.
  - Acceptance fixture: 3 distinct items → 8 subsets.
- **Word search grid** — `word-search` · P3.
  - Animation: DFS letters, mark visited, restore.
  - Contract: Worst exponential in word length; no cell reuse.
  - Acceptance fixture: AB/CD, word ABD exists.
- **Graph k-coloring** — `graph-coloring` · P3.
  - Animation: Assign color, check adjacent conflicts, undo.
  - Contract: Exponential in V; fixed k.
  - Acceptance fixture: Triangle 2-color impossible, 3 possible.


### Greedy
- **Activity selection** — `activity-selection` · P2.
  - Animation: Sort by finish, accept compatible interval.
  - Contract: O(n log n); unweighted maximum count.
  - Acceptance fixture: [1,3],[2,5],[3,4] → 2.
- **Fractional knapsack** — `fractional-knapsack` · P2.
  - Animation: Sort by value/weight, take full/fractional.
  - Contract: O(n log n); positive weights; divisible items.
  - Acceptance fixture: 60/10,100/20,120/30 cap 50 → 240.
- **Huffman coding** — `huffman` · P3.
  - Animation: Merge two least-frequent nodes, derive prefix codes.
  - Contract: O(k log k) heap operations; deterministic ties.
  - Acceptance fixture: a:5,b:2,c:1 yields weighted length 11.
- **Interval partitioning** — `interval-partition` · P3.
  - Animation: Sort starts, reuse earliest-free resource in heap.
  - Contract: O(n log n); define half-open intervals.
  - Acceptance fixture: [1,4],[2,3],[3,5] → 2 rooms.
- **Greedy coin change counterexample** — `greedy-coin` · P2.
  - Animation: Pick largest fitting coin, compare with DP.
  - Contract: Not optimal for arbitrary denominations.
  - Acceptance fixture: 1,3,4 amount 6 → greedy 3 coins vs DP 2.


### Divide/conquer
- **Maximum subarray divide/conquer** — `maximum-subarray-dc` · P3.
  - Animation: Left/right/crossing candidate, merge choice.
  - Contract: O(n log n) for crossing scan.
  - Acceptance fixture: [-2,3,4,-1] → 7.
- **Closest pair of 2D points** — `closest-pair` · P4.
  - Animation: Sort, split, recursive minima, strip compare.
  - Contract: O(n log n) with maintained y-order; brute comparison oracle.
  - Acceptance fixture: [(0,0),(3,4),(1,0)] → distance 1.
- **Quickselect** — `quickselect` · P3.
  - Animation: Partition, recurse only side containing kth index.
  - Contract: Expected O(n), worst O(n²); seeded pivot.
  - Acceptance fixture: [7,1,4,2], k=2 (1-based) → 2.
- **Karatsuba multiplication** — `karatsuba` · P4.
  - Animation: Split exact integers, 3 products, combine shifts.
  - Contract: O(n^log2(3)) digit operations under model.
  - Acceptance fixture: 1234×5678 = 7006652.


### Strings
- **Naive string matching** — `naive-match` · P1.
  - Animation: Align pattern, compare chars, shift one position.
  - Contract: O(nm) worst.
  - Acceptance fixture: ABABA / ABA → 0,2.
- **Knuth-Morris-Pratt** — `kmp` · P2.
  - Animation: Build LPS table then mismatch fallback without rewinding text.
  - Contract: O(n+m) time, O(m) auxiliary.
  - Acceptance fixture: ABABA / ABA → 0,2.
- **Rabin-Karp** — `rabin-karp` · P2.
  - Animation: Rolling hash, candidate match verification, collision label.
  - Contract: Expected O(n+m) under assumptions; O(nm) worst.
  - Acceptance fixture: ABABA / ABA → 0,2 even with hash collisions.
- **Z algorithm** — `z-algorithm` · P3.
  - Animation: Maintain Z-box, reuse values, extend matches.
  - Contract: O(n+m) for pattern+unique sentinel+text.
  - Acceptance fixture: AAAA / AA → 0,1,2.
- **Boyer-Moore** — `boyer-moore` · P4.
  - Animation: Right-to-left matching, bad-character and good-suffix shifts.
  - Contract: Complexity depends on full variant; document exact bounds.
  - Acceptance fixture: Search ANPANMAN / PAN → 2.
- **Aho-Corasick** — `aho-corasick` · P4.
  - Animation: Build trie, BFS failure links, output matched patterns.
  - Contract: Linear text traversal plus matches with suitable transition representation.
  - Acceptance fixture: ushers with he,she,hers → three matches.
- **Manacher algorithm** — `manacher` · P4.
  - Animation: Transformed symbols, mirror radius, expand and update right boundary.
  - Contract: O(n) time/space.
  - Acceptance fixture: abba → palindrome length 4.


### Math
- **Euclidean GCD** — `euclid` · P1.
  - Animation: Remainder steps and optional rectangle tiling.
  - Contract: O(log min(a,b)) arithmetic steps.
  - Acceptance fixture: gcd(48,18)=6.
- **Extended Euclidean algorithm** — `extended-euclid` · P3.
  - Animation: Quotients and coefficient updates; verify Bézout identity.
  - Contract: Logarithmic arithmetic steps.
  - Acceptance fixture: a=30,b=18 → gcd 6 and 30x+18y=6.
- **Sieve of Eratosthenes** — `prime-sieve` · P2.
  - Animation: Mark multiples starting p², next unmarked prime.
  - Contract: O(n log log n) time, O(n) space.
  - Acceptance fixture: Primes ≤10: 2,3,5,7.
- **Binary modular exponentiation** — `modular-exponent` · P2.
  - Animation: Exponent bits, square base, multiply accumulator modulo m.
  - Contract: O(log exponent) modular multiplications; exact integer arithmetic.
  - Acceptance fixture: 2^10 mod 1000 = 24.
- **Pascal triangle** — `pascal-triangle` · P2.
  - Animation: Build coefficient rows from adjacent parents.
  - Contract: O(n²) for all rows, exact integer values.
  - Acceptance fixture: Row 4: 1,4,6,4,1.
- **Trial division factorization** — `factorization` · P2.
  - Animation: Test divisor, divide repeatedly, remaining prime.
  - Contract: O(sqrt(n)) trial divisions worst.
  - Acceptance fixture: 84 → 2²×3×7.
- **Exponentiation by squaring** — `binary-exponent` · P2.
  - Animation: Bit scan, square/multiply, exact integer or bounded float mode.
  - Contract: O(log exponent) multiplication count, not bit complexity.
  - Acceptance fixture: 3^5=243.

## 13. Sorting workspace — exact interaction and merge-sort story

- Default sample `[38,27,43,3,9,82,10]`; optional display of original index as stable identity. Input length 0..128 subject to selected variant and runtime budget.
- Toolbar contains preset, seed, input, order, algorithm variant, Run, compare selection and clear. Unsupported order or negative values are rejected explicitly for variant-specific domains.
- Bars, array cells and optional table views are synchronized; use bars with shared zero baseline rather than heights based on rank alone. Keep comparison and write operations legible at any speed.
- Merge sort: use half-open ranges [lo, hi), midpoint floor((lo+hi)/2), base when hi-lo≤1, stable left-first tie policy, one auxiliary buffer, and explicit copy-back steps.
- Initial view shows original indexed array and a recursion tree whose nodes name ranges rather than duplicate entire arrays in memory.
- On `frame-enter`, add a call-stack row and highlight current range; on split show left/right child ranges and dim unrelated cells.
- On base case, mark range ready (not globally sorted); return and retain the result for its parent.
- On merge start, show two sorted input runs and a separate auxiliary output row. Display i, j and k pointer positions, index and current item values.
- On compare, highlight exactly the two heads and emit one comparison; show tie explanation when values equal.
- On buffer write, mark the chosen item, move its identity into the buffer, advance only its source pointer and output pointer. Do not imply source removal when it is merely copied.
- On exhausted run, copy remaining elements without adding fictitious comparisons; copy back and mark merged range complete.
- On final return, mark all elements sorted; verify monotonic keys, permutation of IDs, and equal-key stability. Source and buffer may temporarily contain duplicate identities by design.
- Step backward over a merge must restore both ranges, auxiliary cells, pointers, counters and active frame. Scrub to start and end to prove state consistency.
- Quicksort: expose pivot policy and partition invariant; show pivot, store pointer and scan pointer; after partition highlight only the pivot as final, not the entire partition.
- Insertion sort: preserve held key while shifting; separate temporary hole from an actual missing value. Bubble sort: identify pass-end sorted suffix. Heap sort: show array/tree views and shrinking heap boundary.
- Counting/radix/bucket: display extra storage explicitly; set range/digit limits; teach why non-comparison algorithms have different complexity assumptions.
- Sorting benchmark table: best/average/worst, stable, in-place under stated definition, comparisons, swaps, writes, and logical extra storage. No unqualified claims about all implementations.

## 14. Data structure playgrounds

- Separate operation editor from trace player; one operation sequence defines a session. Start empty or load a validated preset; support undo by replaying prior operations, not mutating unrelated traces.
- Arrays show index/address-like logical labels, occupied slots, capacity and resize events. Clearly distinguish actual JS representation from theoretical arrays.
- Linked list layout: head/tail labels, null terminals, stable node IDs, arrows; detached allocated nodes remain visible until linked/freed. Cycle rendering must be bounded and must not recursively traverse forever.
- Stack: vertical or horizontal cells with top pointer; user selects capacity for bounded model; overflow/underflow leave state unchanged, highlight reason and do not fake a return value.
- Queue: ring or linked implementation; animate head/tail movement, modulo arithmetic and occupancy. Capacity 1, empty/full, wraparound and alternating operations are fixtures.
- Trees: automatically lay out nodes deterministically; provide array view for complete binary tree/heap; parent links and balance values reflect actual tree, not screen positions.
- Rotations: identify unbalanced node, pivot and moved subtree; display pre/post snapshots with same IDs; verify inorder keys remain unchanged. Tree deletion records successor/predecessor replacement policy.
- AVL invariants: correct stored heights and |balance|≤1 after operation. Red-black invariants: root black, no red-red edges, consistent black height, black null leaves. B-tree invariants: sorted node keys, allowed occupancy, uniform leaf depth.
- Hashing: table buckets, load factor, hash/probe trace and tombstones; separate occupied/deleted/empty; resize must rehash actual entries. Probe exhaustion is handled explicitly.
- Fenwick/segment tree: show original array, index conversions, covered ranges, updates and aggregate calculations; never display one-based internal index as zero-based user index without label.

## 15. Graph, matrix and recursive visualization

- Graph editor: click Add vertex, connect by selecting source/target and entering weight, remove vertex/edge, drag position, toggle labels, pan/zoom, reset layout; equivalent list/form editor accessible by keyboard.
- Preserve node order and tie-breaking by stable IDs. Display adjacency list and optional matrix. For parallel edges use edge IDs; zero-weight edges must not be mistaken for missing edges.
- BFS and DFS show frontier, visited states, discovery/finish edges and disconnected components only if requested. Dijkstra/Bellman-Ford show distance/predecessor tables, unreachable state, relaxation equation and failure cases.
- Dijkstra uses indexed binary heap if claiming indexed-heap complexity; if lazy duplicate heap is chosen, adjust bounds/counters and visibly distinguish stale entries.
- A* initial model: four-neighbor grid, unit movement cost, Manhattan heuristic, no diagonal movement; compare with BFS/Dijkstra optimal cost. Advanced weighted/diagonal modes need matching heuristic and proofs.
- MST shows accepted/rejected edges, total cost, component roots and disconnected forest. Topological sorting shows indegrees and remaining cycle warning. Max flow shows directed residual edge identities, augmentation and conservation.
- Coordinate with OL-07: share graph primitives only if both modules need them; OL-06 is algorithm execution, OL-07 is graph construction/properties. No dependency cycle or duplicate canonical engine.
- DP matrix: label row and column meanings and index origin, display base cases, predecessor arrows, current recurrence expression, candidate values and chosen tie; allow table scroll and cell inspector.
- Fibonacci shows recursion, memoization, tabulation, rolling state in separate runs; table and tree reflect same chosen method, never show phantom memo hits.
- Backtracking: tree branches, constraint conflict text, partial solution, undo step and solution counter; bounded visible tree with expandable nodes. For huge searches show explored/pruned counts and explicit incomplete state.
- String matching: align pattern under text, label symbols and code-point indices, show mismatch/fallback shifts and preprocessing tables. Highlight overlapping matches independently.
- Integer math: equation strip, remainder/carry/bit rows and exact integer formatting. Export exact BigInt as tagged decimal strings; no silent loss of precision.

## 16. Code, explanation, teaching and challenges

- Every released algorithm requires concise pseudocode and line mapping, variable table, invariants, prerequisites, use cases, counterexample and complexity explanation.
- Optional read-only TypeScript, Python, C++ and Java reference snippets only after independent semantic review and language-specific line mappings; no claim they execute in browser. Copy source and export plain text.
- Show stack frame arguments, return values, local variables and active frame; separate logical memory from JS heap usage. Teach recursion base cases and stack overflow risk.
- “Explain next step” reveals actual current event, why it occurs, what changed and invariant; beginner/advanced language modes can change wording only.
- Practice: predict next comparison, stack result, BFS frontier, pivot placement, DP cell or asymptotic complexity; evaluate against engine state, allow retry and explanation, never require account.
- Challenges use deterministic seeded datasets, locally stored progress, and explicit solution reveal; no fake score, leaderboard or AI grading.
- Export algorithm lesson Markdown with input, variant, code, steps, metrics, invariants, output, known assumptions and reproducible fixture.
- Optional prompt builder: user selects language, explanation depth, algorithm, custom test case and deliverable (learning, implementation, optimization, comparison). Assemble structured Markdown locally; no runtime AI needed. Include current variant and verified input only; never claim generated code is validated.

## 17. Complexity and comparison studio

- Separate theoretical growth graphs, semantic operation counts and actual elapsed benchmark measurements. Never infer asymptotic complexity from one timed run or report animation duration as execution cost.
- Plot 1, log n, n, n log n, n², n³, 2^n and n! on bounded x; use log scale option, handle overflow via logarithmic formulation, label curves as normalized examples not measured runtimes.
- Compare up to four compatible algorithms on identical immutable copies of input and same seed; stable tie policies documented; allow independent run or lockstep by event index (not equivalent work).
- Count comparisons as key comparator calls, writes as writes to explicitly named containers, swaps as swap events, reads as instrumented logical reads. A swap may count two writes according to stated policy; avoid double-counting in total.
- Display auxiliary peak cells, logical node count and max call depth; no conversion to bytes unless defined by model. Do not compare different unit counters as a single universal speed score.
- Optional benchmark worker executes separate non-animated core using same algorithm variant, verifies output, warms up, repeats, reports median and spread, input sizes, environment and limitations. Never promise deterministic wall-clock timing.
- Provide table of best/average/worst under explicit assumptions, e.g. uniform distribution, random pivot, nonnegative edges, pseudo-polynomial capacity. Where no simple bound applies, explain rather than invent a formula.

## 18. Persistence, export and security

- Use namespaced localStorage for preferences/recent/favorites; IndexedDB for saved projects and exercise progress when necessary. No background network requests to execute algorithms.
- Saved preset schema includes module ID, algorithm ID, variant, input version, input, seed, name, timestamps and engine version. Migrate or reject incompatible versions without destroying original data.
- JSON import/export with schema validation, bounded byte length, key allowlist, plain-text rendering and safe filenames. CSV export formula-injection mitigation for spreadsheet text cells. SVG exports only generated trusted primitives; no arbitrary imported SVG markup.
- Optional PNG screenshot via owned visualization canvas, with exact current step and legend; do not export fabricated metric values. Markdown lessons and CSV operation summary are default exports.
- Never store personal or confidential user input remotely; local projects can be deleted/exported. On quota/permission failure show actionable message and keep working in memory.
- No dynamic eval of pseudocode or pasted code. Expression lessons use bounded tokenizer/parser and allowed operators. Untrusted imports cannot create network URLs, HTML or executable handlers.

## 19. Performance budgets and graceful degradation

- Initial suggested caps: animated arrays 128 items (default 12), linked structures 64 nodes, graph 60 vertices/240 edges, DP 10,000 cells, backtracking 10,000 visible search nodes or lower per algorithm. Set family-specific input validation and explain caps.
- Proposed trace cap 100,000 events or 24 MiB estimated serialized trace, whichever first; additionally cap compute time with explicit truncation, cancellation and UI responsiveness. These budgets require profiling and are not guarantees.
- Avoid rendering every possible DP cell or recursion node at once: virtualize/window dense tables, collapse inactive branches and use semantic grouping while preserving exact values.
- Lazy-load per family and heavy editor dependencies; no WebGL required for the initial release. Prefer SVG/HTML for modest datasets; optional Canvas fallback after profiling.
- Test on modest laptop and mobile; record actual measurements, browser and input sizes. Target responsive controls during generation, not a fabricated frame-rate score.
- Disable animation interpolation at reduced-motion or instant mode. Pause hidden tab work when appropriate; release workers, object URLs and timers on navigation.

## 20. File architecture

Place feature within `apps/web/src/features/algorithms/` or existing module convention. Adapt actual repo, not blindly create duplicate structure.

```text
algorithms/
  index.ts                         # public module registration contract
  routes.tsx                       # lazy family route bindings
  registry/                        # metadata, typed registration, route map
  engine/                          # types, event reducer, checkpoints, PRNG, budgets
  workers/                         # worker entry and typed protocol
  families/
    sorting/                       # individual pure algorithms, models, fixtures, views
    searching/
    arrays/
    linked-lists/
    stack-queue/
    trees/
    heaps/
    hashing/
    graphs/
    dynamic-programming/
    backtracking/
    greedy/
    divide-conquer/
    strings/
    math/
  components/                      # module-only toolbar, inspector, transport
  renderers/                       # array, pointer, tree, graph, grid, string views
  hooks/                           # player, worker lifecycle, keyboard shortcuts
  lessons/                         # authored explanations and code metadata
  practice/                        # challenges and validators
  compare/                         # comparison and benchmark logic
  storage/                         # local schemas, migration and adapters
  exports/                         # JSON, CSV, Markdown, visual snapshot
  pages/                           # thin overview/catalog/workspace coordinators
  styles/                          # module semantic tokens and CSS Modules
  tests/                           # integration and cross-family invariant suites
```

Each family owns `engine/`, `model/`, `components/`, `fixtures/` and tests only when needed; avoid empty scaffolding. Each algorithm has one canonical engine implementation, not separate copies for comparison, visualization and lesson. Prefer colocation and explicit exports; no cross-family internal imports except documented shared primitives.

## 21. Accessibility and quality gates

- All controls labelled; keyboard transport shortcuts scoped to focused workspace, documented and disableable; never capture Space/arrow keys while typing. Provide actual buttons for every shortcut.
- Keyboard-only edit graph/list/tree through forms; zoom reset; visible focus, logical tab order, dialogs restore focus; no hover-only explanations.
- Provide accessible text current-state summary and downloadable/table view; polite live region announces manual steps and completion, not every event during autoplay. User may pause and inspect any state.
- Verify WCAG AA contrast for actual tokens in both themes, focus and non-color encoding. Test reduced motion, 200% text zoom, touch, 360/768/1440 widths and screen-reader reading order.
- Release test categories: pure engine correctness, input rejection, event determinism, replay equivalence, counter invariants, worker cancellation/staleness, integration, keyboard and mobile, import/export, static-host deep-link and offline behavior after cache.
- Do not ship interactive control with no handler, canned visualization, nonfunctional tabs, fabricated benchmark or broken deep link. Hide unfinished features or label planned and do not expose a Run button.

## 22. Required validation matrix

In addition to every catalog fixture, create independent reference implementations/oracles (small brute force where feasible). Compare results, not just screenshot geometry.

| Suite | Cases and expected invariant |
|---|---|
| Sort | Empty, singleton, negatives, duplicates, sorted, reverse, random seeds; compare numerical sort, permutation of stable IDs and stability only for declared stable variants |
| Merge sort | `[3,1,3,2]`: stable ordering of original equal keys, auxiliary and recursion exact at each cursor; merge exhaustion adds no extra comparisons |
| Search | Empty, missing target, first/last index, equal endpoints, sorted validation; returned index valid; lower/upper insertion point checked |
| Arrays | Boundary insertion/deletion, invalid window, rotation k=0/n/negative, prefix off-by-one, all-negative Kadane |
| Linked list | Empty, singleton, reverse twice, delete head/tail, detached/cyclic node traversal, fast/slow entry and no-cycle |
| Stack | Overflow/underflow; push/pop sequence equals reference stack; postfix subtraction operand order, divide by zero, invalid tokens |
| Queue | Capacity 1, full/empty, wraparound, alternating operations; compare FIFO reference, no hidden shifts |
| Tree | BST duplicate policy; all AVL rotations, root deletion, red-black and B-tree structural invariants after each seeded operation |
| Heap | Parent ordering, size, extract sequence vs sorted multiset, empty peek and rebuild |
| Hash | Collisions, tombstone search, resize and rehash, probe-cycle termination, duplicate update semantics |
| Graph traversal | Directed/undirected, disconnected, zero-weight edge, duplicate labels, deterministic neighbor order; distances/order validated independently |
| Shortest paths | Dijkstra rejects negative weights, Bellman-Ford detects reachable negative cycles, A* vs reference shortest cost, disconnected unreachable sentinel |
| MST and DSU | Prim/Kruskal agree on weight for connected graph; verify acyclicity and components; disconnected forest explicit |
| SCC/flow | Partition SCC using reachability oracle on small graphs; flow nonnegative, capacity bounds, conservation, max-flow/min-cut equality |
| DP | Zero capacity, impossible coin target, empty strings, equal ties, reconstructed solution satisfies recurrence and objective; brute force tiny instances |
| Backtracking | N-Queens 4=2; validate each solution, invalid givens, no solution, duplicate pruning, capped run reports incomplete |
| Strings | Empty-pattern policy documented, overlaps, Unicode code points, forced hash collision verification, sentinel uniqueness, prefix table oracle |
| Math | gcd(0,0) convention, negatives, invalid modulus, large exact results, prime sieve below 2; compare exact arithmetic |
| Playback | Same seed/input yields equivalent semantic events; step back/forward equals direct replay; random seek; reset midrun; stale messages ignored |
| Persistence | Export/import roundtrip, malformed schema, oversized import, quota denial, migration, no execution of malicious text |
| UI | Touch and keyboard paths, reduced motion, 360px mobile, both themes, cancellation, unavailable variants and static-host refresh |

## 23. Image-generation prompt — regenerate visual reference

Create a realistic 16:9 desktop UI design concept for OpenLab OL-06 Algorithms & Data Structures Visualization Studio. Dark scientific-instrument aesthetic: charcoal navy surfaces, crisp blue accents, subtle 1px borders, 4–8px radii, compact legible typography, no decorative gradients or marketing hero. Top global header OpenLab, Algorithms, search and theme; left 224px algorithm catalog with Sorting expanded and Merge Sort selected. Main canvas shows genuine merge-sort demonstration with two sorted runs [27,38,43] and [3,9,10,82], a separate partial auxiliary buffer [3,9], source pointer labels, array index labels, recursion tree and exact step caption. Right 320px inspector has pseudocode with active merge comparison, i/j/k variables and stack frames; bottom transport play/pause, previous/next, speed and scrubber, metrics and legend. All labels readable; no fake code or unnecessary cards. Include small array/bar view toggle and discrete keyboard help. No people, no device frame, no watermark. Treat all numeric metrics and diagrams in image as illustrative, not validated evidence. Generate separate variants if needed: light theme; stack/queue with ring wrap; AVL rotation; DP matrix; mobile stacked 390px view. Keep consistent token system and do not alter existing OpenLab brand. Save chosen reference as `OL-06-Algorithms-Reference.png`; reproduce layout from written spec, not image pixels alone.

## 24. AI implementation workflow and release handoff

1. Inspect repo and summarize existing shared interfaces, token names, scripts and compatible dependencies. Identify any mismatch with this prompt; no unnecessary dependency changes.
2. Implement P0 engine, reducer, trace player, worker protocol, registry and fixture harness; test deterministic replay and cancellation before building complex screens.
3. Build sorting family vertical slice: merge, bubble, insertion, selection, quicksort, custom arrays, code/variables/metrics, transport, keyboard and responsive. Verify each with oracle and real UI.
4. Add search, arrays, stack, queue and linked list using same infrastructure; build operation-session state and pointer diagrams. Verify invariants and edge cases.
5. Add BST, heap and core graph/DP as independent family tasks. Shared file edits owned by one integration agent; parallel agents edit isolated families with documented interfaces.
6. Integrate advanced catalog progressively. No phase is “complete” if registry shows planned features as working or tests were skipped.
7. Review reference sources for exact variants and complexity (e.g., CLRS, Sedgewick/Wayne, CP-Algorithms, NIST DADS); verify rights before copying text/code; write original explanations and record specific references per algorithm. Current catalog is authored specification, not a verified literature audit.
8. Run actual project lint, typecheck, tests and production build; test deep links and representative mobile/desktop views. Record command output and status PASS / FAIL / NOT TESTED. Do not fabricate test results.
9. Document final module registry status, supported inputs, limits, counter semantics, engine version, persistence schema and known bugs. Update master index only when a real change warrants it.
10. Deliver source changes, file map, screenshots of actual working UI, tests and reproducible sample project. Design image is a reference only; actual implementation must satisfy the written contract.

## 25. Definition of done and unresolved decisions

- [ ] P0 deterministic engine and state-machine tests pass.
- [ ] Every released algorithm accepts custom input and produces actual, validated results and replayable events.
- [ ] Every released visualization maps to event state, pseudocode and metrics with no fake intermediate states.
- [ ] Manual operations, error/empty/cancelled/truncated states and exports tested.
- [ ] Shared shell, light/dark, responsive layout, accessibility and static deployment verified.
- [ ] Registry differentiates all planned vs released features, with variant-specific complexity and source review.
- [ ] Numerical precision, event/memory limits, dependency versions, device performance and source licences verified at implementation.

Open decisions: first release ordering within P1, exact chart/editor libraries, reference language priority, trace persistence beyond presets, maximum input caps after profiling, and whether to support user-authored algorithms via a safe constrained DSL in a later module. No actual app, dataset or code was implemented or executed when authoring this note. The 127 entries are proposed visualizer variants and operation families, not 127 finished standalone applications. OL-05 remains a draft; module IDs stay unchanged.
