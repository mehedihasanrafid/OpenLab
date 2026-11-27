import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, Plus, RotateCcw, Search, SkipBack, Trash2 } from 'lucide-react'
import {
  buildBstFromKeys,
  layoutBstNodes,
  runCircularQueueSession,
  runStackSession,
  traceBstDelete,
  traceBstInsert,
  traceBstSearch,
  traceBstTraversal,
  type BstNode,
  type BstStep,
  type BstTraversalKind,
  type QueueOp,
  type StackOp,
} from '../families/structures/structuresEngine'
import { getBeginnerGuide } from '../registry/beginnerGuides'
import StepExplainerBar from './StepExplainerBar'
import styles from '../styles/AlgorithmStudio.module.css'

export type StructureToolId = 'stack' | 'circular-queue' | 'binary-search-tree'

interface DataStructuresWorkspaceProps {
  toolId: StructureToolId
}

const DEFAULT_STACK_OPS: StackOp[] = [
  { kind: 'push', value: 14 },
  { kind: 'push', value: 27 },
  { kind: 'push', value: 9 },
  { kind: 'peek' },
  { kind: 'pop' },
  { kind: 'push', value: 42 },
]

const DEFAULT_QUEUE_OPS: QueueOp[] = [
  { kind: 'enqueue', value: 10 },
  { kind: 'enqueue', value: 20 },
  { kind: 'enqueue', value: 30 },
  { kind: 'dequeue' },
  { kind: 'dequeue' },
  { kind: 'enqueue', value: 40 },
  { kind: 'enqueue', value: 50 },
]

const DEFAULT_BST_KEYS = [40, 20, 60, 10, 30, 50, 70]

