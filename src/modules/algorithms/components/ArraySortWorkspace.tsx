import { useCallback, useEffect, useMemo, useState } from 'react'
import { Download, RotateCcw, Shuffle, SlidersHorizontal } from 'lucide-react'
import type { SortOrder } from '../engine/types'
import { formatNumberForDisplay, generateSeededArray, MAX_SORT_INPUT_LENGTH, parseNumberArrayInput } from '../engine/prng'
import { MERGE_SORT_DEFAULT_VALUES, MERGE_SORT_PRESETS } from '../families/sorting/mergeSort'
import { generateGenericSortTrace, type ComparisonSortId, type GenericSortSnapshot } from '../families/sorting/sortingEngines'
import { getBeginnerGuide } from '../registry/beginnerGuides'
import { buildMarkdownLessonReport, downloadTextFile } from '../exports/exportUtils'
import PlaybackTransport from './PlaybackTransport'
import StepExplainerBar, { type StepTone } from './StepExplainerBar'
import styles from '../styles/AlgorithmStudio.module.css'

type GenericSortId = Exclude<ComparisonSortId, 'merge-sort'>
type InspectorTab = 'code' | 'vars' | 'metrics'
type ViewMode = 'bars' | 'both' | 'cells'

interface ArraySortWorkspaceProps {
  algorithmId: GenericSortId
}

function getSortStepMeta(snap: GenericSortSnapshot, cursor: number, totalSteps: number): { label: string; tone: StepTone } {
  if (cursor === 0) return { label: 'Ready to run', tone: 'ready' }
  if (cursor >= totalSteps || snap.verification) return { label: 'Sorted', tone: 'done' }
  if (snap.swappedIndices) return { label: 'Swapping items', tone: 'write' }
  if (snap.writtenIndex !== null) return { label: 'Writing value', tone: 'write' }
  if (snap.comparedIndices) return { label: 'Comparing pair', tone: 'compare' }
  if (snap.pivotIndex !== null || snap.heldItem) return { label: 'Tracking key / pivot', tone: 'aux' }
  return { label: 'Advancing pass', tone: 'active' }
}

