import { useEffect, useMemo, useState } from 'react'
import { Plus, RotateCcw, SlidersHorizontal } from 'lucide-react'
import {
  generateGraphTrace,
  GRAPH_PRESETS,
  type GraphAlgorithmId,
  type GraphDefinition,
  type GraphSnapshot,
} from '../families/graphs/graphEngines'
import { getBeginnerGuide } from '../registry/beginnerGuides'
import PlaybackTransport from './PlaybackTransport'
import StepExplainerBar, { type StepTone } from './StepExplainerBar'
import styles from '../styles/AlgorithmStudio.module.css'

interface GraphWorkspaceProps {
  algorithmId: GraphAlgorithmId
}

function getGraphStepMeta(snap: GraphSnapshot, cursor: number, totalSteps: number): { label: string; tone: StepTone } {
  if (cursor === 0) return { label: 'Ready to explore', tone: 'ready' }
  if (cursor >= totalSteps) return { label: 'Traversal complete', tone: 'done' }
  if (snap.activeEdgeId) return { label: 'Checking edge', tone: 'compare' }
  if (snap.activeNodeId) return { label: `Visiting ${snap.activeNodeId}`, tone: 'active' }
  return { label: 'Updating frontier', tone: 'aux' }
}

export default function GraphWorkspace({ algorithmId }: GraphWorkspaceProps) {
  const [graph, setGraph] = useState<GraphDefinition>(GRAPH_PRESETS[0])
  const [startNode, setStartNode] = useState<string>(GRAPH_PRESETS[0].defaultStart)
  const [goalNode, setGoalNode] = useState<string>(
    GRAPH_PRESETS[0].defaultGoal ?? GRAPH_PRESETS[0].nodes[GRAPH_PRESETS[0].nodes.length - 1].id,
  )

  // Keyboard-accessible edge editor
  const [edgeFrom, setEdgeFrom] = useState<string>(GRAPH_PRESETS[0].nodes[0].id)
  const [edgeTo, setEdgeTo] = useState<string>(GRAPH_PRESETS[0].nodes[3].id)
  const [edgeWeight, setEdgeWeight] = useState<string>('2')

  const [cursor, setCursor] = useState<number>(0)
  const [isPlaying, setIsPlaying] = useState<boolean>(false)
  const [speed, setSpeed] = useState<number>(1)

  const guide = getBeginnerGuide(algorithmId)

  useEffect(() => {
    setCursor(0)
    setIsPlaying(false)
  }, [algorithmId])

  const trace = useMemo(
    () => generateGraphTrace(algorithmId, graph, startNode, goalNode),
    [algorithmId, graph, startNode, goalNode],
  )

  const totalSteps = Math.max(0, trace.snapshots.length - 1)
  const safeCursor = Math.max(0, Math.min(totalSteps, cursor))
  const snap = trace.snapshots[safeCursor] ?? null

  useEffect(() => {
    if (!isPlaying || !snap) return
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
    }, Math.max(55, Math.round(700 / speed)))
    return () => window.clearTimeout(timer)
  }, [isPlaying, snap, safeCursor, totalSteps, speed])

  const selectPreset = (preset: GraphDefinition) => {
    setGraph(preset)
    setStartNode(preset.defaultStart)
    setGoalNode(preset.defaultGoal ?? preset.nodes[preset.nodes.length - 1].id)
    setEdgeFrom(preset.nodes[0].id)
    setEdgeTo(preset.nodes[Math.min(3, preset.nodes.length - 1)].id)
    setCursor(0)
    setIsPlaying(false)
  }

  const handleAddOrUpdateEdge = (e: React.FormEvent) => {
    e.preventDefault()
    if (edgeFrom === edgeTo) return
    const w = Number(edgeWeight)
    if (!Number.isFinite(w)) return
    setGraph((prev) => {
      const existingIdx = prev.edges.findIndex(
        (ed) =>
          (ed.from === edgeFrom && ed.to === edgeTo) ||
          (!prev.directed && ed.from === edgeTo && ed.to === edgeFrom),
      )
      const nextEdges = [...prev.edges]
      if (existingIdx >= 0) {
        nextEdges[existingIdx] = { ...nextEdges[existingIdx], weight: w }
      } else {
        nextEdges.push({ id: `e-${edgeFrom}-${edgeTo}-${Date.now()}`, from: edgeFrom, to: edgeTo, weight: w })
      }
      return { ...prev, edges: nextEdges }
    })
    setCursor(0)
    setIsPlaying(false)
  }

  const nodeMap = useMemo(() => new Map(graph.nodes.map((n) => [n.id, n])), [graph.nodes])
  const visitedSet = useMemo(() => new Set(snap?.visited ?? []), [snap])
  const discoverySet = useMemo(() => new Set(snap?.discoveryEdgeIds ?? []), [snap])
  const pathNodeSet = useMemo(() => new Set(snap?.pathNodeIds ?? []), [snap])
  const pathEdgeSet = useMemo(() => new Set(snap?.pathEdgeIds ?? []), [snap])
  const activeLines = useMemo(() => new Set(snap?.activeCodeLineIds ?? []), [snap])
  const stepMeta = snap ? getGraphStepMeta(snap, safeCursor, totalSteps) : null

  return (
    <div className={styles.splitGrid}>
      <div className={styles.mainColumn}>
        <section className={`${styles.panel} ${styles.stageHeader}`} aria-label="Graph controls">
          <div className={styles.stageHeaderTop}>
            <div>
              <h2>{trace.title}</h2>
              <p className={styles.stageSubtitle}>
                {guide?.plainSummary ??
                  (algorithmId === 'dijkstra'
                    ? 'Weighted shortest paths with explicit nonnegative edge validation, priority queue frontier, and relaxation.'
                    : algorithmId === 'bfs'
                      ? 'Queue frontier exploration finding shortest unweighted hop distances.'
                      : 'Explicit stack traversal with deterministic alphabetical neighbor tie-breaking.')}
              </p>
            </div>
            <div className={styles.badgeRow}>
              {guide && <span className={styles.levelPill}>{guide.level}</span>}
              <span className={styles.metaTag}>{trace.timeComplexity}</span>
              <span className={styles.metaTag}>{graph.directed ? 'Directed' : 'Undirected'}</span>
            </div>
          </div>

          {guide && (
            <div className={styles.watchTip}>
              <span className={styles.watchTipLabel}>Watch for</span>
              <span>{guide.watchFor}</span>
            </div>
          )}

          <div className={styles.inputForm}>
            <div className={styles.presetRow}>
              <span className={styles.presetLabel}>Graphs:</span>
              {GRAPH_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`${styles.btnGhost} ${graph.id === p.id ? styles.btnGhostActive : ''}`}
                  onClick={() => selectPreset(p)}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className={styles.inputRow}>
              <div className={styles.fieldCompact}>
                <label htmlFor="g-start">Start</label>
                <select
                  id="g-start"
                  className={styles.selectInput}
                  value={startNode}
                  onChange={(e) => {
                    setStartNode(e.target.value)
                    setCursor(0)
                    setIsPlaying(false)
                  }}
                >
                  {graph.nodes.map((n) => (
                    <option key={n.id} value={n.id}>
                      {n.id}
                    </option>
                  ))}
                </select>
              </div>
              <div className={styles.fieldCompact}>
                <label htmlFor="g-goal">Target (path)</label>
                <select
                  id="g-goal"
                  className={styles.selectInput}
                  value={goalNode}
                  onChange={(e) => {
                    setGoalNode(e.target.value)
                    setCursor(0)
                    setIsPlaying(false)
                  }}
                >
                  {graph.nodes.map((n) => (
                    <option key={n.id} value={n.id}>
                      {n.id}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="button"
                className={styles.btnSecondary}
                onClick={() => selectPreset(GRAPH_PRESETS.find((p) => p.id === graph.id) ?? GRAPH_PRESETS[0])}
              >
                <RotateCcw size={14} aria-hidden="true" /> Reset Edges
              </button>
            </div>

            <details className={styles.compactDetails}>
              <summary className={styles.compactDetailsSummary}>
                <SlidersHorizontal size={13} aria-hidden="true" /> Edit or add an edge (keyboard form)
              </summary>
              <form className={styles.randomStrip} onSubmit={handleAddOrUpdateEdge}>
                <div className={styles.fieldCompact}>
                  <label htmlFor="edge-from">From</label>
                  <select
                    id="edge-from"
                    className={styles.selectInput}
                    value={edgeFrom}
                    onChange={(e) => setEdgeFrom(e.target.value)}
                  >
                    {graph.nodes.map((n) => (
                      <option key={n.id} value={n.id}>
                        {n.id}
                      </option>
                    ))}
                  </select>
                </div>
                <div className={styles.fieldCompact}>
                  <label htmlFor="edge-to">To</label>
                  <select
                    id="edge-to"
                    className={styles.selectInput}
                    value={edgeTo}
                    onChange={(e) => setEdgeTo(e.target.value)}
                  >
                    {graph.nodes.map((n) => (
                      <option key={n.id} value={n.id}>
                        {n.id}
                      </option>
                    ))}
                  </select>
                </div>
                <div className={styles.fieldCompact}>
                  <label htmlFor="edge-w">Weight</label>
                  <input
                    id="edge-w"
                    type="number"
                    className={styles.seedInput}
                    value={edgeWeight}
                    onChange={(e) => setEdgeWeight(e.target.value)}
                  />
                </div>
                <button type="submit" className={styles.btnSecondary}>
                  <Plus size={14} aria-hidden="true" /> Add / Update Edge
                </button>
              </form>
            </details>

            {trace.error && (
              <div className={styles.errorNotice} role="alert">
                {trace.error}
              </div>
            )}
          </div>
        </section>

        {snap && stepMeta && (
          <>
            <section className={`${styles.panel} ${styles.stageCard}`} aria-label="Graph visualization stage">
              <StepExplainerBar
                stepLabel={`Step ${safeCursor} / ${totalSteps}`}
                actionLabel={stepMeta.label}
                tone={stepMeta.tone}
                caption={snap.caption}
                detail={`Why: ${snap.invariant}`}
                isPlaying={isPlaying}
              />

              <div className={styles.scrollRegion}>
                <svg viewBox="0 0 620 296" className={styles.svgCanvas} role="img" aria-label={`${trace.title} graph`}>
                  <defs>
                    <marker id="ol-arrow" markerWidth="10" markerHeight="10" refX="26" refY="3.5" orient="auto">
                      <polygon points="0 0, 8 3.5, 0 7" fill="var(--studio-muted)" />
                    </marker>
                  </defs>

                  {graph.edges.map((edge) => {
                    const u = nodeMap.get(edge.from)
                    const v = nodeMap.get(edge.to)
                    if (!u || !v) return null
                    const isPath = pathEdgeSet.has(edge.id)
                    const isActive = snap.activeEdgeId === edge.id
                    const isDisc = discoverySet.has(edge.id)
                    const stroke = isPath
                      ? 'var(--algo-sorted-border)'
                      : isActive
                        ? 'var(--algo-compare-border)'
                        : isDisc
                          ? 'var(--algo-active-border)'
                          : 'var(--studio-border-strong)'
                    const mx = (u.x + v.x) / 2
                    const my = (u.y + v.y) / 2
                    return (
                      <g key={edge.id}>
                        <line
                          x1={u.x}
                          y1={u.y}
                          x2={v.x}
                          y2={v.y}
                          stroke={stroke}
                          strokeWidth={isPath ? 4.5 : isActive ? 3.5 : isDisc ? 2.5 : 1.8}
                          strokeDasharray={isActive ? '7 4' : undefined}
                          markerEnd={graph.directed ? 'url(#ol-arrow)' : undefined}
                        />
                        {algorithmId === 'dijkstra' && (
                          <>
                            <rect
                              x={mx - 13}
                              y={my - 10}
                              width={26}
                              height={19}
                              rx={4}
                              fill="var(--studio-surface)"
                              stroke={stroke}
                              strokeWidth={1.5}
                            />
                            <text
                              x={mx}
                              y={my + 4}
                              textAnchor="middle"
                              fill="var(--studio-text)"
                              fontSize={11}
                              fontWeight={800}
                            >
                              {edge.weight}
                            </text>
                          </>
                        )}
                      </g>
                    )
                  })}

                  {graph.nodes.map((node) => {
                    const isPath = pathNodeSet.has(node.id)
                    const isActive = snap.activeNodeId === node.id
                    const isVisited = visitedSet.has(node.id)
                    const dist = snap.distances[node.id]
                    const stroke = isPath
                      ? 'var(--algo-sorted-border)'
                      : isActive
                        ? 'var(--algo-compare-border)'
                        : isVisited
                          ? 'var(--algo-active-border)'
                          : 'var(--algo-data-border)'
                    const fill = isPath
                      ? 'var(--algo-sorted-bg)'
                      : isActive
                        ? 'var(--algo-compare-bg)'
                        : isVisited
                          ? 'var(--algo-active-bg)'
                          : 'var(--studio-surface)'
                    const badge = isPath ? '✓' : isActive ? '▶' : isVisited ? '●' : ''
                    return (
                      <g key={node.id}>
                        {isPath && (
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r={26}
                            fill="none"
                            stroke="var(--algo-sorted-border)"
                            strokeWidth={2}
                          />
                        )}
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={21}
                          fill={fill}
                          stroke={stroke}
                          strokeWidth={isPath || isActive ? 3 : 2}
                          strokeDasharray={isActive ? '5 3' : undefined}
                        />
                        <text
                          x={node.x}
                          y={node.y + 5}
                          textAnchor="middle"
                          fill="var(--studio-text)"
                          fontSize={14}
                          fontWeight={800}
                        >
                          {node.id}
                        </text>
                        <text
                          x={node.x}
                          y={node.y + 36}
                          textAnchor="middle"
                          fill="var(--studio-muted)"
                          fontSize={11}
                          fontWeight={750}
                        >
                          {badge ? `${badge} ` : ''}d={dist === null ? '∞' : dist}
                        </text>
                      </g>
                    )
                  })}
                </svg>
              </div>

              <div className={styles.auxBox}>
                <div className={styles.sectionLabel} style={{ marginBottom: 4 }}>
                  <span>
                    ◈{' '}
                    {algorithmId === 'bfs'
                      ? 'Queue Frontier (FIFO)'
                      : algorithmId === 'dfs'
                        ? 'Explicit Stack (LIFO)'
                        : 'Priority Queue (node:dist)'}
                  </span>
                  <span>Visited: {snap.visitOrder.length > 0 ? snap.visitOrder.join(' → ') : '—'}</span>
                </div>
                <div className={styles.presetRow}>
                  {snap.frontier.length === 0 ? (
                    <span style={{ fontSize: 12, color: 'var(--studio-muted)' }}>Empty</span>
                  ) : (
                    snap.frontier.map((item, idx) => (
                      <span key={`${item}-${idx}`} className={`${styles.tagChip} ${styles.tagAux}`}>
                        {item}
                      </span>
                    ))
                  )}
                </div>
              </div>

              <div className={styles.legend} aria-label="Visual state key">
                <span className={styles.legendItem}>
                  <span className={`${styles.legendSwatch} ${styles.stateCompare}`} /> ▶ Active node / dashed edge
                </span>
                <span className={styles.legendItem}>
                  <span className={`${styles.legendSwatch} ${styles.stateActive}`} /> ● Visited
                </span>
                <span className={styles.legendItem}>
                  <span className={`${styles.legendSwatch} ${styles.stateSorted}`} /> ✓ Chosen path (double ring)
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

      {snap && (
        <aside className={`${styles.panel} ${styles.inspector}`} aria-label="Graph inspector">
          <div className={styles.sectionLabel} style={{ margin: 0 }}>
            <span>Pseudocode</span>
            <span>Relaxations: {snap.counters.relaxations}</span>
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

          <div className={styles.sectionLabel} style={{ margin: '4px 0 0' }}>
            <span>Distance &amp; Predecessor Table</span>
          </div>
          <table className={styles.dataTable}>
            <thead>
              <tr>
                <th>Node</th>
                <th>Dist</th>
                <th>Prev</th>
              </tr>
            </thead>
            <tbody>
              {graph.nodes.map((n) => (
                <tr key={`dist-${n.id}`}>
                  <td>
                    <strong>{n.id}</strong>
                  </td>
                  <td>{snap.distances[n.id] === null ? '∞' : snap.distances[n.id]}</td>
                  <td>{snap.predecessors[n.id] ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </aside>
      )}
    </div>
  )
}
