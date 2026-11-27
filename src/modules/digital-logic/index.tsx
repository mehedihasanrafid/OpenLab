import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, RotateCcw, Sparkles } from 'lucide-react'
import { evaluateGate, gates, truthTable } from './logic'
import type { Bit, Gate } from './logic'
import './style.css'

const descriptions: Record<Gate, { rule: string; detail: string; hint: string }> = {
  AND: { rule: 'Both inputs need to be on.', detail: 'The output is 1 only when A and B are both 1.', hint: 'Think: A AND B.' },
  OR: { rule: 'At least one input needs to be on.', detail: 'The output is 1 when A, B, or both are 1.', hint: 'Think: A OR B, including both.' },
  NOT: { rule: 'Flip the input.', detail: 'The output is the opposite of A: 0 becomes 1, and 1 becomes 0.', hint: 'NOT uses just one input.' },
  NAND: { rule: 'The opposite of AND.', detail: 'The output is 0 only when A and B are both 1.', hint: 'AND, then flip the result.' },
  NOR: { rule: 'The opposite of OR.', detail: 'The output is 1 only when both inputs are 0.', hint: 'OR, then flip the result.' },
  XOR: { rule: 'The inputs need to be different.', detail: 'The output is 1 when exactly one input is 1.', hint: 'Think: one or the other, but not both.' },
  XNOR: { rule: 'The inputs need to match.', detail: 'The output is 1 when A and B are the same.', hint: 'XOR, then flip the result.' },
}
const examples: { title: string; text: string; gate: Gate; a: Bit; b: Bit }[] = [
  { title: 'Two keys, one door', text: 'AND: both keys must be turned.', gate: 'AND', a: 1, b: 1 },
  { title: 'Either switch works', text: 'OR: one switch is enough.', gate: 'OR', a: 1, b: 0 },
  { title: 'Spot the difference', text: 'XOR: the inputs do not match.', gate: 'XOR', a: 0, b: 1 },
]

