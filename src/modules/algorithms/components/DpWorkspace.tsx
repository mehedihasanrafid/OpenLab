import { useEffect, useMemo, useState } from 'react'
import {
  DEFAULT_KNAPSACK_ITEMS,
  generateFibDpTrace,
  generateKnapsackTrace,
} from '../families/dp/dpEngines'
import { getBeginnerGuide } from '../registry/beginnerGuides'
import PlaybackTransport from './PlaybackTransport'
import StepExplainerBar from './StepExplainerBar'
import styles from '../styles/AlgorithmStudio.module.css'

export type DpToolId = 'fibonacci-dp' | 'knapsack-01'

interface DpWorkspaceProps {
  toolId: DpToolId
}

export default function DpWorkspace({ toolId }: DpWorkspaceProps) {
  const [fibN, setFibN] = useState(8)
  const [knapCap, setKnapCap] = useState(7)

  const [cursor, setCursor] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [speed, setSpeed] = useState(1)

  const guide = getBeginnerGuide(toolId)

  useEffect(() => {
    setCursor(0)
    setIsPlaying(false)
  }, [toolId, fibN, knapCap])

  const fibTrace = useMemo(() => generateFibDpTrace(fibN), [fibN])
  const knapTrace = useMemo(() => generateKnapsackTrace(DEFAULT_KNAPSACK_ITEMS, knapCap), [knapCap])

  const totalSteps =
    toolId === 'fibonacci-dp'
      ? Math.max(0, fibTrace.snapshots.length - 1)
      : Math.max(0, knapTrace.snapshots.length - 1)
  const safeCursor = Math.max(0, Math.min(totalSteps, cursor))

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
    }, Math.max(45, Math.round(550 / speed)))
    return () => window.clearTimeout(timer)
  }, [isPlaying, safeCursor, totalSteps, speed])

  if (toolId === 'fibonacci-dp') {
    const snap = fibTrace.snapshots[safeCursor]
    const activeLines = new Set(snap.activeCodeLineIds)
    const depSet = new Set(snap.dependencyIndices)
    const isDone = safeCursor >= totalSteps
    return (
      <div className={styles.splitGrid}>
        <div className={styles.mainColumn}>
          <section className={`${styles.panel} ${styles.stageHeader}`} aria-label="Fibonacci DP controls">
            <div className={styles.stageHeaderTop}>
              <div>
                <h2>Fibonacci Dynamic Programming (Tabulation)</h2>
                <p className={styles.stageSubtitle}>
                  {guide?.plainSummary ??
                    'Bottom-up DP fills each subproblem once in O(n) time instead of recomputing overlapping subproblems.'}
                </p>
              </div>
              <div className={styles.badgeRow}>
                {guide && <span className={styles.levelPill}>{guide.level}</span>}
                <span className={styles.metaTag}>O(n) time</span>
                <span className={styles.metaTag}>O(n) table</span>
              </div>
            </div>

            {guide && (
              <div className={styles.watchTip}>
                <span className={styles.watchTipLabel}>Watch for</span>
                <span>{guide.watchFor}</span>
              </div>
            )}

            <div className={styles.inputRow} style={{ paddingTop: 9, borderTop: '1px solid var(--studio-border)' }}>
              <div className={styles.fieldCompact}>
                <label htmlFor="fib-n">Compute F(n) (0..18)</label>
                <input
                  id="fib-n"
                  type="number"
                  min={0}
                  max={18}
                  className={styles.seedInput}
                  value={fibN}
                  onChange={(e) => setFibN(Math.max(0, Math.min(18, Number(e.target.value) || 0)))}
                />
              </div>
              <div className={styles.infoBlock} style={{ flex: 1 }}>
                DP fills <strong>{fibN + 1}</strong> table cells vs{' '}
                <strong>{snap.naiveCallEstimate.toLocaleString()}</strong> calls in naive recursion.
              </div>
            </div>
          </section>

          <section className={`${styles.panel} ${styles.stageCard}`} aria-label="Fibonacci DP visualization">
            <StepExplainerBar
              stepLabel={`Step ${safeCursor} / ${totalSteps}`}
              actionLabel={safeCursor === 0 ? 'Ready' : isDone ? 'Table complete' : 'Filling cell'}
              tone={safeCursor === 0 ? 'ready' : isDone ? 'done' : 'write'}
              caption={snap.caption}
              detail={`Formula: ${snap.recurrence}`}
              isPlaying={isPlaying}
            />

            <div className={styles.scrollRegion}>
              <div className={styles.cellRow}>
                {snap.table.map((val, idx) => {
                  const isActive = snap.activeIndex === idx
                  const isDep = depSet.has(idx)
                  const cls = isActive
                    ? styles.stateWrite
                    : isDep
                      ? styles.stateCompare
                      : val !== null
                        ? styles.stateSorted
                        : styles.auxCellEmpty
                  return (
                    <div key={`fib-${idx}`} className={`${styles.arrayCell} ${cls}`}>
                      <div className={styles.cellPointers}>
                        {isActive && <span className={`${styles.tagChip} ${styles.tagWrite}`}>✎ SET</span>}
                        {isDep && <span className={`${styles.tagChip} ${styles.tagCompare}`}>⇄ DEP</span>}
                        {!isActive && !isDep && val !== null && (
                          <span className={`${styles.tagChip} ${styles.tagSorted}`}>✓</span>
                        )}
                      </div>
                      <span className={styles.cellVal}>{val !== null ? val : '—'}</span>
                      <span className={styles.cellIdx}>dp[{idx}]</span>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className={styles.legend} aria-label="Visual state key">
              <span className={styles.legendItem}>
                <span className={`${styles.legendSwatch} ${styles.stateCompare}`} /> ⇄ DEP Prior cells read
              </span>
              <span className={styles.legendItem}>
                <span className={`${styles.legendSwatch} ${styles.stateWrite}`} /> ✎ SET Cell being filled
              </span>
              <span className={styles.legendItem}>
                <span className={`${styles.legendSwatch} ${styles.stateSorted}`} /> ✓ Saved subproblem
              </span>
              <span className={styles.legendItem}>
                <span className={`${styles.legendSwatch} ${styles.auxCellEmpty}`} /> — Not yet computed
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
        </div>

        <aside className={`${styles.panel} ${styles.inspector}`} aria-label="Fibonacci pseudocode">
          <div className={styles.sectionLabel} style={{ margin: 0 }}>
            <span>Pseudocode</span>
          </div>
          <ol className={styles.codeList}>
            {fibTrace.code.map((line, index) => {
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
          {guide && (
            <div className={styles.infoBlock}>
              <strong>Big Idea</strong>
              <br />
              {guide.bigIdea}
            </div>
          )}
        </aside>
      </div>
    )
  }

  // 0/1 Knapsack
  const snap = knapTrace.snapshots[safeCursor]
  const activeLines = new Set(snap.activeCodeLineIds)
  const depKeys = new Set(snap.dependencyCells.map(([r, c]) => `${r}:${c}`))
  const traceKeys = new Set(snap.tracebackCells.map(([r, c]) => `${r}:${c}`))
  const isDone = safeCursor >= totalSteps

  return (
    <div className={styles.splitGrid}>
      <div className={styles.mainColumn}>
        <section className={`${styles.panel} ${styles.stageHeader}`} aria-label="0/1 Knapsack controls">
          <div className={styles.stageHeaderTop}>
            <div>
              <h2>0/1 Knapsack (2D DP Table + Traceback)</h2>
              <p className={styles.stageSubtitle}>
                {guide?.plainSummary ??
                  'Pseudo-polynomial O(n · W) dynamic programming evaluating exclude vs include choices and reconstructing the optimal subset.'}
              </p>
            </div>
            <div className={styles.badgeRow}>
              {guide && <span className={styles.levelPill}>{guide.level}</span>}
              <span className={styles.metaTag}>O(n · W)</span>
            </div>
          </div>

          {guide && (
            <div className={styles.watchTip}>
              <span className={styles.watchTipLabel}>Watch for</span>
              <span>{guide.watchFor}</span>
            </div>
          )}

          <div className={styles.inputRow} style={{ paddingTop: 9, borderTop: '1px solid var(--studio-border)' }}>
            <div className={styles.fieldCompact}>
              <label htmlFor="knap-cap">Bag Capacity W</label>
              <select
                id="knap-cap"
                className={styles.selectInput}
                value={knapCap}
                onChange={(e) => setKnapCap(Number(e.target.value))}
              >
                {[3, 5, 7, 8, 10].map((w) => (
                  <option key={w} value={w}>
                    {w}
                  </option>
                ))}
              </select>
            </div>
            <div className={styles.infoBlock} style={{ flex: 1 }}>
              Items: {DEFAULT_KNAPSACK_ITEMS.map((it) => `${it.name}(w=${it.weight},v=${it.value})`).join(' · ')}
            </div>
          </div>
        </section>

        <section className={`${styles.panel} ${styles.stageCard}`} aria-label="0/1 Knapsack DP table">
          <StepExplainerBar
            stepLabel={`Step ${safeCursor} / ${totalSteps}`}
            actionLabel={
              safeCursor === 0
                ? 'Ready'
                : traceKeys.size > 0 || isDone
                  ? 'Optimal traceback'
                  : 'Filling cell'
            }
            tone={safeCursor === 0 ? 'ready' : traceKeys.size > 0 || isDone ? 'done' : 'write'}
            caption={snap.caption}
            detail={`Formula: ${snap.recurrence}`}
            isPlaying={isPlaying}
          />

          <div className={styles.scrollRegion}>
            <table className={styles.dataTable}>
              <thead>
                <tr>
                  <th>Item \ Cap w</th>
                  {Array.from({ length: snap.capacity + 1 }, (_, w) => (
                    <th key={`w-${w}`}>w={w}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {snap.matrix.map((row, r) => (
                  <tr key={`row-${r}`}>
                    <td>
                      <strong>
                        {r === 0
                          ? '0 (none)'
                          : `${r}: ${snap.items[r - 1].name} (${snap.items[r - 1].weight}/${snap.items[r - 1].value})`}
                      </strong>
                    </td>
                    {row.map((val, c) => {
                      const key = `${r}:${c}`
                      const isActive = snap.activeCell && snap.activeCell[0] === r && snap.activeCell[1] === c
                      const isTrace = traceKeys.has(key)
                      const isDep = depKeys.has(key)
                      const cls = isTrace
                        ? styles.stateSorted
                        : isActive
                          ? styles.stateWrite
                          : isDep
                            ? styles.stateCompare
                            : ''
                      const glyph = isTrace ? '✓' : isActive ? '✎' : isDep ? '⇄' : ''
                      return (
                        <td
                          key={key}
                          className={cls}
                          style={{ textAlign: 'center', fontWeight: isActive || isTrace ? 800 : 600 }}
                        >
                          <span className={styles.dpCellContent}>
                            {glyph && (
                              <span className={styles.dpCellGlyph} aria-hidden="true">
                                {glyph}
                              </span>
                            )}
                            <span>{val !== null ? val : '·'}</span>
                          </span>
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className={styles.legend} aria-label="Visual state key">
            <span className={styles.legendItem}>
              <span className={`${styles.legendSwatch} ${styles.stateCompare}`} /> ⇄ Candidate cells compared
            </span>
            <span className={styles.legendItem}>
              <span className={`${styles.legendSwatch} ${styles.stateWrite}`} /> ✎ Current cell written
            </span>
            <span className={styles.legendItem}>
              <span className={`${styles.legendSwatch} ${styles.stateSorted}`} /> ✓ Optimal traceback path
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
      </div>

      <aside className={`${styles.panel} ${styles.inspector}`} aria-label="0/1 Knapsack pseudocode">
        <div className={styles.sectionLabel} style={{ margin: 0 }}>
          <span>Pseudocode</span>
        </div>
        <ol className={styles.codeList}>
          {knapTrace.code.map((line, index) => {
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
        {guide && (
          <div className={styles.infoBlock}>
            <strong>Big Idea</strong>
            <br />
            {guide.bigIdea}
          </div>
        )}
      </aside>
    </div>
  )
}
