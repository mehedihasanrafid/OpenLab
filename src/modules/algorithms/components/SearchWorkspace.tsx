import { useCallback, useEffect, useMemo, useState } from 'react'
import { ArrowUpDown } from 'lucide-react'
import { formatNumberForDisplay, MAX_SORT_INPUT_LENGTH, parseNumberArrayInput } from '../engine/prng'
import {
  generateSearchTrace,
  isSortedAscending,
  type SearchAlgorithmId,
  type SearchSnapshot,
} from '../families/searching/searchEngines'
import { getBeginnerGuide } from '../registry/beginnerGuides'
import PlaybackTransport from './PlaybackTransport'
import StepExplainerBar, { type StepTone } from './StepExplainerBar'
import styles from '../styles/AlgorithmStudio.module.css'

interface SearchWorkspaceProps {
  algorithmId: SearchAlgorithmId
}

const DEFAULT_SEARCH_ARRAYS: Record<SearchAlgorithmId, { values: number[]; target: number }> = {
  'linear-search': { values: [14, 7, 23, 7, 42, 9, 18], target: 7 },
  'binary-search': { values: [2, 5, 8, 12, 16, 23, 38, 56, 72], target: 23 },
  'lower-bound': { values: [1, 2, 2, 2, 4, 7, 9, 9], target: 2 },
}

function getSearchStepMeta(snap: SearchSnapshot, cursor: number): { label: string; tone: StepTone } {
  if (cursor === 0) return { label: 'Ready to search', tone: 'ready' }
  if (snap.matchedIndices.length > 0) return { label: 'Target found', tone: 'done' }
  if (snap.resultLabel) return { label: 'Search complete', tone: 'done' }
  if (snap.currentIndex !== null) return { label: 'Checking cell', tone: 'compare' }
  return { label: 'Narrowing range', tone: 'active' }
}

