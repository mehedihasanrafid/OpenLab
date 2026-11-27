import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { addEdge, addNode, exampleGraph, removeEdge, removeNode, traversal } from './graph'
import type { Algorithm, Graph } from './graph'
import './style.css'

const MAX_NODES = 12
function nextLabel(nodes: string[]) { return 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').find(label => !nodes.includes(label)) || '' }

export default function LabPage() {
  const [graph, setGraph] = useState<Graph>(exampleGraph)
  const [start, setStart] = useState('A')
  const [algorithm, setAlgorithm] = useState<Algorithm>('BFS')
  const [from, setFrom] = useState('A')
  const [to, setTo] = useState('B')
  const [step, setStep] = useState(0)
  const [message, setMessage] = useState('')
  const steps = useMemo(() => traversal(graph, start, algorithm), [graph, start, algorithm])
  const snapshot = steps[step]
  const positions = graph.nodes.map((_, i) => {
    const angle = -Math.PI / 2 + i * 2 * Math.PI / graph.nodes.length
    return { x: 200 + 145 * Math.cos(angle), y: 160 + 115 * Math.sin(angle) }
  })
  function updateGraph(next: Graph) { setGraph(next); setStep(0); setMessage('') }
  function reset() { setGraph(exampleGraph()); setStart('A'); setFrom('A'); setTo('B'); setAlgorithm('BFS'); setStep(0); setMessage('Example graph restored.') }
  function deleteNode(node: string) {
    const next = removeNode(graph, node)
    updateGraph(next)
    if (start === node) setStart(next.nodes[0] || '')
    if (from === node) setFrom(next.nodes[0] || '')
    if (to === node) setTo(next.nodes.find(n => n !== from && n !== node) || next.nodes[0] || '')
  }
  function connect() {
    const next = addEdge(graph, from, to)
    if (next === graph) { setMessage('Choose two different nodes that are not already connected.'); return }
    updateGraph(next)
  }
  const options = graph.nodes.map(node => <option key={node} value={node}>{node}</option>)
  return <main className="gt"><div className="gt-shell">
    <header className="gt-top"><Link to="/" className="gt-back">← Back to OpenLab</Link><span>OPENLAB / 07</span></header>
    <section className="gt-hero"><div><span className="gt-eyebrow">A LITTLE SPACE FOR BIG CONNECTIONS</span><h1>Graph Theory <em>Playground.</em></h1><p>Make connections, follow a path, and see how a graph comes to life.</p></div><div className="gt-hero-mark" aria-hidden="true">✳ <span>●</span> ✳</div></section>
    <div className="gt-layout"><section className="gt-card gt-editor" aria-labelledby="graph-title"><div className="gt-heading"><div><span className="gt-kicker">01 / BUILD YOUR GRAPH</span><h2 id="graph-title">Make some connections</h2></div><button className="gt-quiet" onClick={reset}>↺ Reset example</button></div>
      <p className="gt-intro">Nodes are points; edges connect them. This playground uses undirected edges, so you can travel either way.</p>
      <div className="gt-canvas"><svg viewBox="0 0 400 320" role="img" aria-label={`Graph with nodes ${graph.nodes.join(', ') || 'none'} and ${graph.edges.length} edges. Use the controls below to edit it.`}>
        {graph.edges.map(([a,b]) => { const p = positions[graph.nodes.indexOf(a)], q = positions[graph.nodes.indexOf(b)]; return <line key={`${a}-${b}`} x1={p.x} y1={p.y} x2={q.x} y2={q.y} /> })}
        {graph.nodes.map((node, i) => <g key={node} className={snapshot?.current === node ? 'gt-node current' : snapshot?.visited.includes(node) ? 'gt-node visited' : 'gt-node'}><circle cx={positions[i].x} cy={positions[i].y} r="23"/><text x={positions[i].x} y={positions[i].y} textAnchor="middle" dominantBaseline="central">{node}</text></g>)}
      </svg>{graph.nodes.length === 0 && <p className="gt-empty">Your graph is empty. Add a node to begin!</p>}</div>
      <div className="gt-edit"><div className="gt-edit-head"><div><strong>Nodes</strong><span>{graph.nodes.length} / {MAX_NODES}</span></div><button onClick={() => { const node = nextLabel(graph.nodes); updateGraph(addNode(graph, node)); if (!graph.nodes.length) { setStart(node); setFrom(node); setTo(node) } }} disabled={graph.nodes.length >= MAX_NODES}>＋ Add node</button></div><div className="gt-chips">{graph.nodes.map(node => <button className="gt-chip" key={node} onClick={() => deleteNode(node)} aria-label={`Remove node ${node}`}>{node} <span aria-hidden="true">×</span></button>)}{!graph.nodes.length && <span className="gt-muted">No nodes yet.</span>}</div>
        <div className="gt-divider"/><strong>Edges</strong><div className="gt-edge-form"><label>From<select value={from} onChange={e => setFrom(e.target.value)} disabled={!graph.nodes.length}><option value="" disabled>Choose</option>{options}</select></label><span className="gt-edge-arrow" aria-hidden="true">↔</span><label>To<select value={to} onChange={e => setTo(e.target.value)} disabled={!graph.nodes.length}><option value="" disabled>Choose</option>{options}</select></label><button onClick={connect} disabled={graph.nodes.length < 2}>＋ Add edge</button></div><div className="gt-chips">{graph.edges.map(([a,b]) => <button className="gt-chip edge" key={`${a}-${b}`} onClick={() => updateGraph(removeEdge(graph,a,b))} aria-label={`Remove edge ${a} to ${b}`}>{a} — {b} <span aria-hidden="true">×</span></button>)}{!graph.edges.length && <span className="gt-muted">No edges yet.</span>}</div><p className="gt-hint">Select a node or edge chip to remove it.</p><p className="gt-message" role="status">{message}</p>
      </div></section>
      <section className="gt-card gt-traverse" aria-labelledby="traverse-title"><span className="gt-kicker">02 / TAKE A WALK</span><h2 id="traverse-title">Explore step by step</h2><p className="gt-intro">Pick a starting point and watch how each search finds its way around.</p>
        <div className="gt-fields"><label>Starting node<select value={start} onChange={e => { setStart(e.target.value); setStep(0) }} disabled={!graph.nodes.length}><option value="" disabled>Choose a node</option>{options}</select></label><label>Traversal<select value={algorithm} onChange={e => { setAlgorithm(e.target.value as Algorithm); setStep(0) }}><option value="BFS">Breadth-first search (BFS)</option><option value="DFS">Depth-first search (DFS)</option></select></label></div>
        <div className="gt-explainer"><strong>{algorithm === 'BFS' ? 'BFS explores close neighbors first.' : 'DFS follows a path deeper first.'}</strong><span>{algorithm === 'BFS' ? 'A queue takes the first node added.' : 'A stack takes the last node added.'} Neighbors are considered in node order.</span></div>
        <div className="gt-play-head"><span className="gt-kicker">THE WALK</span><span>{steps.length ? `Step ${step + 1} of ${steps.length}` : 'Ready when you are'}</span></div><div className="gt-step" aria-live="polite"><span className="gt-step-icon" aria-hidden="true">✳</span><p>{snapshot?.explanation || 'Add a node and choose a starting point to begin.'}</p></div>
        <div className="gt-stats"><div><span>{algorithm === 'BFS' ? 'QUEUE · NEXT FIRST' : 'STACK · NEXT LAST'}</span><strong>{snapshot?.frontier.join('  →  ') || 'Empty'}</strong></div><div><span>VISITED ORDER</span><strong>{snapshot?.visited.join('  →  ') || 'None yet'}</strong></div></div>
        <div className="gt-actions"><button className="gt-secondary" onClick={() => setStep(0)} disabled={!steps.length || step === 0}>↺ Restart walk</button><button className="gt-primary" onClick={() => setStep(s => Math.min(s + 1, steps.length - 1))} disabled={!steps.length || step === steps.length - 1}>Next step →</button></div>
        <div className="gt-legend"><span><i className="gt-dot current"/> Current</span><span><i className="gt-dot visited"/> Visited</span><span><i className="gt-dot"/> Not visited</span></div>
      </section></div><footer className="gt-footer"><span>MADE FOR CURIOUS MINDS ✳</span><span>Weighted graphs and advanced algorithms are future work.</span></footer>
  </div></main>
}
