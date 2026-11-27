export type SortOrder = 'asc' | 'desc'

export interface ArrayItem {
  readonly id: string
  readonly value: number
  readonly originalIndex: number
}

export type ValidationResult<T> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: string }

export interface CounterState {
  readonly comparisons: number
  readonly reads: number
  readonly writes: number
  readonly auxWrites: number
  readonly maxCallDepth: number
  readonly auxPeakCells: number
}

export interface CounterDelta {
  readonly comparisons?: number
  readonly reads?: number
  readonly writes?: number
  readonly auxWrites?: number
}

export interface CallFrame {
  readonly frameId: string
  readonly lo: number
  readonly hi: number
  readonly mid: number | null
  readonly depth: number
  readonly status: 'splitting' | 'base' | 'merging' | 'copying' | 'done'
}

export interface RangeTreeNode {
  readonly frameId: string
  readonly parentId: string | null
  readonly lo: number
  readonly hi: number
  readonly mid: number | null
  readonly depth: number
  readonly side: 'root' | 'left' | 'right'
  readonly status: 'active' | 'base' | 'merging' | 'done'
}

export interface MergeBufferState {
  readonly lo: number
  readonly mid: number
  readonly hi: number
  readonly i: number
  readonly j: number
  readonly k: number
  readonly slots: ReadonlyArray<ArrayItem | null>
  readonly lastWrittenK: number | null
  readonly lastSourceIndex: number | null
  readonly lastSourceSide: 'left' | 'right' | null
}

export interface MergeSortVerification {
  readonly sorted: boolean
  readonly permutationPreserved: boolean
  readonly stabilityPreserved: boolean
  readonly order: SortOrder
}

interface BaseEvent {
  readonly seq: number
  readonly codeLineIds: ReadonlyArray<string>
  readonly caption: string
  readonly invariant?: string
  readonly delta: CounterDelta
}

export type MergeSortEvent =
  | (BaseEvent & {
      readonly kind: 'frame-enter'
      readonly frameId: string
      readonly parentId: string | null
      readonly side: 'root' | 'left' | 'right'
      readonly lo: number
      readonly hi: number
      readonly depth: number
    })
  | (BaseEvent & {
      readonly kind: 'base-case'
      readonly frameId: string
      readonly lo: number
      readonly hi: number
    })
  | (BaseEvent & {
      readonly kind: 'split'
      readonly frameId: string
      readonly lo: number
      readonly mid: number
      readonly hi: number
    })
  | (BaseEvent & {
      readonly kind: 'merge-start'
      readonly frameId: string
      readonly lo: number
      readonly mid: number
      readonly hi: number
    })
  | (BaseEvent & {
      readonly kind: 'compare'
      readonly frameId: string
      readonly leftIndex: number
      readonly rightIndex: number
      readonly leftItem: ArrayItem
      readonly rightItem: ArrayItem
      readonly chosenSide: 'left' | 'right'
      readonly isTie: boolean
    })
  | (BaseEvent & {
      readonly kind: 'buffer-write'
      readonly frameId: string
      readonly sourceSide: 'left' | 'right'
      readonly sourceIndex: number
      readonly targetK: number
      readonly item: ArrayItem
      readonly fromExhaustedRun: boolean
      readonly nextI: number
      readonly nextJ: number
      readonly nextK: number
    })
  | (BaseEvent & {
      readonly kind: 'copy-back'
      readonly frameId: string
      readonly auxIndex: number
      readonly targetIndex: number
      readonly item: ArrayItem
    })
  | (BaseEvent & {
      readonly kind: 'range-merged'
      readonly frameId: string
      readonly lo: number
      readonly hi: number
    })
  | (BaseEvent & {
      readonly kind: 'frame-exit'
      readonly frameId: string
      readonly lo: number
      readonly hi: number
    })
  | (BaseEvent & {
      readonly kind: 'complete'
      readonly verification: MergeSortVerification
    })

export interface MergeSortState {
  readonly items: ReadonlyArray<ArrayItem>
  readonly activeRange: readonly [number, number] | null
  readonly splitMid: number | null
  readonly comparedIndices: readonly [number, number] | null
  readonly writtenIndex: number | null
  readonly readyRange: readonly [number, number] | null
  readonly sortedIndices: ReadonlyArray<number>
  readonly mergeBuffer: MergeBufferState | null
  readonly callStack: ReadonlyArray<CallFrame>
  readonly rangeTree: ReadonlyArray<RangeTreeNode>
  readonly counters: CounterState
  readonly activeCodeLineIds: ReadonlyArray<string>
  readonly caption: string
  readonly invariant: string | null
  readonly phase: 'initial' | 'dividing' | 'base' | 'merging' | 'copying' | 'complete'
  readonly verification: MergeSortVerification | null
}

export interface CodeLine {
  readonly id: string
  readonly text: string
}

export interface MergeSortInput {
  readonly values: ReadonlyArray<number>
  readonly order: SortOrder
}

export interface MergeSortTrace {
  readonly input: MergeSortInput
  readonly initialState: MergeSortState
  readonly events: ReadonlyArray<MergeSortEvent>
  readonly checkpoints: ReadonlyMap<number, MergeSortState>
  readonly checkpointInterval: number
  readonly verification: MergeSortVerification
}