export default function DataStructuresWorkspace({ toolId }: DataStructuresWorkspaceProps) {
  // Stack state
  const [stackCap, setStackCap] = useState(5)
  const [stackOps, setStackOps] = useState<StackOp[]>(DEFAULT_STACK_OPS)
  const [stackVal, setStackVal] = useState('33')
  const [stackStepIdx, setStackStepIdx] = useState<number>(DEFAULT_STACK_OPS.length)

  // Queue state
  const [queueCap, setQueueCap] = useState(5)
  const [queueOps, setQueueOps] = useState<QueueOp[]>(DEFAULT_QUEUE_OPS)
  const [queueVal, setQueueVal] = useState('60')
  const [queueStepIdx, setQueueStepIdx] = useState<number>(DEFAULT_QUEUE_OPS.length)

  // BST state
  const [bstRoot, setBstRoot] = useState<BstNode | null>(() => buildBstFromKeys(DEFAULT_BST_KEYS))
  const [bstKeyInput, setBstKeyInput] = useState('25')
  const [bstTrace, setBstTrace] = useState<BstStep[]>([
    {
      root: buildBstFromKeys(DEFAULT_BST_KEYS),
      activeNodeId: null,
      visitedIds: [],
      matchedNodeId: null,
      traversalOutput: [],
      caption: 'Loaded balanced sample BST [40, 20, 60, 10, 30, 50, 70]. Try Insert, Search, Delete, or a Traversal.',
    },
  ])
  const [bstStepIdx, setBstStepIdx] = useState(0)

  const guide = getBeginnerGuide(toolId)

  const stackSteps = useMemo(() => runStackSession(stackCap, stackOps), [stackCap, stackOps])
  const safeStackIdx = Math.max(0, Math.min(stackSteps.length - 1, stackStepIdx))
  const currStack = stackSteps[safeStackIdx]

  const queueSteps = useMemo(() => runCircularQueueSession(queueCap, queueOps), [queueCap, queueOps])
  const safeQueueIdx = Math.max(0, Math.min(queueSteps.length - 1, queueStepIdx))
  const currQueue = queueSteps[safeQueueIdx]

  const safeBstIdx = Math.max(0, Math.min(bstTrace.length - 1, bstStepIdx))
  const currBst = bstTrace[safeBstIdx]
  const bstLayout = useMemo(() => layoutBstNodes(currBst?.root ?? bstRoot, 640, 70), [currBst, bstRoot])
  const bstPosMap = useMemo(() => new Map(bstLayout.map((n) => [n.id, n])), [bstLayout])

  const appendStackOp = (op: StackOp) => {
    const next = [...stackOps, op]
    setStackOps(next)
    setStackStepIdx(next.length)
  }

  const appendQueueOp = (op: QueueOp) => {
    const next = [...queueOps, op]
    setQueueOps(next)
    setQueueStepIdx(next.length)
  }

  const parseBstKey = (): number | null => {
    const n = Number(bstKeyInput.trim())
    return Number.isFinite(n) && bstKeyInput.trim() !== '' ? n : null
  }

  const runBstInsertOp = () => {
    const k = parseBstKey()
    if (k === null) return
    const { steps, nextRoot } = traceBstInsert(bstRoot, k)
    setBstRoot(nextRoot)
    setBstTrace(steps)
    setBstStepIdx(steps.length - 1)
  }

  const runBstSearchOp = () => {
    const k = parseBstKey()
    if (k === null) return
    const steps = traceBstSearch(bstRoot, k)
    setBstTrace(steps)
    setBstStepIdx(0)
  }

  const runBstDeleteOp = () => {
    const k = parseBstKey()
    if (k === null) return
    const { steps, nextRoot } = traceBstDelete(bstRoot, k)
    setBstRoot(nextRoot)
    setBstTrace(steps)
    setBstStepIdx(steps.length - 1)
  }

  const runBstTraversalOp = (kind: BstTraversalKind) => {
    const steps = traceBstTraversal(bstRoot, kind)
    setBstTrace(steps)
    setBstStepIdx(0)
  }

  if (toolId === 'stack') {
    const maxStackStep = stackSteps.length - 1
    return (
      <div className={styles.mainColumn}>
        <section className={`${styles.panel} ${styles.stageHeader}`} aria-label="Stack controls">
          <div className={styles.stageHeaderTop}>
            <div>
              <h2>Bounded Stack (LIFO)</h2>
              <p className={styles.stageSubtitle}>
                {guide?.plainSummary ??
                  'Transactional Push / Pop / Peek playground. Overflow and underflow reject cleanly without altering stack state.'}
              </p>
            </div>
            <div className={styles.badgeRow}>
              {guide && <span className={styles.levelPill}>{guide.level}</span>}
              <span className={styles.metaTag}>O(1) ops</span>
              <span className={styles.metaTag}>Capacity {currStack.capacity}</span>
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
              <label htmlFor="stack-val">Value</label>
              <input
                id="stack-val"
                type="number"
                className={styles.seedInput}
                value={stackVal}
                onChange={(e) => setStackVal(e.target.value)}
              />
            </div>
            <button
              type="button"
              className={styles.btnPrimary}
              onClick={() => {
                const v = Number(stackVal)
                if (Number.isFinite(v)) appendStackOp({ kind: 'push', value: v })
              }}
            >
              <Plus size={15} aria-hidden="true" /> Push
            </button>
            <button type="button" className={styles.btnSecondary} onClick={() => appendStackOp({ kind: 'pop' })}>
              Pop
            </button>
            <button type="button" className={styles.btnSecondary} onClick={() => appendStackOp({ kind: 'peek' })}>
              Peek
            </button>
            <div className={styles.fieldCompact}>
              <label htmlFor="stack-cap">Capacity</label>
              <select
                id="stack-cap"
                className={styles.selectInput}
                value={stackCap}
                onChange={(e) => {
                  setStackCap(Number(e.target.value))
                  setStackStepIdx(stackOps.length)
                }}
              >
                {[3, 4, 5, 6, 8].map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              className={styles.btnSecondary}
              onClick={() => {
                setStackOps([])
                setStackStepIdx(0)
              }}
            >
              <Trash2 size={14} aria-hidden="true" /> Clear
            </button>
            <button
              type="button"
              className={styles.btnSecondary}
              onClick={() => {
                setStackOps(DEFAULT_STACK_OPS)
                setStackStepIdx(DEFAULT_STACK_OPS.length)
              }}
            >
              <RotateCcw size={14} aria-hidden="true" /> Example
            </button>
          </div>
        </section>

        <section className={`${styles.panel} ${styles.stageCard}`} aria-label="Stack visualization">
          <StepExplainerBar
            stepLabel={`Operation ${safeStackIdx} / ${maxStackStep}`}
            actionLabel={currStack.error ? currStack.error : safeStackIdx === 0 ? 'Initial state' : 'Operation applied'}
            tone={currStack.error ? 'error' : safeStackIdx === 0 ? 'ready' : 'active'}
            caption={currStack.action}
            detail={`Size: ${currStack.items.length} / ${currStack.capacity} · Top index: ${currStack.topIndex}${currStack.returnedValue !== null ? ` · Returned: ${currStack.returnedValue}` : ''}`}
          />

          <div className={styles.stackVisualWrap}>
            {Array.from({ length: currStack.capacity }, (_, revIdx) => {
              const slotIdx = currStack.capacity - 1 - revIdx
              const val = currStack.items[slotIdx]
              const isOccupied = val !== undefined
              const isTop = slotIdx === currStack.topIndex
              return (
                <div
                  key={`st-${slotIdx}`}
                  className={`${styles.stackSlot} ${isOccupied ? (isTop ? styles.stateActive : styles.stateSorted) : styles.auxCellEmpty}`}
                >
                  <span className={styles.cellIdx}>slot[{slotIdx}]</span>
                  <strong className={styles.cellVal}>{isOccupied ? val : 'empty'}</strong>
                  <span>
                    {isTop ? (
                      <span className={`${styles.tagChip} ${styles.tagPointer}`}>▶ TOP</span>
                    ) : isOccupied ? (
                      <span className={`${styles.tagChip} ${styles.tagSorted}`}>● DATA</span>
                    ) : (
                      ''
                    )}
                  </span>
                </div>
              )
            })}
          </div>

          <div className={styles.legend} aria-label="Visual state key">
            <span className={styles.legendItem}>
              <span className={`${styles.legendSwatch} ${styles.stateActive}`} /> ▶ TOP Next pop/peek
            </span>
            <span className={styles.legendItem}>
              <span className={`${styles.legendSwatch} ${styles.stateSorted}`} /> ● DATA Stored below top
            </span>
            <span className={styles.legendItem}>
              <span className={`${styles.legendSwatch} ${styles.auxCellEmpty}`} /> Dashed Empty slot
            </span>
          </div>
        </section>

        <section className={`${styles.panel} ${styles.transportCard}`} aria-label="Stack history playback">
          <div className={styles.transportRow}>
            <div className={styles.transportButtons}>
              <button
                type="button"
                className={styles.btnSecondary}
                disabled={safeStackIdx === 0}
                onClick={() => setStackStepIdx(0)}
              >
                <SkipBack size={14} aria-hidden="true" /> Start
              </button>
              <button
                type="button"
                className={styles.btnSecondary}
                disabled={safeStackIdx === 0}
                onClick={() => setStackStepIdx((p) => Math.max(0, p - 1))}
              >
                <ChevronLeft size={15} aria-hidden="true" /> Back
              </button>
              <button
                type="button"
                className={styles.btnPrimary}
                disabled={safeStackIdx >= maxStackStep}
                onClick={() => setStackStepIdx((p) => Math.min(maxStackStep, p + 1))}
              >
                Next <ChevronRight size={15} aria-hidden="true" />
              </button>
            </div>
            <span className={styles.stepProgressPill}>
              Step {safeStackIdx} / {maxStackStep}
            </span>
          </div>
          <div className={styles.scrubberRow}>
            <label className="sr-only" htmlFor="stack-history-scrubber">
              Scrub stack operations
            </label>
            <input
              id="stack-history-scrubber"
              type="range"
              className={styles.scrubber}
              min={0}
              max={maxStackStep}
              value={safeStackIdx}
              onChange={(e) => setStackStepIdx(Number(e.target.value))}
            />
          </div>
        </section>
      </div>
    )
  }

  if (toolId === 'circular-queue') {
    const maxQueueStep = queueSteps.length - 1
    return (
      <div className={styles.mainColumn}>
        <section className={`${styles.panel} ${styles.stageHeader}`} aria-label="Circular Queue controls">
          <div className={styles.stageHeaderTop}>
            <div>
              <h2>Circular Queue (Ring Buffer · FIFO)</h2>
              <p className={styles.stageSubtitle}>
                {guide?.plainSummary ??
                  'O(1) bounded ring buffer with modulo wrap-around (idx + 1) % capacity, tracking head, tail, and size.'}
              </p>
            </div>
            <div className={styles.badgeRow}>
              {guide && <span className={styles.levelPill}>{guide.level}</span>}
              <span className={styles.metaTag}>O(1) ring ops</span>
              <span className={styles.metaTag}>Capacity {currQueue.capacity}</span>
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
              <label htmlFor="q-val">Value</label>
              <input
                id="q-val"
                type="number"
                className={styles.seedInput}
                value={queueVal}
                onChange={(e) => setQueueVal(e.target.value)}
              />
            </div>
            <button
              type="button"
              className={styles.btnPrimary}
              onClick={() => {
                const v = Number(queueVal)
                if (Number.isFinite(v)) appendQueueOp({ kind: 'enqueue', value: v })
              }}
            >
              <Plus size={15} aria-hidden="true" /> Enqueue
            </button>
            <button type="button" className={styles.btnSecondary} onClick={() => appendQueueOp({ kind: 'dequeue' })}>
              Dequeue
            </button>
            <button type="button" className={styles.btnSecondary} onClick={() => appendQueueOp({ kind: 'peek' })}>
              Peek
            </button>
            <div className={styles.fieldCompact}>
              <label htmlFor="q-cap">Capacity</label>
              <select
                id="q-cap"
                className={styles.selectInput}
                value={queueCap}
                onChange={(e) => {
                  setQueueCap(Number(e.target.value))
                  setQueueStepIdx(queueOps.length)
                }}
              >
                {[3, 4, 5, 6, 8].map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              className={styles.btnSecondary}
              onClick={() => {
                setQueueOps([])
                setQueueStepIdx(0)
              }}
            >
              <Trash2 size={14} aria-hidden="true" /> Clear
            </button>
            <button
              type="button"
              className={styles.btnSecondary}
              onClick={() => {
                setQueueOps(DEFAULT_QUEUE_OPS)
                setQueueStepIdx(DEFAULT_QUEUE_OPS.length)
              }}
            >
              <RotateCcw size={14} aria-hidden="true" /> Wrap Example
            </button>
          </div>
        </section>

        <section className={`${styles.panel} ${styles.stageCard}`} aria-label="Circular Queue visualization">
          <StepExplainerBar
            stepLabel={`Operation ${safeQueueIdx} / ${maxQueueStep}`}
            actionLabel={currQueue.error ? currQueue.error : safeQueueIdx === 0 ? 'Initial ring' : 'Ring updated'}
            tone={currQueue.error ? 'error' : safeQueueIdx === 0 ? 'ready' : 'write'}
            caption={currQueue.action}
            detail={`head = ${currQueue.head} · tail = ${currQueue.tail} · size = ${currQueue.size} / ${currQueue.capacity}${currQueue.size === 0 ? ' (EMPTY)' : currQueue.size === currQueue.capacity ? ' (FULL)' : ''}`}
          />

          <div className={styles.scrollRegion}>
            <div className={styles.cellRow}>
              {currQueue.slots.map((slot, idx) => {
                const isHead = idx === currQueue.head
                const isTail = idx === currQueue.tail
                const isHighlight = idx === currQueue.highlightSlot
                return (
                  <div
                    key={`q-${idx}`}
                    className={`${styles.arrayCell} ${slot !== null ? (isHighlight ? styles.stateWrite : styles.stateActive) : styles.auxCellEmpty}`}
                  >
                    <div className={styles.cellPointers}>
                      {isHead && <span className={`${styles.tagChip} ${styles.tagSorted}`}>✓ HEAD</span>}
                      {isTail && <span className={`${styles.tagChip} ${styles.tagAux}`}>◈ TAIL</span>}
                      {isHighlight && slot !== null && <span className={`${styles.tagChip} ${styles.tagWrite}`}>✎ NEW</span>}
                    </div>
                    <span className={styles.cellVal}>{slot !== null ? slot : '—'}</span>
                    <span className={styles.cellIdx}>ring[{idx}]</span>
                  </div>
                )
              })}
            </div>
          </div>

          <div className={styles.legend} aria-label="Visual state key">
            <span className={styles.legendItem}>
              <span className={`${styles.legendSwatch} ${styles.stateActive}`} /> ● Occupied slot
            </span>
            <span className={styles.legendItem}>
              <span className={`${styles.legendSwatch} ${styles.stateWrite}`} /> ✎ NEW Just updated
            </span>
            <span className={styles.legendItem}>
              <span className={`${styles.legendSwatch} ${styles.stateSorted}`} /> ✓ HEAD Front (dequeue)
            </span>
            <span className={styles.legendItem}>
              <span className={`${styles.legendSwatch} ${styles.stateReady}`} /> ◈ TAIL Next write slot
            </span>
          </div>
        </section>

        <section className={`${styles.panel} ${styles.transportCard}`} aria-label="Queue history playback">
          <div className={styles.transportRow}>
            <div className={styles.transportButtons}>
              <button
                type="button"
                className={styles.btnSecondary}
                disabled={safeQueueIdx === 0}
                onClick={() => setQueueStepIdx(0)}
              >
                <SkipBack size={14} aria-hidden="true" /> Start
              </button>
              <button
                type="button"
                className={styles.btnSecondary}
                disabled={safeQueueIdx === 0}
                onClick={() => setQueueStepIdx((p) => Math.max(0, p - 1))}
              >
                <ChevronLeft size={15} aria-hidden="true" /> Back
              </button>
              <button
                type="button"
                className={styles.btnPrimary}
                disabled={safeQueueIdx >= maxQueueStep}
                onClick={() => setQueueStepIdx((p) => Math.min(maxQueueStep, p + 1))}
              >
                Next <ChevronRight size={15} aria-hidden="true" />
              </button>
            </div>
            <span className={styles.stepProgressPill}>
              Step {safeQueueIdx} / {maxQueueStep}
            </span>
          </div>
          <div className={styles.scrubberRow}>
            <label className="sr-only" htmlFor="queue-history-scrubber">
              Scrub queue operations
            </label>
            <input
              id="queue-history-scrubber"
              type="range"
              className={styles.scrubber}
              min={0}
              max={maxQueueStep}
              value={safeQueueIdx}
              onChange={(e) => setQueueStepIdx(Number(e.target.value))}
            />
          </div>
        </section>
      </div>
    )
  }

  // Binary Search Tree
  const svgHeight = Math.max(230, bstLayout.reduce((acc, n) => Math.max(acc, n.y + 54), 220))
  const visitedSet = new Set(currBst?.visitedIds ?? [])

  return (
    <div className={styles.mainColumn}>
      <section className={`${styles.panel} ${styles.stageHeader}`} aria-label="Binary Search Tree controls">
        <div className={styles.stageHeaderTop}>
          <div>
            <h2>Binary Search Tree (BST)</h2>
            <p className={styles.stageSubtitle}>
              {guide?.plainSummary ??
                'Interactive Insert, Search, Delete (inorder successor replacement), and tree traversals.'}
            </p>
          </div>
          <div className={styles.badgeRow}>
            {guide && <span className={styles.levelPill}>{guide.level}</span>}
            <span className={styles.metaTag}>O(h) ops</span>
            <span className={styles.metaTag}>{bstLayout.length} keys</span>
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
            <label htmlFor="bst-key">Key</label>
            <input
              id="bst-key"
              type="number"
              className={styles.seedInput}
              value={bstKeyInput}
              onChange={(e) => setBstKeyInput(e.target.value)}
            />
          </div>
          <button type="button" className={styles.btnPrimary} onClick={runBstInsertOp}>
            <Plus size={14} aria-hidden="true" /> Insert
          </button>
          <button type="button" className={styles.btnSecondary} onClick={runBstSearchOp}>
            <Search size={14} aria-hidden="true" /> Search
          </button>
          <button type="button" className={styles.btnSecondary} onClick={runBstDeleteOp}>
            <Trash2 size={14} aria-hidden="true" /> Delete
          </button>
          <button
            type="button"
            className={styles.btnSecondary}
            onClick={() => {
              const fresh = buildBstFromKeys(DEFAULT_BST_KEYS)
              setBstRoot(fresh)
              setBstTrace([
                {
                  root: fresh,
                  activeNodeId: null,
                  visitedIds: [],
                  matchedNodeId: null,
                  traversalOutput: [],
                  caption: 'Restored sample BST [40, 20, 60, 10, 30, 50, 70].',
                },
              ])
              setBstStepIdx(0)
            }}
          >
            <RotateCcw size={14} aria-hidden="true" /> Reset
          </button>
        </div>

        <div className={styles.presetRow}>
          <span className={styles.presetLabel}>Traversals:</span>
          {(['inorder', 'preorder', 'postorder'] as const).map((kind) => (
            <button key={kind} type="button" className={styles.btnGhost} onClick={() => runBstTraversalOp(kind)}>
              Run {kind}
            </button>
          ))}
        </div>
      </section>

      <section className={`${styles.panel} ${styles.stageCard}`} aria-label="BST visualization stage">
        <StepExplainerBar
          stepLabel={`Step ${safeBstIdx + 1} / ${bstTrace.length}`}
          actionLabel={
            currBst?.matchedNodeId
              ? 'Matched node'
              : currBst?.activeNodeId
                ? 'Comparing node'
                : 'Ready'
          }
          tone={currBst?.matchedNodeId ? 'done' : currBst?.activeNodeId ? 'compare' : 'ready'}
          caption={currBst?.caption ?? 'BST ready.'}
          detail={
            currBst && currBst.traversalOutput.length > 0
              ? `Visited sequence: [${currBst.traversalOutput.join(', ')}]`
              : 'Left child < parent < right child at every node.'
          }
        />

        <div className={styles.scrollRegion}>
          <svg viewBox={`0 0 640 ${svgHeight}`} className={styles.svgCanvas} role="img" aria-label="Binary Search Tree diagram">
            {bstLayout.map((node) => {
              if (!node.parentId) return null
              const parent = bstPosMap.get(node.parentId)
              if (!parent) return null
              return (
                <line
                  key={`edge-${parent.id}-${node.id}`}
                  x1={parent.x}
                  y1={parent.y}
                  x2={node.x}
                  y2={node.y}
                  stroke="var(--studio-border-strong)"
                  strokeWidth={2}
                />
              )
            })}
            {bstLayout.map((node) => {
              const isMatched = currBst?.matchedNodeId === node.id
              const isActive = currBst?.activeNodeId === node.id
              const isVisited = visitedSet.has(node.id)
              const stroke = isMatched
                ? 'var(--algo-sorted-border)'
                : isActive
                  ? 'var(--algo-compare-border)'
                  : isVisited
                    ? 'var(--algo-active-border)'
                    : 'var(--algo-data-border)'
              const fill = isMatched
                ? 'var(--algo-sorted-bg)'
                : isActive
                  ? 'var(--algo-compare-bg)'
                  : isVisited
                    ? 'var(--algo-active-bg)'
                    : 'var(--studio-surface)'
              const stateTag = isMatched ? '✓ HIT' : isActive ? '⇄ NOW' : isVisited ? '● VIS' : null
              return (
                <g key={node.id}>
                  {isMatched && (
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
                    strokeWidth={isActive || isMatched ? 3 : 2}
                    strokeDasharray={isActive ? '5 3' : undefined}
                  />
                  <text x={node.x} y={node.y + 5} textAnchor="middle" fill="var(--studio-text)" fontSize={13} fontWeight={800}>
                    {node.key}
                  </text>
                  {node.count > 1 && (
                    <text x={node.x + 22} y={node.y - 13} fill="var(--studio-brand)" fontSize={11} fontWeight={800}>
                      ×{node.count}
                    </text>
                  )}
                  {stateTag && (
                    <text x={node.x} y={node.y + 35} textAnchor="middle" fill={stroke} fontSize={10} fontWeight={800}>
                      {stateTag}
                    </text>
                  )}
                </g>
              )
            })}
          </svg>
        </div>

        <div className={styles.legend} aria-label="Visual state key">
          <span className={styles.legendItem}>
            <span className={`${styles.legendSwatch} ${styles.stateCompare}`} /> ⇄ NOW (dashed) Current node
          </span>
          <span className={styles.legendItem}>
            <span className={`${styles.legendSwatch} ${styles.stateActive}`} /> ● VIS Visited along path
          </span>
          <span className={styles.legendItem}>
            <span className={`${styles.legendSwatch} ${styles.stateSorted}`} /> ✓ HIT (double ring) Matched / Inserted
          </span>
        </div>

        {bstTrace.length > 1 && (
          <div className={styles.transportRow} style={{ paddingTop: 6, borderTop: '1px solid var(--studio-border)' }}>
            <div className={styles.transportButtons}>
              <button
                type="button"
                className={styles.btnSecondary}
                disabled={safeBstIdx === 0}
                onClick={() => setBstStepIdx(0)}
              >
                <SkipBack size={14} aria-hidden="true" /> Start
              </button>
              <button
                type="button"
                className={styles.btnSecondary}
                disabled={safeBstIdx === 0}
                onClick={() => setBstStepIdx((p) => Math.max(0, p - 1))}
              >
                <ChevronLeft size={15} aria-hidden="true" /> Back
              </button>
              <button
                type="button"
                className={styles.btnPrimary}
                disabled={safeBstIdx >= bstTrace.length - 1}
                onClick={() => setBstStepIdx((p) => Math.min(bstTrace.length - 1, p + 1))}
              >
                Next <ChevronRight size={15} aria-hidden="true" />
              </button>
            </div>
            <span className={styles.stepProgressPill}>
              Step {safeBstIdx + 1} / {bstTrace.length}
            </span>
          </div>
        )}
      </section>
    </div>
  )
}