export default function SearchWorkspace({ algorithmId }: SearchWorkspaceProps) {
  const preset = DEFAULT_SEARCH_ARRAYS[algorithmId]
  const [values, setValues] = useState<ReadonlyArray<number>>(preset.values)
  const [rawArray, setRawArray] = useState<string>(preset.values.join(', '))
  const [target, setTarget] = useState<number>(preset.target)
  const [rawTarget, setRawTarget] = useState<string>(String(preset.target))
  const [error, setError] = useState<string | null>(null)
  const [sortedCopyNotice, setSortedCopyNotice] = useState<boolean>(false)

  const [cursor, setCursor] = useState<number>(0)
  const [isPlaying, setIsPlaying] = useState<boolean>(false)
  const [speed, setSpeed] = useState<number>(1)

  const guide = getBeginnerGuide(algorithmId)

  useEffect(() => {
    const next = DEFAULT_SEARCH_ARRAYS[algorithmId]
    setValues(next.values)
    setRawArray(next.values.join(', '))
    setTarget(next.target)
    setRawTarget(String(next.target))
    setError(null)
    setSortedCopyNotice(false)
    setCursor(0)
    setIsPlaying(false)
  }, [algorithmId])

  const requiresSorted = algorithmId !== 'linear-search'
  const sortedValid = !requiresSorted || isSortedAscending(values)

  const trace = useMemo(
    () => (sortedValid ? generateSearchTrace(algorithmId, values, target) : null),
    [algorithmId, values, target, sortedValid],
  )

  const totalSteps = trace ? Math.max(0, trace.snapshots.length - 1) : 0
  const safeCursor = Math.max(0, Math.min(totalSteps, cursor))
  const snap = trace ? trace.snapshots[safeCursor] : null

  useEffect(() => {
    if (!isPlaying || !trace) return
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
    }, Math.max(50, Math.round(700 / speed)))
    return () => window.clearTimeout(timer)
  }, [isPlaying, trace, safeCursor, totalSteps, speed])

  const handleApply = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      const parsedArr = parseNumberArrayInput(rawArray, MAX_SORT_INPUT_LENGTH)
      if (!parsedArr.ok) {
        setError(parsedArr.error)
        return
      }
      const trimmedTarget = rawTarget.trim()
      if (!/^[+-]?(\d+(\.\d+)?|\.\d+)$/.test(trimmedTarget)) {
        setError('Target must be a finite number.')
        return
      }
      setError(null)
      setSortedCopyNotice(false)
      setValues(parsedArr.value)
      setRawArray(parsedArr.value.join(', '))
      setTarget(Number(trimmedTarget))
      setCursor(0)
      setIsPlaying(false)
    },
    [rawArray, rawTarget],
  )

  const handleSortCopy = () => {
    const sorted = [...values].sort((a, b) => a - b)
    setValues(sorted)
    setRawArray(sorted.join(', '))
    setSortedCopyNotice(true)
    setCursor(0)
    setIsPlaying(false)
  }

  const discardedSet = useMemo(() => new Set(snap?.discardedIndices ?? []), [snap])
  const matchedSet = useMemo(() => new Set(snap?.matchedIndices ?? []), [snap])
  const activeLines = useMemo(() => new Set(snap?.activeCodeLineIds ?? []), [snap])
  const stepMeta = snap ? getSearchStepMeta(snap, safeCursor) : null

  return (
    <div className={styles.splitGrid}>
      <div className={styles.mainColumn}>
        <section className={`${styles.panel} ${styles.stageHeader}`} aria-label="Search controls">
          <div className={styles.stageHeaderTop}>
            <div>
              <h2>
                {algorithmId === 'linear-search'
                  ? 'Linear Search'
                  : algorithmId === 'binary-search'
                    ? 'Binary Search'
                    : 'Lower & Upper Bound'}
              </h2>
              <p className={styles.stageSubtitle}>
                {guide?.plainSummary ??
                  (requiresSorted
                    ? 'Requires ascending sorted input. Unsorted arrays are explicitly rejected rather than silently reordered.'
                    : 'Works on any array order and returns the first matching index.')}
              </p>
            </div>
            <div className={styles.badgeRow}>
              {guide && <span className={styles.levelPill}>{guide.level}</span>}
              <span className={styles.metaTag}>{requiresSorted ? 'O(log n)' : 'O(n)'}</span>
              <span className={styles.metaTag}>O(1) space</span>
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
                <label htmlFor="search-array">Array values {requiresSorted ? '(must be ascending)' : '(any order)'}</label>
                <input
                  id="search-array"
                  className={styles.textInput}
                  value={rawArray}
                  onChange={(e) => {
                    setRawArray(e.target.value)
                    setError(null)
                  }}
                />
              </div>
              <div className={styles.fieldCompact}>
                <label htmlFor="search-target">Target</label>
                <input
                  id="search-target"
                  className={styles.seedInput}
                  value={rawTarget}
                  onChange={(e) => {
                    setRawTarget(e.target.value)
                    setError(null)
                  }}
                />
              </div>
              <button type="submit" className={styles.btnPrimary}>
                Run Search
              </button>
            </div>

            {error && (
              <div className={styles.errorNotice} role="alert">
                {error}
              </div>
            )}

            {!sortedValid && (
              <div
                className={styles.errorNotice}
                role="alert"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}
              >
                <span>
                  Input is not sorted ascending. Binary search needs sorted data (we will not silently reorder your input).
                </span>
                <button type="button" className={styles.btnSecondary} onClick={handleSortCopy}>
                  <ArrowUpDown size={14} aria-hidden="true" /> Sort Copy Ascending
                </button>
              </div>
            )}

            {sortedCopyNotice && (
              <div className={styles.pendingNotice} role="status">
                Running on an explicit sorted copy — returned indices refer to this sorted copy, not your original order.
              </div>
            )}
          </form>
        </section>

        {snap && stepMeta && (
          <>
            <section className={`${styles.panel} ${styles.stageCard}`} aria-label="Search visualization stage">
              <StepExplainerBar
                stepLabel={`Step ${safeCursor} / ${totalSteps}`}
                actionLabel={stepMeta.label}
                tone={stepMeta.tone}
                caption={snap.caption}
                detail={`Why: ${snap.invariant}`}
                isPlaying={isPlaying}
              />

              <div className={styles.scrollRegion}>
                <div className={styles.cellRow}>
                  {snap.values.map((val, idx) => {
                    const isMatch = matchedSet.has(idx)
                    const isCurr = snap.currentIndex === idx
                    const isDiscarded = discardedSet.has(idx)
                    const cls = isMatch
                      ? styles.stateSorted
                      : isCurr
                        ? styles.stateCompare
                        : !isDiscarded
                          ? styles.stateActive
                          : ''
                    return (
                      <div key={`s-${idx}`} className={`${styles.arrayCell} ${cls} ${isDiscarded ? styles.arrayCellDim : ''}`}>
                        <div className={styles.cellPointers}>
                          {snap.lo === idx && <span className={`${styles.tagChip} ${styles.tagPointer}`}>lo</span>}
                          {snap.mid === idx && <span className={`${styles.tagChip} ${styles.tagCompare}`}>⇄ mid</span>}
                          {snap.hi === idx && <span className={`${styles.tagChip} ${styles.tagAux}`}>hi</span>}
                          {isCurr && snap.mid !== idx && !isMatch && (
                            <span className={`${styles.tagChip} ${styles.tagCompare}`}>⇄ CMP</span>
                          )}
                          {isMatch && <span className={`${styles.tagChip} ${styles.tagSorted}`}>✓ HIT</span>}
                          {isDiscarded && <span className={styles.tagChip}>× OUT</span>}
                        </div>
                        <span className={styles.cellVal}>{formatNumberForDisplay(val)}</span>
                        <span className={styles.cellIdx}>A[{idx}]</span>
                      </div>
                    )
                  })}
                </div>
              </div>

              {snap.resultLabel && (
                <div className={styles.verifyBanner}>
                  <strong>✓ Result:</strong> {snap.resultLabel} · Comparisons: {snap.comparisons}
                </div>
              )}

              <div className={styles.legend} aria-label="Visual state key">
                <span className={styles.legendItem}>
                  <span className={`${styles.legendSwatch} ${styles.stateActive}`} /> ● Active search range
                </span>
                <span className={styles.legendItem}>
                  <span className={`${styles.legendSwatch} ${styles.stateCompare}`} /> ⇄ CMP / mid Checking
                </span>
                <span className={styles.legendItem}>
                  <span className={`${styles.legendSwatch} ${styles.stateSorted}`} /> ✓ HIT Match found
                </span>
                <span className={styles.legendItem}>
                  <span className={`${styles.legendSwatch} ${styles.auxCellEmpty}`} /> × OUT Eliminated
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
              onTogglePlay={() => {
                if (isPlaying) setIsPlaying(false)
                else {
                  if (safeCursor >= totalSteps) setCursor(0)
                  setIsPlaying(true)
                }
              }}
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
            />
          </>
        )}
      </div>

      {trace && snap && (
        <aside className={`${styles.panel} ${styles.inspector}`} aria-label="Search inspector">
          <div className={styles.sectionLabel} style={{ margin: 0 }}>
            <span>Pseudocode</span>
            <span>Comparisons: {snap.comparisons}</span>
          </div>
          <ol className={styles.codeList}>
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

          <div className={styles.varGrid}>
            {Object.entries(snap.variables).map(([k, v]) => (
              <div key={k} className={styles.varCell}>
                <span className={styles.varName}>{k}</span>
                <span className={styles.varVal}>{v}</span>
              </div>
            ))}
          </div>

          {guide && (
            <div className={styles.infoBlock}>
              <strong>Big Idea</strong>
              <br />
              {guide.bigIdea}
            </div>
          )}
        </aside>
      )}
    </div>
  )
}
