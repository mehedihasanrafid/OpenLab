import { useCallback, useEffect, useMemo, useState } from 'react'
import { Shuffle } from 'lucide-react'
import type { SortOrder } from '../engine/types'
import { formatNumberForDisplay, generateSeededArray, MAX_SORT_INPUT_LENGTH, parseNumberArrayInput } from '../engine/prng'
import { MERGE_SORT_DEFAULT_VALUES } from '../families/sorting/mergeSort'
import { buildUnifiedSortRun, type ComparisonSortId } from '../families/sorting/sortingEngines'
import { getBeginnerGuide } from '../registry/beginnerGuides'
import PlaybackTransport from './PlaybackTransport'
import StepExplainerBar from './StepExplainerBar'
import styles from '../styles/AlgorithmStudio.module.css'

const ALL_COMPARE_SORTS: ReadonlyArray<{ id: ComparisonSortId; label: string }> = [
  { id: 'merge-sort', label: 'Merge Sort' },
  { id: 'quick-sort', label: 'Quick Sort (Lomuto)' },
  { id: 'insertion-sort', label: 'Insertion Sort' },
  { id: 'bubble-sort', label: 'Bubble Sort' },
  { id: 'selection-sort', label: 'Selection Sort' },
]

export default function CompareSortWorkspace() {
  const [selectedIds, setSelectedIds] = useState<ComparisonSortId[]>(['merge-sort', 'quick-sort', 'insertion-sort', 'bubble-sort'])
  const [values, setValues] = useState<ReadonlyArray<number>>(MERGE_SORT_DEFAULT_VALUES)
  const [rawInput, setRawInput] = useState<string>(MERGE_SORT_DEFAULT_VALUES.join(', '))
  const [error, setError] = useState<string | null>(null)
  const [order, setOrder] = useState<SortOrder>('asc')
  const [seed, setSeed] = useState<number>(17)
  const [cursor, setCursor] = useState<number>(0)
  const [isPlaying, setIsPlaying] = useState<boolean>(false)
  const [speed, setSpeed] = useState<number>(2)

  const guide = getBeginnerGuide('compare-sort')

  const runs = useMemo(
    () => selectedIds.map((id) => buildUnifiedSortRun(id, values, order)),
    [selectedIds, values, order],
  )

  const maxSteps = useMemo(() => runs.reduce((acc, run) => Math.max(acc, run.totalSteps), 0), [runs])
  const safeCursor = Math.max(0, Math.min(maxSteps, cursor))

  useEffect(() => {
    if (!isPlaying) return
    if (safeCursor >= maxSteps) {
      setIsPlaying(false)
      return
    }
    const timer = window.setTimeout(() => {
      setCursor((prev) => {
        const next = Math.min(maxSteps, prev + 1)
        if (next >= maxSteps) setIsPlaying(false)
        return next
      })
    }, Math.max(35, Math.round(420 / speed)))
    return () => window.clearTimeout(timer)
  }, [isPlaying, safeCursor, maxSteps, speed])

  const toggleAlgorithm = (id: ComparisonSortId) => {
    setIsPlaying(false)
    setCursor(0)
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        if (prev.length <= 2) return prev
        return prev.filter((item) => item !== id)
      }
      if (prev.length >= 4) return [...prev.slice(1), id]
      return [...prev, id]
    })
  }

  const handleApply = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      const parsed = parseNumberArrayInput(rawInput, MAX_SORT_INPUT_LENGTH)
      if (!parsed.ok) {
        setError(parsed.error)
        return
      }
      setError(null)
      setIsPlaying(false)
      setValues(parsed.value)
      setRawInput(parsed.value.join(', '))
      setCursor(0)
    },
    [rawInput],
  )

  const maxAbs = useMemo(() => Math.max(1, ...values.map((v) => Math.abs(v))), [values])
  const finishedCount = runs.filter((r) => safeCursor >= r.totalSteps).length

  return (
    <div className={styles.mainColumn}>
      <section className={`${styles.panel} ${styles.stageHeader}`} aria-label="Sorting Comparison controls">
        <div className={styles.stageHeaderTop}>
          <div>
            <h2>Side-by-Side Sorting Comparison</h2>
            <p className={styles.stageSubtitle}>
              {guide?.plainSummary ??
                'Compare 2 to 4 sorting engines on identical copies of the same array in lockstep.'}
            </p>
          </div>
          <div className={styles.badgeRow}>
            {guide && <span className={styles.levelPill}>{guide.level}</span>}
            <span className={styles.statusPillLive}>Live · Lockstep</span>
          </div>
        </div>

        <form className={styles.inputForm} onSubmit={handleApply}>
          <div className={styles.presetRow}>
            <span className={styles.presetLabel}>Pick 2–4 sorts:</span>
            {ALL_COMPARE_SORTS.map((item) => {
              const active = selectedIds.includes(item.id)
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`${styles.btnGhost} ${active ? styles.btnGhostActive : ''}`}
                  aria-pressed={active}
                  onClick={() => toggleAlgorithm(item.id)}
                >
                  {active ? '✓ ' : ''}
                  {item.label}
                </button>
              )
            })}
          </div>

          <div className={styles.inputRow}>
            <div className={styles.field}>
              <label htmlFor="compare-input">Shared array input</label>
              <input
                id="compare-input"
                className={styles.textInput}
                value={rawInput}
                onChange={(e) => {
                  setRawInput(e.target.value)
                  setError(null)
                }}
              />
            </div>
            <div className={styles.fieldCompact}>
              <label htmlFor="compare-order">Order</label>
              <select
                id="compare-order"
                className={styles.selectInput}
                value={order}
                onChange={(e) => {
                  setOrder(e.target.value as SortOrder)
                  setCursor(0)
                  setIsPlaying(false)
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
              onClick={() => {
                const nextSeed = seed + 1
                setSeed(nextSeed)
                const arr = generateSeededArray(nextSeed, 10, -10, 80)
                setValues(arr)
                setRawInput(arr.join(', '))
                setCursor(0)
                setIsPlaying(false)
              }}
            >
              <Shuffle size={14} aria-hidden="true" /> Random (seed {seed + 1})
            </button>
          </div>
          {error && (
            <div className={styles.errorNotice} role="alert">
              {error}
            </div>
          )}
        </form>
      </section>

      <section className={`${styles.panel} ${styles.stageCard}`} aria-label="Side-by-side sorting visualizations">
        <StepExplainerBar
          stepLabel={`Step ${safeCursor} / ${maxSteps}`}
          actionLabel={finishedCount === runs.length ? 'All finished' : `${finishedCount}/${runs.length} finished`}
          tone={finishedCount === runs.length ? 'done' : safeCursor === 0 ? 'ready' : 'active'}
          caption={
            safeCursor === 0
              ? `Ready to race ${runs.length} algorithms on ${values.length} numbers. Press Play or Next to step all of them together.`
              : finishedCount === runs.length
                ? `All ${runs.length} sorting algorithms finished! Check the table below to compare total comparisons, writes, and swaps.`
                : `Advancing all ${runs.length} algorithms by 1 trace event at a time — watch which ones finish first.`
          }
          detail={guide?.watchFor}
          isPlaying={isPlaying}
        />

        <div className={styles.compareGrid}>
          {runs.map((run) => {
            const snap = run.getSnapshot(safeCursor)
            const sortedSet = new Set(snap.sortedIndices)
            const writtenSet = new Set(snap.writtenIndices)
            return (
              <article key={run.algorithmId} className={`${styles.panel} ${styles.compareCard}`}>
                <div className={styles.stageHeaderTop}>
                  <div>
                    <h3 style={{ margin: '0 0 2px', fontSize: 15 }}>{run.title}</h3>
                    <span style={{ fontSize: 11, color: 'var(--studio-muted)' }}>
                      {run.timeComplexity} · {run.spaceComplexity} · {run.stable ? 'Stable' : 'Unstable'}
                    </span>
                  </div>
                  <span className={snap.complete ? styles.statusPillLive : styles.statusPillPlanned}>
                    {snap.complete ? `✓ Done (${run.totalSteps})` : `Step ${Math.min(safeCursor, run.totalSteps)}/${run.totalSteps}`}
                  </span>
                </div>

                <div className={styles.miniBars}>
                  {snap.items.map((item, idx) => {
                    const pct = Math.max(12, Math.round((Math.abs(item.value) / maxAbs) * 100))
                    const isCmp = snap.comparedIndices && (snap.comparedIndices[0] === idx || snap.comparedIndices[1] === idx)
                    const isSorted = sortedSet.has(idx)
                    const isWritten = writtenSet.has(idx)
                    const cls = isSorted
                      ? styles.stateSorted
                      : isWritten
                        ? styles.stateWrite
                        : isCmp
                          ? styles.stateCompare
                          : styles.stateActive
                    const mark = isSorted ? '✓' : isWritten ? '✎' : isCmp ? '⇄' : ''
                    return (
                      <div
                        key={`${item.id}-${idx}`}
                        className={styles.miniBarCol}
                        title={`A[${idx}] = ${formatNumberForDisplay(item.value)}`}
                      >
                        <span className={styles.miniBarMark} aria-hidden="true">
                          {mark}
                        </span>
                        <div className={`${styles.miniBarRect} ${cls}`} style={{ height: `${pct}%` }} />
                        <span className={styles.miniBarVal}>{formatNumberForDisplay(item.value)}</span>
                      </div>
                    )
                  })}
                </div>

                <div className={styles.compareMetrics}>
                  <span>
                    Cmp: <strong>{snap.comparisons}</strong>
                  </span>
                  <span>
                    Writes: <strong>{snap.writes}</strong>
                  </span>
                  <span>
                    Swaps: <strong>{snap.swaps}</strong>
                  </span>
                  <span>
                    Aux: <strong>{snap.auxPeakCells}</strong>
                  </span>
                </div>
                <div className={styles.captionInvariant}>{snap.caption}</div>
              </article>
            )
          })}
        </div>

        <div className={styles.legend} aria-label="Visual state key">
          <span className={styles.legendItem}>
            <span className={`${styles.legendSwatch} ${styles.stateActive}`} /> ● Data
          </span>
          <span className={styles.legendItem}>
            <span className={`${styles.legendSwatch} ${styles.stateCompare}`} /> ⇄ Comparing
          </span>
          <span className={styles.legendItem}>
            <span className={`${styles.legendSwatch} ${styles.stateWrite}`} /> ✎ Writing / Swapping
          </span>
          <span className={styles.legendItem}>
            <span className={`${styles.legendSwatch} ${styles.stateSorted}`} /> ✓ Sorted
          </span>
        </div>
      </section>

      <PlaybackTransport
        cursor={safeCursor}
        totalSteps={maxSteps}
        isPlaying={isPlaying}
        speed={speed}
        onSpeedChange={setSpeed}
        onCursorChange={(c) => {
          setIsPlaying(false)
          setCursor(c)
        }}
        onTogglePlay={() => {
          if (isPlaying) {
            setIsPlaying(false)
          } else {
            if (safeCursor >= maxSteps) setCursor(0)
            setIsPlaying(true)
          }
        }}
        onStepBack={() => {
          setIsPlaying(false)
          setCursor((p) => Math.max(0, p - 1))
        }}
        onStepForward={() => {
          setIsPlaying(false)
          setCursor((p) => Math.min(maxSteps, p + 1))
        }}
        onReset={() => {
          setIsPlaying(false)
          setCursor(0)
        }}
        onJumpEnd={() => {
          setIsPlaying(false)
          setCursor(maxSteps)
        }}
      />

      {/* Live Comparison Summary Table */}
      <section className={`${styles.panel} ${styles.stageCard}`} aria-label="Comparison totals table">
        <div className={styles.sectionLabel} style={{ margin: 0 }}>
          <span>Final Operation Totals (n = {values.length})</span>
          <span>Event-derived counts, not browser wall-clock time</span>
        </div>
        <div className={styles.scrollRegion}>
          <table className={styles.dataTable}>
            <thead>
              <tr>
                <th>Algorithm</th>
                <th>Complexity</th>
                <th>Stable</th>
                <th>Events</th>
                <th>Comparisons</th>
                <th>Writes</th>
                <th>Swaps</th>
                <th>Peak Aux</th>
              </tr>
            </thead>
            <tbody>
              {runs.map((run) => {
                const end = run.getSnapshot(run.totalSteps)
                return (
                  <tr key={`row-${run.algorithmId}`}>
                    <td>
                      <strong>{run.title}</strong>
                    </td>
                    <td>{run.timeComplexity}</td>
                    <td>{run.stable ? 'Yes' : 'No'}</td>
                    <td>{run.totalSteps}</td>
                    <td>{end.comparisons}</td>
                    <td>{end.writes}</td>
                    <td>{end.swaps}</td>
                    <td>{end.auxPeakCells}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
