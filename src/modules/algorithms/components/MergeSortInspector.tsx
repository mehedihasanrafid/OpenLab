import { useState } from 'react'
import type { MergeSortState, SortOrder } from '../engine/types'
import { MERGE_SORT_CODE } from '../families/sorting/mergeSort'
import { getBeginnerGuide } from '../registry/beginnerGuides'
import styles from '../styles/AlgorithmStudio.module.css'

type InspectorTab = 'code' | 'vars' | 'metrics'

interface MergeSortInspectorProps {
  state: MergeSortState
  order: SortOrder
}

export default function MergeSortInspector({ state, order }: MergeSortInspectorProps) {
  const [tab, setTab] = useState<InspectorTab>('code')
  const activeLines = new Set(state.activeCodeLineIds)
  const topFrame = state.callStack[state.callStack.length - 1] ?? null
  const guide = getBeginnerGuide('merge-sort')

  return (
    <aside className={`${styles.panel} ${styles.inspector}`} aria-label="Algorithm inspector">
      <div className={styles.tabBar} role="tablist" aria-label="Inspector sections">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'code'}
          className={`${styles.tabBtn} ${tab === 'code' ? styles.tabBtnActive : ''}`}
          onClick={() => setTab('code')}
        >
          Code
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'vars'}
          className={`${styles.tabBtn} ${tab === 'vars' ? styles.tabBtnActive : ''}`}
          onClick={() => setTab('vars')}
        >
          Vars &amp; Stack
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'metrics'}
          className={`${styles.tabBtn} ${tab === 'metrics' ? styles.tabBtnActive : ''}`}
          onClick={() => setTab('metrics')}
        >
          Learn &amp; Stats
        </button>
      </div>

      {tab === 'code' && (
        <>
          <ol className={styles.codeList} aria-label="Merge Sort pseudocode">
            {MERGE_SORT_CODE.map((line, index) => {
              const isActive = activeLines.has(line.id)
              return (
                <li
                  key={line.id}
                  className={`${styles.codeLine} ${isActive ? styles.codeLineActive : ''}`}
                  aria-current={isActive ? 'step' : undefined}
                >
                  <span className={styles.codeMarker} aria-hidden="true">
                    {isActive ? '►' : ''}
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
              <span className={styles.metricValue}>{state.counters.comparisons}</span>
            </div>
            <div className={styles.metricCard}>
              <span className={styles.metricLabel}>Main Writes</span>
              <span className={styles.metricValue}>{state.counters.writes}</span>
            </div>
            <div className={styles.metricCard}>
              <span className={styles.metricLabel}>Aux Writes</span>
              <span className={styles.metricValue}>{state.counters.auxWrites}</span>
            </div>
            <div className={styles.metricCard}>
              <span className={styles.metricLabel}>Call Depth</span>
              <span className={styles.metricValue}>{state.callStack.length}</span>
            </div>
          </div>

          {state.verification && (
            <div className={styles.verifyBanner}>
              <strong>✓ Verified Result:</strong>{' '}
              {state.verification.sorted ? 'Sorted' : 'Order FAIL'} ·{' '}
              {state.verification.permutationPreserved ? 'All items kept' : 'Permutation FAIL'} ·{' '}
              {state.verification.stabilityPreserved ? 'Stable' : 'Stability FAIL'}
            </div>
          )}
        </>
      )}

      {tab === 'vars' && (
        <>
          <div className={styles.varGrid}>
            <div className={styles.varCell}>
              <span className={styles.varName}>phase</span>
              <span className={styles.varVal}>{state.phase}</span>
            </div>
            <div className={styles.varCell}>
              <span className={styles.varName}>order</span>
              <span className={styles.varVal}>{order === 'asc' ? 'ascending' : 'descending'}</span>
            </div>
            <div className={styles.varCell}>
              <span className={styles.varName}>[lo, hi)</span>
              <span className={styles.varVal}>
                {state.activeRange ? `[${state.activeRange[0]}, ${state.activeRange[1]})` : '—'}
              </span>
            </div>
            <div className={styles.varCell}>
              <span className={styles.varName}>mid</span>
              <span className={styles.varVal}>{state.splitMid !== null ? state.splitMid : '—'}</span>
            </div>
            <div className={styles.varCell}>
              <span className={styles.varName}>i (left head)</span>
              <span className={styles.varVal}>{state.mergeBuffer ? state.mergeBuffer.i : '—'}</span>
            </div>
            <div className={styles.varCell}>
              <span className={styles.varName}>j (right head)</span>
              <span className={styles.varVal}>{state.mergeBuffer ? state.mergeBuffer.j : '—'}</span>
            </div>
            <div className={styles.varCell}>
              <span className={styles.varName}>k (aux write)</span>
              <span className={styles.varVal}>{state.mergeBuffer ? state.mergeBuffer.k : '—'}</span>
            </div>
            <div className={styles.varCell}>
              <span className={styles.varName}>active frame</span>
              <span className={styles.varVal}>{topFrame ? `d=${topFrame.depth}` : 'none'}</span>
            </div>
          </div>

          <div>
            <div className={styles.sectionLabel}>
              <span>Call Stack (top first)</span>
              <span>{state.callStack.length} active</span>
            </div>
            {state.callStack.length === 0 ? (
              <div className={styles.infoBlock}>Call stack is empty.</div>
            ) : (
              <div className={styles.stackList}>
                {[...state.callStack].reverse().map((frame, idx) => (
                  <div
                    key={frame.frameId}
                    className={`${styles.stackFrame} ${idx === 0 ? styles.stackFrameTop : ''}`}
                  >
                    <span>
                      mergeSort({frame.lo}, {frame.hi})
                    </span>
                    <span>
                      {frame.mid !== null ? `m=${frame.mid} · ` : ''}
                      {frame.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {state.verification && (
            <div className={styles.verifyBanner}>
              <strong>✓ Final Verification Oracle:</strong>{' '}
              {state.verification.sorted ? 'Monotonic order PASS' : 'Order FAIL'} ·{' '}
              {state.verification.permutationPreserved ? 'ID permutation PASS' : 'Permutation FAIL'} ·{' '}
              {state.verification.stabilityPreserved ? 'Equal-key stability PASS' : 'Stability FAIL'}
            </div>
          )}
        </>
      )}

      {tab === 'metrics' && (
        <>
          {guide && (
            <div className={styles.infoBlock}>
              <strong>Big Idea</strong>
              <br />
              {guide.bigIdea}
              <br />
              <strong>What to Watch:</strong> {guide.watchFor}
            </div>
          )}

          <div className={styles.metricGrid}>
            <div className={styles.metricCard}>
              <span className={styles.metricLabel}>Comparisons</span>
              <span className={styles.metricValue}>{state.counters.comparisons}</span>
            </div>
            <div className={styles.metricCard}>
              <span className={styles.metricLabel}>Logical Reads</span>
              <span className={styles.metricValue}>{state.counters.reads}</span>
            </div>
            <div className={styles.metricCard}>
              <span className={styles.metricLabel}>Main Writes</span>
              <span className={styles.metricValue}>{state.counters.writes}</span>
            </div>
            <div className={styles.metricCard}>
              <span className={styles.metricLabel}>Aux Writes</span>
              <span className={styles.metricValue}>{state.counters.auxWrites}</span>
            </div>
            <div className={styles.metricCard}>
              <span className={styles.metricLabel}>Max Stack Depth</span>
              <span className={styles.metricValue}>{state.counters.maxCallDepth}</span>
            </div>
            <div className={styles.metricCard}>
              <span className={styles.metricLabel}>Peak Aux Cells</span>
              <span className={styles.metricValue}>{state.counters.auxPeakCells}</span>
            </div>
          </div>

          <div className={styles.infoBlock}>
            <strong>Complexity &amp; Contract</strong>
            <br />
            Time: <strong>Θ(n log n)</strong> best, average, and worst case.
            <br />
            Extra space: <strong>O(n)</strong> merge buffer + <strong>O(log n)</strong> recursion stack.
            <br />
            Stability: <strong>Stable</strong> (left run wins on equal keys).
          </div>
        </>
      )}
    </aside>
  )
}
