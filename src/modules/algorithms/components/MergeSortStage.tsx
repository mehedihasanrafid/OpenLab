import { useMemo, useState } from 'react'
import type { MergeSortState, RangeTreeNode } from '../engine/types'
import { formatNumberForDisplay } from '../engine/prng'
import StepExplainerBar, { type StepTone } from './StepExplainerBar'
import styles from '../styles/AlgorithmStudio.module.css'

type ViewMode = 'bars' | 'both' | 'cells'

interface MergeSortStageProps {
  state: MergeSortState
  cursor: number
  totalSteps: number
  isPlaying: boolean
}

function getMergeStepMeta(state: MergeSortState): { label: string; tone: StepTone } {
  if (state.phase === 'complete') return { label: 'Sorted', tone: 'done' }
  if (state.comparedIndices) return { label: 'Comparing heads', tone: 'compare' }
  if (state.writtenIndex !== null || state.mergeBuffer?.lastWrittenK !== null && state.mergeBuffer?.lastWrittenK !== undefined) {
    return { label: state.phase === 'copying' ? 'Copying back' : 'Writing to aux', tone: 'write' }
  }
  if (state.phase === 'merging') return { label: 'Merging runs', tone: 'aux' }
  if (state.phase === 'dividing') return { label: 'Splitting range', tone: 'active' }
  if (state.phase === 'base') return { label: 'Base case (size <= 1)', tone: 'aux' }
  return { label: 'Ready to run', tone: 'ready' }
}

