import { useMemo, useState } from 'react'
import { getBeginnerGuide } from '../registry/beginnerGuides'
import styles from '../styles/AlgorithmStudio.module.css'

interface CurveSpec {
  readonly id: string
  readonly label: string
  readonly colorVar: string
  readonly dash?: string
  readonly styleName: string
  readonly fn: (n: number) => number
}

const CURVES: ReadonlyArray<CurveSpec> = [
  { id: 'const', label: 'O(1)', colorVar: 'var(--algo-sorted-border)', dash: undefined, styleName: 'solid', fn: () => 1 },
  {
    id: 'log',
    label: 'O(log₂ n)',
    colorVar: 'var(--algo-aux-border)',
    dash: '8 4',
    styleName: 'long dash',
    fn: (n) => Math.log2(Math.max(1, n)),
  },
  { id: 'linear', label: 'O(n)', colorVar: 'var(--algo-active-border)', dash: '4 3', styleName: 'short dash', fn: (n) => n },
  {
    id: 'nlogn',
    label: 'O(n log₂ n)',
    colorVar: 'var(--algo-write-border)',
    dash: '10 3 2 3',
    styleName: 'dash-dot',
    fn: (n) => n * Math.log2(Math.max(1, n)),
  },
  {
    id: 'quad',
    label: 'O(n²)',
    colorVar: 'var(--algo-compare-border)',
    dash: '2 3',
    styleName: 'dotted',
    fn: (n) => n * n,
  },
  {
    id: 'exp',
    label: 'O(2ⁿ)',
    colorVar: 'var(--algo-error-border)',
    dash: undefined,
    styleName: 'thick solid',
    fn: (n) => Math.pow(2, n),
  },
]