export default function ArraySortWorkspace({ algorithmId }: ArraySortWorkspaceProps) {
  const [committedValues, setCommittedValues] = useState<ReadonlyArray<number>>(MERGE_SORT_DEFAULT_VALUES)
  const [rawInput, setRawInput] = useState<string>(MERGE_SORT_DEFAULT_VALUES.join(', '))
  const [inputError, setInputError] = useState<string | null>(null)
  const [order, setOrder] = useState<SortOrder>('asc')
  const [seed, setSeed] = useState<number>(42)
  const [randomSize, setRandomSize] = useState<number>(9)
  const [showOrig, setShowOrig] = useState<boolean>(true)
  const [viewMode, setViewMode] = useState<ViewMode>('bars')
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('code')

  const [cursor, setCursor] = useState<number>(0)
  const [isPlaying, setIsPlaying] = useState<boolean>(false)
  const [speed, setSpeed] = useState<number>(1)

  const guide = getBeginnerGuide(algorithmId)

  useEffect(() => {
    setIsPlaying(false)
    setCursor(0)
  }, [algorithmId])

  const trace = useMemo(
    () => generateGenericSortTrace(algorithmId, committedValues, order),
    [algorithmId, committedValues, order],
  )

  const totalSteps = Math.max(0, trace.snapshots.length - 1)
  const safeCursor = Math.max(0, Math.min(totalSteps, cursor))
  const snap = trace.snapshots[safeCursor]
  const hasPendingEdit = rawInput.trim() !== committedValues.join(', ').trim()
  const stepMeta = useMemo(() => getSortStepMeta(snap, safeCursor, totalSteps), [snap, safeCursor, totalSteps])

  useEffect(() => {
    if (!isPlaying) return
    if (safeCursor >= totalSteps) {
      setIsPlaying(false)
      return
    }
    const timer = window.setTimeout(() => {
      setCursor((prev) => {
        const next = Math.min(totalSteps, prev + 1)
        if (next >= totalSteps) setIsPlaying(false)
        return next
      })
    }, Math.max(40, Math.round(620 / speed)))
    return () => window.clearTimeout(timer)
  }, [isPlaying, safeCursor, totalSteps, speed])

  useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') setIsPlaying(false)
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  const applyDataset = useCallback((values: ReadonlyArray<number>) => {
    setIsPlaying(false)
    setCommittedValues(values)
    setRawInput(values.join(', '))
    setInputError(null)
    setCursor(0)
  }, [])

  const handleApply = useCallback(
    (e?: React.FormEvent) => {
      e?.preventDefault()
      const parsed = parseNumberArrayInput(rawInput, MAX_SORT_INPUT_LENGTH)
      if (!parsed.ok) {
        setInputError(parsed.error)
        setIsPlaying(false)
        return
      }
      applyDataset(parsed.value)
    },
    [rawInput, applyDataset],
  )

  const handleTogglePlay = useCallback(() => {
    if (hasPendingEdit) {
      const parsed = parseNumberArrayInput(rawInput, MAX_SORT_INPUT_LENGTH)
      if (!parsed.ok) {
        setInputError(parsed.error)
        setIsPlaying(false)
        return
      }
      setCommittedValues(parsed.value)
      setRawInput(parsed.value.join(', '))
      setInputError(null)
      setCursor(0)
      setIsPlaying(true)
      return
    }
    if (isPlaying) {
      setIsPlaying(false)
      return
    }
    if (safeCursor >= totalSteps) setCursor(0)
    setIsPlaying(true)
  }, [hasPendingEdit, rawInput, isPlaying, safeCursor, totalSteps])

  const sortedSet = useMemo(() => new Set(snap.sortedIndices), [snap.sortedIndices])
  const activeLines = useMemo(() => new Set(snap.activeCodeLineIds), [snap.activeCodeLineIds])

  const { maxPos, maxNeg } = useMemo(() => {
    let pos = 0
    let neg = 0
    for (const item of snap.items) {
      if (item.value > pos) pos = item.value
      if (item.value < 0 && Math.abs(item.value) > neg) neg = Math.abs(item.value)
    }
    return { maxPos: pos, maxNeg: neg }
  }, [snap.items])

  const posZonePct =
    maxPos === 0 && maxNeg === 0
      ? 60
      : maxNeg === 0
        ? 96
        : maxPos === 0
          ? 8
          : Math.max(18, Math.min(82, Math.round((maxPos / (maxPos + maxNeg)) * 100)))
  const negZonePct = 100 - posZonePct

  const handleExportMd = () => {
    const md = buildMarkdownLessonReport({
      moduleId: 'OL-06',
      engineVersion: '1.0.0',
      algorithmId,
      algorithmTitle: trace.title,
      exportedAt: new Date().toISOString(),
      inputSummary: `[${committedValues.join(', ')}] (${order})`,
      metrics: {
        Comparisons: snap.counters.comparisons,
        Swaps: snap.counters.swaps,
        Writes: snap.counters.writes,
        Reads: snap.counters.reads,
        Stable: trace.stable ? 'Yes' : 'No',
        'Step Cursor': `${safeCursor} / ${totalSteps}`,
      },
      invariant: snap.invariant,
    })
    downloadTextFile(`openlab-${algorithmId}-report.md`, md, 'text/markdown;charset=utf-8')
  }

  return (
    <div className={styles.splitGrid}>
      <div className={styles.mainColumn}>
        <section className={`${styles.panel} ${styles.stageHeader}`} aria-label={`${trace.title} overview and input`}>
          <div className={styles.stageHeaderTop}>
            <div>
              <h2>{trace.title}</h2>
              <p className={styles.stageSubtitle}>
                {guide?.plainSummary ??
                  'Deterministic step-by-step execution trace with live pseudocode, counters, and stability tracking.'}
              </p>
            </div>
            <div className={styles.badgeRow}>
              {guide && <span className={styles.levelPill}>{guide.level}</span>}
              <span className={styles.metaTag}>{trace.timeComplexity}</span>
              <span className={styles.metaTag}>{trace.spaceComplexity}</span>
              <span className={styles.metaTag}>{trace.stable ? 'Stable' : 'Unstable'}</span>
              <button type="button" className={styles.btnGhost} onClick={handleExportMd} title="Export Markdown report">
                <Download size={13} aria-hidden="true" /> MD
              </button>
            </div>
          </div>

          {guide && (
            <div className={styles.watchTip}>
              <span className={styles.watchTipLabel}>Watch for</span>
              <span>{guide.watchFor}</span>
            </div>
          )}

          <form className={styles.inputForm} onSubmit={handleApply} noValidate>
            <div className={styles.inputRow}>
              <div className={styles.field}>
                <label htmlFor="generic-sort-input">Numbers to sort (comma-separated)</label>
                <input
                  id="generic-sort-input"
                  className={styles.textInput}
                  value={rawInput}
                  onChange={(e) => {
                    setRawInput(e.target.value)
                    setInputError(null)
                    if (isPlaying) setIsPlaying(false)
                  }}
                />
              </div>
              <div className={styles.fieldCompact}>
                <label htmlFor="generic-sort-order">Order</label>
                <select
                  id="generic-sort-order"
                  className={styles.selectInput}
                  value={order}
                  onChange={(e) => {
                    setIsPlaying(false)
                    setOrder(e.target.value as SortOrder)
                    setCursor(0)
                  }}
                >
                  <option value="asc">Ascending</option>
                  <option value="desc">Descending</option>
                </select>
              </div>
              <button type="submit" className={styles.btnPrimary}>
                Apply
              </button>
              <button
                type="button"
                className={styles.btnSecondary}
                onClick={() => applyDataset(MERGE_SORT_DEFAULT_VALUES)}
              >
                <RotateCcw size={14} aria-hidden="true" /> Default
              </button>
            </div>

            {inputError && (
              <div className={styles.errorNotice} role="alert">
                {inputError}
              </div>
            )}
            {!inputError && hasPendingEdit && (
              <div className={styles.pendingNotice} role="status">
                Input edited — press <strong>Apply</strong> or <strong>Play</strong> to rebuild trace.
              </div>
            )}

            <div className={styles.presetRow}>
              <span className={styles.presetLabel}>Try:</span>
              {MERGE_SORT_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  className={styles.btnGhost}
                  title={preset.description}
                  onClick={() => applyDataset(preset.values)}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <details className={styles.compactDetails}>
              <summary className={styles.compactDetailsSummary}>
                <SlidersHorizontal size={13} aria-hidden="true" /> Seeded random generator (seed {seed}, length {randomSize})
              </summary>
              <div className={styles.randomStrip}>
                <div className={styles.fieldCompact}>
                  <label htmlFor="gs-seed">Seed</label>
                  <input
                    id="gs-seed"
                    type="number"
                    className={styles.seedInput}
                    value={seed}
                    onChange={(e) => setSeed(Number(e.target.value))}
                  />
                </div>
                <div className={styles.fieldCompact}>
                  <label htmlFor="gs-size">Length</label>
                  <select
                    id="gs-size"
                    className={styles.selectInput}
                    value={randomSize}
                    onChange={(e) => setRandomSize(Number(e.target.value))}
                  >
                    <option value={6}>6</option>
                    <option value={9}>9</option>
                    <option value={14}>14</option>
                    <option value={20}>20</option>
                  </select>
                </div>
                <button
                  type="button"
                  className={styles.btnSecondary}
                  onClick={() =>
                    applyDataset(generateSeededArray(Number.isFinite(seed) ? Math.floor(seed) : 1, randomSize))
                  }
                >
                  <Shuffle size={14} aria-hidden="true" /> Generate
                </button>
              </div>
            </details>
          </form>
        </section>

        <section className={`${styles.panel} ${styles.stageCard}`} aria-label={`${trace.title} visualization stage`}>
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
                Cells
              </button>
            </div>
            <label className={styles.toggleLabel}>
              <input type="checkbox" checked={showOrig} onChange={(e) => setShowOrig(e.target.checked)} />
              Show original #idx
            </label>
          </div>

          <StepExplainerBar
            stepLabel={`Step ${safeCursor} / ${totalSteps}`}
            actionLabel={stepMeta.label}
            tone={stepMeta.tone}
            caption={snap.caption}
            detail={`Why: ${snap.invariant}`}
            isPlaying={isPlaying}
          />

          {snap.heldItem && (
            <div className={styles.auxBox}>
              <div className={styles.sectionLabel} style={{ marginBottom: 0 }}>
                <span>
                  ◈ Held Key: <strong>{formatNumberForDisplay(snap.heldItem.value)}</strong>{' '}
                  {showOrig && <span className={styles.cellOrig}>#{snap.heldItem.originalIndex}</span>}
                </span>
                <span>Open gap (HOLE) at index {snap.holeIndex ?? '—'}</span>
              </div>
            </div>
          )}

          {snap.items.length === 0 ? (
            <div className={styles.emptyStage}>Empty array [] — nothing to sort.</div>
          ) : (
            <>
              {(viewMode === 'bars' || viewMode === 'both') && (
                <div className={styles.scrollRegion}>
                  <div className={styles.barPlot}>
                    <div className={styles.barColumns}>
                      {snap.items.map((item, idx) => {
                        const inRange = !snap.activeRange || (idx >= snap.activeRange[0] && idx < snap.activeRange[1])
                        const isHole = snap.holeIndex === idx
                        const isSorted = sortedSet.has(idx)
                        const isCompared =
                          snap.comparedIndices && (snap.comparedIndices[0] === idx || snap.comparedIndices[1] === idx)
                        const isSwapped =
                          snap.swappedIndices && (snap.swappedIndices[0] === idx || snap.swappedIndices[1] === idx)
                        const isWritten = snap.writtenIndex === idx
                        const isPivot = snap.pivotIndex === idx
                        const isCand = snap.candidateIndex === idx

                        const stateCls = isSorted
                          ? styles.stateSorted
                          : isSwapped || isWritten
                            ? styles.stateWrite
                            : isCompared
                              ? styles.stateCompare
                              : isPivot || isCand
                                ? styles.stateReady
                                : inRange
                                  ? styles.stateActive
                                  : ''

                        const posH = item.value > 0 && maxPos > 0 ? Math.max(12, (item.value / maxPos) * 84) : 0
                        const negH = item.value < 0 && maxNeg > 0 ? Math.max(12, (Math.abs(item.value) / maxNeg) * 84) : 0
                        const ptrs = snap.pointerLabels[idx] ?? []

                        return (
                          <div
                            key={`${item.id}-${idx}`}
                            className={`${styles.barColumn} ${!inRange && !isSorted ? styles.barColumnDim : ''}`}
                          >
                            <div className={styles.barStatusSlot}>
                              {isSwapped && <span className={`${styles.tagChip} ${styles.tagWrite}`}>⇅ SWP</span>}
                              {isWritten && !isSwapped && <span className={`${styles.tagChip} ${styles.tagWrite}`}>✎ WRT</span>}
                              {isCompared && !isSwapped && !isWritten && (
                                <span className={`${styles.tagChip} ${styles.tagCompare}`}>⇄ CMP</span>
                              )}
                              {isPivot && !isCompared && !isSwapped && (
                                <span className={`${styles.tagChip} ${styles.tagAux}`}>◈ PIV</span>
                              )}
                              {isCand && !isPivot && !isCompared && !isSwapped && (
                                <span className={`${styles.tagChip} ${styles.tagAux}`}>◎ MIN</span>
                              )}
                              {isSorted && !isSwapped && !isCompared && !isWritten && (
                                <span className={`${styles.tagChip} ${styles.tagSorted}`}>✓ OK</span>
                              )}
                            </div>

                            <div className={styles.barTrack}>
                              <div className={styles.posZone} style={{ height: `${posZonePct}%` }}>
                                {!isHole && item.value > 0 && (
                                  <>
                                    <span className={styles.barValueLabel}>{formatNumberForDisplay(item.value)}</span>
                                    <div className={`${styles.barRect} ${stateCls}`} style={{ height: `${posH}%` }} />
                                  </>
                                )}
                                {!isHole && item.value === 0 && (
                                  <>
                                    <span className={styles.barValueLabel}>0</span>
                                    <div className={`${styles.barRectZero} ${stateCls}`} />
                                  </>
                                )}
                                {isHole && <span className={`${styles.tagChip} ${styles.tagAux}`}>HOLE</span>}
                              </div>
                              <div className={styles.zeroLine} aria-hidden="true" />
                              <div className={styles.negZone} style={{ height: `${negZonePct}%` }}>
                                {!isHole && item.value < 0 && (
                                  <>
                                    <div
                                      className={`${styles.barRect} ${styles.barRectNeg} ${stateCls}`}
                                      style={{ height: `${negH}%` }}
                                    />
                                    <span className={styles.barValueLabel}>{formatNumberForDisplay(item.value)}</span>
                                  </>
                                )}
                              </div>
                            </div>

                            <div className={styles.barFooter}>
                              <span>[{idx}]</span>
                              {showOrig && !isHole && <span className={styles.cellOrig}>#{item.originalIndex}</span>}
                              {ptrs.length > 0 && (
                                <span className={`${styles.tagChip} ${styles.tagPointer}`}>{ptrs.join(',')}</span>
                              )}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )}

              {(viewMode === 'cells' || viewMode === 'both') && (
                <div className={styles.scrollRegion}>
                  <div className={styles.cellRow}>
                    {snap.items.map((item, idx) => {
                      const inRange = !snap.activeRange || (idx >= snap.activeRange[0] && idx < snap.activeRange[1])
                      const isHole = snap.holeIndex === idx
                      const isSorted = sortedSet.has(idx)
                      const isCompared =
                        snap.comparedIndices && (snap.comparedIndices[0] === idx || snap.comparedIndices[1] === idx)
                      const isSwapped =
                        snap.swappedIndices && (snap.swappedIndices[0] === idx || snap.swappedIndices[1] === idx)
                      const isWritten = snap.writtenIndex === idx
                      const isPivot = snap.pivotIndex === idx
                      const isCand = snap.candidateIndex === idx

                      const stateCls = isSorted
                        ? styles.stateSorted
                        : isSwapped || isWritten
                          ? styles.stateWrite
                          : isCompared
                            ? styles.stateCompare
                            : isPivot || isCand
                              ? styles.stateReady
                              : inRange
                                ? styles.stateActive
                                : ''

                      const ptrs = snap.pointerLabels[idx] ?? []

                      return (
                        <div
                          key={`cell-${item.id}-${idx}`}
                          className={`${styles.arrayCell} ${isHole ? styles.auxCellEmpty : stateCls} ${!inRange && !isSorted ? styles.arrayCellDim : ''}`}
                        >
                          <div className={styles.cellPointers}>
                            {isSwapped && <span className={`${styles.tagChip} ${styles.tagWrite}`}>⇅ SWP</span>}
                            {isCompared && !isSwapped && (
                              <span className={`${styles.tagChip} ${styles.tagCompare}`}>⇄ CMP</span>
                            )}
                            {isSorted && !isSwapped && !isCompared && (
                              <span className={`${styles.tagChip} ${styles.tagSorted}`}>✓ OK</span>
                            )}
                            {ptrs.length > 0 && (
                              <span className={`${styles.tagChip} ${styles.tagPointer}`}>{ptrs.join(',')}</span>
                            )}
                          </div>
                          <span className={styles.cellVal}>{isHole ? 'HOLE' : formatNumberForDisplay(item.value)}</span>
                          <span className={styles.cellIdx}>A[{idx}]</span>
                          {showOrig && !isHole && <span className={styles.cellOrig}>#{item.originalIndex}</span>}
                        </div>
                      )
                    })}
                  </div>
                </div>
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
              <span className={`${styles.legendSwatch} ${styles.stateWrite}`} /> ⇅ SWP / ✎ WRT Moving
            </span>
            <span className={styles.legendItem}>
              <span className={`${styles.legendSwatch} ${styles.stateReady}`} /> ◈ PIV / Candidate
            </span>
            <span className={styles.legendItem}>
              <span className={`${styles.legendSwatch} ${styles.stateSorted}`} /> ✓ OK Sorted
            </span>
          </div>
        </section>

        <PlaybackTransport
          cursor={safeCursor}
          totalSteps={totalSteps}
          isPlaying={isPlaying}
          speed={speed}
          onSpeedChange={setSpeed}
          onCursorChange={(c) => {
            setIsPlaying(false)
            setCursor(c)
          }}
          onTogglePlay={handleTogglePlay}
          onStepBack={() => {
            setIsPlaying(false)
            setCursor((p) => Math.max(0, p - 1))
          }}
          onStepForward={() => {
            setIsPlaying(false)
            setCursor((p) => Math.min(totalSteps, p + 1))
          }}
          onReset={() => {
            setIsPlaying(false)
            setCursor(0)
          }}
          onJumpEnd={() => {
            setIsPlaying(false)
            setCursor(totalSteps)
          }}
          hasPendingEdit={hasPendingEdit}
        />
      </div>

      {/* Inspector */}
      <aside className={`${styles.panel} ${styles.inspector}`} aria-label="Algorithm inspector">
        <div className={styles.tabBar} role="tablist" aria-label="Inspector tabs">
          {(['code', 'vars', 'metrics'] as const).map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={inspectorTab === t}
              className={`${styles.tabBtn} ${inspectorTab === t ? styles.tabBtnActive : ''}`}
              onClick={() => setInspectorTab(t)}
            >
              {t === 'code' ? 'Code' : t === 'vars' ? 'Vars' : 'Learn & Stats'}
            </button>
          ))}
        </div>

        {inspectorTab === 'code' && (
          <>
            <ol className={styles.codeList} aria-label={`${trace.title} pseudocode`}>
              {trace.code.map((line, index) => {
                const active = activeLines.has(line.id)
                return (
                  <li
                    key={line.id}
                    className={`${styles.codeLine} ${active ? styles.codeLineActive : ''}`}
                    aria-current={active ? 'step' : undefined}
                  >
                    <span className={styles.codeMarker} aria-hidden="true">
                      {active ? '►' : ''}
                    </span>
                    <span className={styles.codeNum}>{index + 1}</span>
                    <span>{line.text}</span>
                  </li>
                )
              })}
            </ol>

            <div className={styles.metricGrid}>
              <div className={styles.metricCard}>
                <span className={styles.metricLabel}>Comparisons</span>
                <span className={styles.metricValue}>{snap.counters.comparisons}</span>
              </div>
              <div className={styles.metricCard}>
                <span className={styles.metricLabel}>Swaps</span>
                <span className={styles.metricValue}>{snap.counters.swaps}</span>
              </div>
            </div>
          </>
        )}

        {inspectorTab === 'vars' && (
          <>
            <div className={styles.varGrid}>
              {Object.entries(snap.variables).map(([k, v]) => (
                <div key={k} className={styles.varCell}>
                  <span className={styles.varName}>{k}</span>
                  <span className={styles.varVal}>{v}</span>
                </div>
              ))}
            </div>
            {snap.callStack.length > 0 && (
              <div className={styles.stackList}>
                <div className={styles.sectionLabel}>
                  <span>Recursion Stack</span>
                  <span>{snap.callStack.length}</span>
                </div>
                {[...snap.callStack].reverse().map((frame, i) => (
                  <div
                    key={`${frame.lo}-${frame.hi}-${i}`}
                    className={`${styles.stackFrame} ${i === 0 ? styles.stackFrameTop : ''}`}
                  >
                    <span>{frame.label}</span>
                  </div>
                ))}
              </div>
            )}
            {snap.verification && (
              <div className={styles.verifyBanner}>
                <strong>✓ Oracle Check:</strong> {snap.verification.sorted ? 'Sorted PASS' : 'FAIL'} ·{' '}
                {snap.verification.permutationPreserved ? 'Permutation PASS' : 'FAIL'} ·{' '}
                {snap.verification.stabilityPreserved ? 'Equal-key order kept' : 'Equal-key order changed (unstable)'}
              </div>
            )}
          </>
        )}

        {inspectorTab === 'metrics' && (
          <>
            {guide && (
              <div className={styles.infoBlock}>
                <strong>Big Idea</strong>
                <br />
                {guide.bigIdea}
              </div>
            )}
            <div className={styles.metricGrid}>
              <div className={styles.metricCard}>
                <span className={styles.metricLabel}>Comparisons</span>
                <span className={styles.metricValue}>{snap.counters.comparisons}</span>
              </div>
              <div className={styles.metricCard}>
                <span className={styles.metricLabel}>Swaps</span>
                <span className={styles.metricValue}>{snap.counters.swaps}</span>
              </div>
              <div className={styles.metricCard}>
                <span className={styles.metricLabel}>Writes</span>
                <span className={styles.metricValue}>{snap.counters.writes}</span>
              </div>
              <div className={styles.metricCard}>
                <span className={styles.metricLabel}>Reads</span>
                <span className={styles.metricValue}>{snap.counters.reads}</span>
              </div>
            </div>
            <div className={styles.infoBlock}>
              <strong>Contract</strong>
              <br />
              Time: <strong>{trace.timeComplexity}</strong> · Space: <strong>{trace.spaceComplexity}</strong> ·{' '}
              <strong>{trace.stable ? 'Stable' : 'Unstable'}</strong>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