export default function MergeSortStage({ state, cursor, totalSteps, isPlaying }: MergeSortStageProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('bars')
  const [showOriginalIndex, setShowOriginalIndex] = useState(true)

  const sortedSet = useMemo(() => new Set(state.sortedIndices), [state.sortedIndices])
  const stepMeta = useMemo(() => getMergeStepMeta(state), [state])

  const { maxPos, maxNeg } = useMemo(() => {
    let pos = 0
    let neg = 0
    for (const item of state.items) {
      if (item.value > pos) pos = item.value
      if (item.value < 0 && Math.abs(item.value) > neg) neg = Math.abs(item.value)
    }
    return { maxPos: pos, maxNeg: neg }
  }, [state.items])

  const posZonePct = useMemo(() => {
    if (maxPos === 0 && maxNeg === 0) return 60
    if (maxNeg === 0) return 96
    if (maxPos === 0) return 8
    const ratio = maxPos / (maxPos + maxNeg)
    return Math.max(18, Math.min(82, Math.round(ratio * 100)))
  }, [maxPos, maxNeg])

  const negZonePct = 100 - posZonePct

  const treeByDepth = useMemo(() => {
    const grouped = new Map<number, RangeTreeNode[]>()
    for (const node of state.rangeTree) {
      const list = grouped.get(node.depth) ?? []
      list.push(node)
      grouped.set(node.depth, list)
    }
    return Array.from(grouped.entries()).sort((a, b) => a[0] - b[0])
  }, [state.rangeTree])

  const isIndexInActiveRange = (index: number): boolean => {
    if (!state.activeRange) return true
    return index >= state.activeRange[0] && index < state.activeRange[1]
  }

  const isIndexInReadyRange = (index: number): boolean => {
    if (!state.readyRange) return false
    return index >= state.readyRange[0] && index < state.readyRange[1]
  }

  const getVisualStateClass = (index: number): string => {
    if (sortedSet.has(index)) return styles.stateSorted
    if (state.writtenIndex === index) return styles.stateWrite
    if (state.comparedIndices && (state.comparedIndices[0] === index || state.comparedIndices[1] === index)) {
      return styles.stateCompare
    }
    if (isIndexInReadyRange(index)) return styles.stateReady
    if (state.activeRange && isIndexInActiveRange(index)) return styles.stateActive
    return ''
  }

  const getStatusBadge = (index: number) => {
    if (sortedSet.has(index)) {
      return <span className={`${styles.tagChip} ${styles.tagSorted}`}>✓ DONE</span>
    }
    if (state.writtenIndex === index) {
      return <span className={`${styles.tagChip} ${styles.tagWrite}`}>✎ WRT</span>
    }
    if (state.comparedIndices && (state.comparedIndices[0] === index || state.comparedIndices[1] === index)) {
      return <span className={`${styles.tagChip} ${styles.tagCompare}`}>⇄ CMP</span>
    }
    if (state.mergeBuffer?.lastSourceIndex === index) {
      return <span className={`${styles.tagChip} ${styles.tagAux}`}>◈ SRC</span>
    }
    if (isIndexInReadyRange(index)) {
      return <span className={`${styles.tagChip} ${styles.tagAux}`}>◎ RDY</span>
    }
    return null
  }

  const getPointerBadges = (index: number) => {
    const buf = state.mergeBuffer
    if (!buf) return null
    const isI = buf.i === index && buf.i < buf.mid
    const isJ = buf.j === index && buf.j < buf.hi
    if (!isI && !isJ) return null
    return (
      <>
        {isI && <span className={`${styles.tagChip} ${styles.tagPointer}`}>i</span>}
        {isJ && <span className={`${styles.tagChip} ${styles.tagPointer}`}>j</span>}
      </>
    )
  }

  return (
    <section className={`${styles.panel} ${styles.stageCard}`} aria-label="Merge Sort visualization stage">
      <div className={styles.stageToolbar}>
        <div className={styles.segmented} role="group" aria-label="Visualization view mode">
          <button
            type="button"
            className={viewMode === 'bars' ? styles.segmentedActive : ''}
            aria-pressed={viewMode === 'bars'}
            onClick={() => setViewMode('bars')}
          >
            Bars
          </button>
          <button
            type="button"
            className={viewMode === 'both' ? styles.segmentedActive : ''}
            aria-pressed={viewMode === 'both'}
            onClick={() => setViewMode('both')}
          >
            Bars + Cells
          </button>
          <button
            type="button"
            className={viewMode === 'cells' ? styles.segmentedActive : ''}
            aria-pressed={viewMode === 'cells'}
            onClick={() => setViewMode('cells')}
          >
            Array Cells
          </button>
        </div>

        <label className={styles.toggleLabel}>
          <input
            type="checkbox"
            checked={showOriginalIndex}
            onChange={(e) => setShowOriginalIndex(e.target.checked)}
          />
          Show original #idx (stability)
        </label>
      </div>

      {/* Prominent Current Step + Plain-Language Explanation */}
      <StepExplainerBar
        stepLabel={`Step ${cursor} / ${totalSteps}`}
        actionLabel={stepMeta.label}
        tone={stepMeta.tone}
        caption={state.caption}
        detail={state.invariant ? `Why: ${state.invariant}` : null}
        isPlaying={isPlaying}
      />

      {state.items.length === 0 ? (
        <div className={styles.emptyStage}>
          Empty array <code>[]</code> — length is 0, so Merge Sort immediately satisfies the base case{' '}
          <code>hi - lo &lt;= 1</code>.
        </div>
      ) : (
        <>
          {/* Bars view with shared zero baseline */}
          {(viewMode === 'both' || viewMode === 'bars') && (
            <div>
              <div className={styles.sectionLabel}>
                <span>
                  Main Array A{' '}
                  {state.activeRange ? `· Active [${state.activeRange[0]}, ${state.activeRange[1]})` : ''}
                  {state.splitMid !== null ? ` · split at mid = ${state.splitMid}` : ''}
                </span>
                <span>{maxNeg > 0 ? 'Signed zero baseline' : 'Zero baseline'}</span>
              </div>
              <div className={styles.scrollRegion}>
                <div className={styles.barPlot}>
                  <div className={styles.barColumns}>
                    {state.items.map((item, index) => {
                      const inRange = isIndexInActiveRange(index)
                      const stateClass = getVisualStateClass(index)
                      const isSplitBoundary =
                        state.splitMid !== null &&
                        state.activeRange !== null &&
                        index === state.splitMid - 1 &&
                        inRange

                      const posHeightPct =
                        item.value > 0 && maxPos > 0 ? Math.max(12, (item.value / maxPos) * 84) : 0
                      const negHeightPct =
                        item.value < 0 && maxNeg > 0 ? Math.max(12, (Math.abs(item.value) / maxNeg) * 84) : 0

                      return (
                        <div
                          key={item.id}
                          className={`${styles.barColumn} ${!inRange ? styles.barColumnDim : ''} ${isSplitBoundary ? styles.barSplitLeft : ''}`}
                        >
                          <div className={styles.barStatusSlot}>
                            {getStatusBadge(index)}
                            {getPointerBadges(index)}
                          </div>

                          <div className={styles.barTrack}>
                            <div className={styles.posZone} style={{ height: `${posZonePct}%` }}>
                              {item.value > 0 && (
                                <>
                                  <span className={styles.barValueLabel}>{formatNumberForDisplay(item.value)}</span>
                                  <div
                                    className={`${styles.barRect} ${stateClass}`}
                                    style={{ height: `${posHeightPct}%` }}
                                    aria-label={`A[${index}] equals ${formatNumberForDisplay(item.value)}, original index ${item.originalIndex}`}
                                  />
                                </>
                              )}
                              {item.value === 0 && (
                                <>
                                  <span className={styles.barValueLabel}>0</span>
                                  <div className={`${styles.barRectZero} ${stateClass}`} />
                                </>
                              )}
                            </div>

                            <div className={styles.zeroLine} aria-hidden="true" />

                            <div className={styles.negZone} style={{ height: `${negZonePct}%` }}>
                              {item.value < 0 && (
                                <>
                                  <div
                                    className={`${styles.barRect} ${styles.barRectNeg} ${stateClass}`}
                                    style={{ height: `${negHeightPct}%` }}
                                    aria-label={`A[${index}] equals ${formatNumberForDisplay(item.value)}, original index ${item.originalIndex}`}
                                  />
                                  <span className={styles.barValueLabel}>{formatNumberForDisplay(item.value)}</span>
                                </>
                              )}
                            </div>
                          </div>

                          <div className={styles.barFooter}>
                            <span>[{index}]</span>
                            {showOriginalIndex && <span className={styles.cellOrig}>#{item.originalIndex}</span>}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Synchronized Indexed Array Cells */}
          {(viewMode === 'both' || viewMode === 'cells') && (
            <div>
              <div className={styles.sectionLabel}>
                <span>Main Array Cells (0-based indices)</span>
                <span>{state.items.length} items</span>
              </div>
              <div className={styles.scrollRegion}>
                <div className={styles.cellRow}>
                  {state.items.map((item, index) => {
                    const inRange = isIndexInActiveRange(index)
                    const stateClass = getVisualStateClass(index)
                    const isSplitBoundary =
                      state.splitMid !== null &&
                      state.activeRange !== null &&
                      index === state.splitMid - 1 &&
                      inRange

                    return (
                      <div
                        key={`cell-${item.id}`}
                        className={`${styles.arrayCell} ${stateClass} ${!inRange ? styles.arrayCellDim : ''} ${isSplitBoundary ? styles.barSplitLeft : ''}`}
                      >
                        <div className={styles.cellPointers}>
                          {getStatusBadge(index)}
                          {getPointerBadges(index)}
                        </div>
                        <span className={styles.cellVal}>{formatNumberForDisplay(item.value)}</span>
                        <span className={styles.cellIdx}>A[{index}]</span>
                        {showOriginalIndex && <span className={styles.cellOrig}>#{item.originalIndex}</span>}
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Explicit Auxiliary Merge Buffer */}
          <div className={`${styles.auxBox} ${!state.mergeBuffer ? styles.auxInactive : ''}`}>
            <div className={styles.sectionLabel} style={{ marginBottom: state.mergeBuffer ? 6 : 0 }}>
              <span>
                Auxiliary Tray <code>aux</code>
                {state.mergeBuffer
                  ? ` · merging [${state.mergeBuffer.lo}, ${state.mergeBuffer.mid}) + [${state.mergeBuffer.mid}, ${state.mergeBuffer.hi})`
                  : ' (waits here until two sorted halves merge)'}
              </span>
              {state.mergeBuffer && (
                <span>
                  i={state.mergeBuffer.i} · j={state.mergeBuffer.j} · k={state.mergeBuffer.k}
                </span>
              )}
            </div>

            {state.mergeBuffer && (
              <div className={styles.scrollRegion}>
                <div className={styles.cellRow}>
                  {state.mergeBuffer.slots.map((slot, slotIdx) => {
                    const isLastWritten = state.mergeBuffer?.lastWrittenK === slotIdx
                    const isNextK = state.mergeBuffer?.k === slotIdx
                    return (
                      <div
                        key={`aux-${slotIdx}`}
                        className={`${styles.arrayCell} ${slot ? (isLastWritten ? styles.stateWrite : styles.stateReady) : styles.auxCellEmpty}`}
                      >
                        <div className={styles.cellPointers}>
                          {isLastWritten && <span className={`${styles.tagChip} ${styles.tagWrite}`}>✎ WRT</span>}
                          {isNextK && <span className={`${styles.tagChip} ${styles.tagAux}`}>k</span>}
                        </div>
                        <span className={styles.cellVal}>{slot ? formatNumberForDisplay(slot.value) : '—'}</span>
                        <span className={styles.cellIdx}>aux[{slotIdx}]</span>
                        {showOriginalIndex && (
                          <span className={styles.cellOrig}>{slot ? `#${slot.originalIndex}` : 'empty'}</span>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Collapsible Recursion Range Tree so stage + playback stay compact */}
          {treeByDepth.length > 0 && (
            <details className={styles.treeBox}>
              <summary className={styles.compactDetailsSummary}>
                <span>Recursion Range Tree ({state.rangeTree.length} ranges visited)</span>
              </summary>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 6 }}>
                {treeByDepth.map(([depth, nodes]) => (
                  <div key={`depth-${depth}`} className={styles.treeLevel}>
                    <span className={styles.treeDepth}>d={depth}</span>
                    <div className={styles.treeNodes}>
                      {nodes.map((node) => {
                        const cls =
                          node.status === 'done'
                            ? styles.treeNodeDone
                            : node.status === 'merging'
                              ? styles.treeNodeMerging
                              : styles.treeNodeActive
                        const mark = node.status === 'done' ? '✓' : node.status === 'merging' ? '◎' : '▶'
                        return (
                          <span key={node.frameId} className={`${styles.treeNode} ${cls}`}>
                            {mark} [{node.lo}, {node.hi}){node.mid !== null ? ` m=${node.mid}` : ''} · {node.status}
                          </span>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </details>
          )}
        </>
      )}

      {/* Non-color-only Visual Key */}
      <div className={styles.legend} aria-label="Visual state key">
        <span className={styles.legendItem}>
          <span className={`${styles.legendSwatch} ${styles.stateActive}`} /> ● Active data
        </span>
        <span className={styles.legendItem}>
          <span className={`${styles.legendSwatch} ${styles.stateCompare}`} /> ⇄ CMP Comparing
        </span>
        <span className={styles.legendItem}>
          <span className={`${styles.legendSwatch} ${styles.stateWrite}`} /> ✎ WRT Copying/Writing
        </span>
        <span className={styles.legendItem}>
          <span className={`${styles.legendSwatch} ${styles.stateReady}`} /> ◎ RDY / aux Merged half
        </span>
        <span className={styles.legendItem}>
          <span className={`${styles.legendSwatch} ${styles.stateSorted}`} /> ✓ DONE Sorted
        </span>
      </div>
    </section>
  )
}