export default function ComplexityWorkspace() {
  const [maxN, setMaxN] = useState(14)
  const [logScale, setLogScale] = useState(true)
  const guide = getBeginnerGuide('complexity')

  const W = 660
  const H = 285
  const padL = 52
  const padR = 76
  const padT = 18
  const padB = 34
  const plotW = W - padL - padR
  const plotH = H - padT - padB

  const maxY = useMemo(() => {
    const raw = Math.pow(2, maxN)
    return logScale ? Math.log10(raw + 1) : Math.min(raw, maxN * maxN * 2)
  }, [maxN, logScale])

  const projectY = (val: number) => {
    const transformed = logScale ? Math.log10(Math.max(0, val) + 1) : Math.min(val, maxY)
    const ratio = maxY > 0 ? Math.min(1, transformed / maxY) : 0
    return padT + plotH * (1 - ratio)
  }

  const projectX = (n: number) => padL + ((n - 1) / Math.max(1, maxN - 1)) * plotW

  return (
    <div className={styles.mainColumn}>
      <section className={`${styles.panel} ${styles.stageHeader}`} aria-label="Complexity explorer controls">
        <div className={styles.stageHeaderTop}>
          <div>
            <h2>Asymptotic Complexity Growth Explorer</h2>
            <p className={styles.stageSubtitle}>
              {guide?.plainSummary ??
                'Normalized theoretical operation growth curves (not measured browser hardware runtimes).'}
            </p>
          </div>
          <div className={styles.badgeRow}>
            {guide && <span className={styles.levelPill}>{guide.level}</span>}
            <span className={styles.statusPillLive}>Live · Analysis</span>
          </div>
        </div>

        {guide && (
          <div className={styles.watchTip}>
            <span className={styles.watchTipLabel}>Watch for</span>
            <span>{guide.watchFor}</span>
          </div>
        )}

        <div className={styles.inputRow} style={{ paddingTop: 9, borderTop: '1px solid var(--studio-border)' }}>
          <div className={styles.field}>
            <label htmlFor="comp-n">Input size range n = 1 .. {maxN}</label>
            <input
              id="comp-n"
              type="range"
              className={styles.scrubber}
              min={6}
              max={20}
              value={maxN}
              onChange={(e) => setMaxN(Number(e.target.value))}
            />
          </div>
          <label className={styles.toggleLabel}>
            <input type="checkbox" checked={logScale} onChange={(e) => setLogScale(e.target.checked)} />
            Log₁₀ Y-axis scale (prevents 2ⁿ clipping)
          </label>
        </div>
      </section>

      <section className={`${styles.panel} ${styles.stageCard}`} aria-label="Complexity curves and table">
        <div className={styles.scrollRegion}>
          <svg viewBox={`0 0 ${W} ${H}`} className={styles.svgCanvas} role="img" aria-label="Asymptotic complexity growth curves">
            {/* Axes */}
            <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="var(--studio-border-strong)" strokeWidth={1.5} />
            <line
              x1={padL}
              y1={padT + plotH}
              x2={padL + plotW}
              y2={padT + plotH}
              stroke="var(--studio-border-strong)"
              strokeWidth={1.5}
            />
            <text x={padL + plotW / 2} y={H - 8} textAnchor="middle" fill="var(--studio-muted)" fontSize={11} fontWeight={700}>
              Input size n (1 .. {maxN})
            </text>
            <text
              x={14}
              y={padT + plotH / 2}
              transform={`rotate(-90 14 ${padT + plotH / 2})`}
              textAnchor="middle"
              fill="var(--studio-muted)"
              fontSize={11}
              fontWeight={700}
            >
              {logScale ? 'log₁₀(ops + 1)' : 'Normalized ops (clamped)'}
            </text>

            {CURVES.map((curve) => {
              const pts: string[] = []
              for (let n = 1; n <= maxN; n += 1) {
                pts.push(`${projectX(n).toFixed(1)},${projectY(curve.fn(n)).toFixed(1)}`)
              }
              const endY = projectY(curve.fn(maxN))
              return (
                <g key={curve.id}>
                  <polyline
                    fill="none"
                    stroke={curve.colorVar}
                    strokeWidth={curve.id === 'exp' ? 3.2 : 2.4}
                    strokeDasharray={curve.dash}
                    points={pts.join(' ')}
                  />
                  <text
                    x={padL + plotW + 6}
                    y={Math.max(padT + 10, Math.min(padT + plotH, endY + 4))}
                    fill="var(--studio-text)"
                    fontSize={10.5}
                    fontWeight={800}
                  >
                    {curve.label}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>

        <div className={styles.legend} aria-label="Growth curve key">
          {CURVES.map((c) => (
            <span key={c.id} className={styles.legendItem}>
              <svg width="24" height="10" aria-hidden="true">
                <line
                  x1="1"
                  y1="5"
                  x2="23"
                  y2="5"
                  stroke={c.colorVar}
                  strokeWidth={c.id === 'exp' ? 3.2 : 2.4}
                  strokeDasharray={c.dash}
                />
              </svg>
              {c.label} ({c.styleName})
            </span>
          ))}
        </div>

        <div className={styles.scrollRegion}>
          <table className={styles.dataTable}>
            <thead>
              <tr>
                <th>Class</th>
                <th>n = 4</th>
                <th>n = 8</th>
                <th>n = {maxN}</th>
                <th>Example in OL-06</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>O(1)</strong>
                </td>
                <td>1</td>
                <td>1</td>
                <td>1</td>
                <td>Stack push/pop, Circular Queue enqueue/dequeue</td>
              </tr>
              <tr>
                <td>
                  <strong>O(log₂ n)</strong>
                </td>
                <td>2.0</td>
                <td>3.0</td>
                <td>{Math.log2(maxN).toFixed(1)}</td>
                <td>Binary Search, Lower &amp; Upper Bound</td>
              </tr>
              <tr>
                <td>
                  <strong>O(n)</strong>
                </td>
                <td>4</td>
                <td>8</td>
                <td>{maxN}</td>
                <td>Linear Search, Fibonacci DP tabulation</td>
              </tr>
              <tr>
                <td>
                  <strong>O(n log₂ n)</strong>
                </td>
                <td>8.0</td>
                <td>24.0</td>
                <td>{(maxN * Math.log2(maxN)).toFixed(1)}</td>
                <td>Merge Sort, Quick Sort (average)</td>
              </tr>
              <tr>
                <td>
                  <strong>O(n²)</strong>
                </td>
                <td>16</td>
                <td>64</td>
                <td>{(maxN * maxN).toLocaleString()}</td>
                <td>Bubble, Insertion, Selection Sort (worst)</td>
              </tr>
              <tr>
                <td>
                  <strong>O(2ⁿ)</strong>
                </td>
                <td>16</td>
                <td>256</td>
                <td>{Math.pow(2, maxN).toLocaleString()}</td>
                <td>Naive recursive Fibonacci (without memo/DP)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