export default function LabPage() {
  const [gate, setGate] = useState<Gate>('AND')
  const [a, setA] = useState<Bit>(0)
  const [b, setB] = useState<Bit>(0)
  const output = evaluateGate(gate, a, b)
  const rows = truthTable(gate)
  const reset = () => { setGate('AND'); setA(0); setB(0) }
  const applyExample = (example: typeof examples[number]) => { setGate(example.gate); setA(example.a); setB(example.b) }
  return <main className="dl"><div className="dl-shell">
    <header className="dl-header"><Link to="/" className="dl-back"><ArrowLeft size={17} /> OpenLab</Link><div className="dl-brand"><span>✳</span> Digital Logic</div><span className="dl-header-note">A little lab for big ideas</span></header>
    <section className="dl-intro"><div><div className="dl-eyebrow">OL-09 · THE LOGIC LAB</div><h1>Little gates.<br /><em>Big ideas.</em></h1><p>Every computer starts with simple decisions. Flip a switch, explore a gate, and see logic in action.</p></div><div className="dl-intro-art" aria-hidden="true"><span className="dl-art-one">1</span><span className="dl-art-zero">0</span><span className="dl-art-spark">✳</span></div></section>
    <section className="dl-workspace" aria-labelledby="playground-title"><div className="dl-section-head"><div><div className="dl-eyebrow">LET’S EXPERIMENT</div><h2 id="playground-title">Gate playground <span>✳</span></h2><p>Choose a gate, then toggle its inputs.</p></div><button className="dl-reset" onClick={reset}><RotateCcw size={16} /> Reset</button></div>
      <div className="dl-gate-select" role="group" aria-label="Choose a logic gate">{gates.map(item => <button key={item} className={gate === item ? 'selected' : ''} aria-pressed={gate === item} onClick={() => setGate(item)}>{item}</button>)}</div>
      <div className="dl-main-grid"><div className="dl-simulator"><div className="dl-panel-label">01 / TRY IT OUT</div><div className="dl-sim-title"><h3>{gate} gate</h3><span>LIVE OUTPUT</span></div><p className="dl-rule">{descriptions[gate].rule}</p>
        <div className="dl-diagram" aria-label={`${gate} gate diagram: input A is ${a}${gate !== 'NOT' ? `, input B is ${b}` : ''}, output is ${output}`}><div className="dl-diagram-inputs"><div><span>A</span><strong>{a}</strong></div>{gate !== 'NOT' && <div><span>B</span><strong>{b}</strong></div>}</div><div className="dl-wire" aria-hidden="true" /><div className="dl-gate-block"><small>GATE</small><strong>{gate}</strong></div><div className="dl-wire" aria-hidden="true" /><div className={`dl-diagram-output ${output ? 'on' : ''}`}><span>OUT</span><strong>{output}</strong></div></div>
        <div className="dl-switches"><div><span className="dl-control-label">INPUT A</span><button className={`dl-toggle ${a ? 'on' : ''}`} aria-label="Input A" aria-pressed={a === 1} onClick={() => setA(a ? 0 : 1)}><span className="dl-toggle-dot" aria-hidden="true" /><strong>{a}</strong><span>{a ? 'ON' : 'OFF'}</span></button></div>{gate !== 'NOT' && <div><span className="dl-control-label">INPUT B</span><button className={`dl-toggle ${b ? 'on' : ''}`} aria-label="Input B" aria-pressed={b === 1} onClick={() => setB(b ? 0 : 1)}><span className="dl-toggle-dot" aria-hidden="true" /><strong>{b}</strong><span>{b ? 'ON' : 'OFF'}</span></button></div>}<div className="dl-output-box"><span className="dl-control-label">OUTPUT</span><div aria-live="polite"><strong>{output}</strong><span>{output ? 'ON' : 'OFF'}</span></div></div></div>
        <div className="dl-explanation"><Sparkles size={18} aria-hidden="true" /><p><strong>How it works:</strong> {descriptions[gate].detail} <span>{descriptions[gate].hint}</span></p></div>
      </div><div className="dl-table-panel"><div className="dl-panel-label">02 / SEE EVERY POSSIBILITY</div><h3>Truth table</h3><p>Every possible input and its output. The current row is marked below.</p><table><caption className="dl-sr-only">Truth table for the {gate} gate</caption><thead><tr><th scope="col">A</th>{gate !== 'NOT' && <th scope="col">B</th>}<th scope="col">Output</th><th scope="col"><span className="dl-sr-only">Current row</span></th></tr></thead><tbody>{rows.map(row => { const current = row.a === a && (gate === 'NOT' || row.b === b); return <tr key={`${row.a}-${row.b}`} className={current ? 'current' : ''}><td>{row.a}</td>{gate !== 'NOT' && <td>{row.b}</td>}<td><strong>{row.output}</strong></td><td>{current ? <span className="dl-current">← NOW</span> : null}</td></tr> })}</tbody></table><div className="dl-table-note"><strong>Good to know</strong><p>0 means OFF and 1 means ON. A truth table is a complete list of what a gate does.</p></div></div></div>
    </section>
    <section className="dl-examples"><div className="dl-section-head"><div><div className="dl-eyebrow">NEED A STARTING POINT?</div><h2>Try a little example.</h2><p>Pick a scenario to load its gate and inputs above.</p></div></div><div className="dl-example-grid">{examples.map((example, i) => <button key={example.title} onClick={() => applyExample(example)}><span className="dl-example-number">0{i + 1} / {example.gate}</span><strong>{example.title}</strong><span>{example.text}</span><span className="dl-example-link">Load example <ArrowRight size={15} /></span></button>)}</div></section>
    <aside className="dl-future"><span aria-hidden="true">✦</span><div><strong>More to explore, later.</strong><p>Multi-gate circuit building and advanced simulation are future work. This playground evaluates one gate at a time.</p></div></aside>
    <footer className="dl-footer"><span>Made for curious minds ✳</span><Link to="/">Back to OpenLab <ArrowRight size={16} /></Link></footer>
  </div></main>
}
