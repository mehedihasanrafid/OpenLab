import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ohmsLaw, resistanceNetwork, voltageDivider } from './domain'
import type { Quantity } from './domain'
import './toolbox.css'

const quantities: Record<Quantity, { name: string; unit: string }> = {
  V: { name: 'Voltage', unit: 'V' }, I: { name: 'Current', unit: 'A' }, R: { name: 'Resistance', unit: 'Ω' }, P: { name: 'Power', unit: 'W' },
}
const pairs: [Quantity, Quantity][] = [['V', 'I'], ['V', 'R'], ['V', 'P'], ['I', 'R'], ['I', 'P'], ['R', 'P']]
const parse = (s: string) => s.trim() === '' ? NaN : Number(s)
const format = (n: number) => Number(n.toPrecision(6)).toString()

function Field({ label, unit, value, onChange }: { label: string; unit: string; value: string; onChange: (v: string) => void }) {
  return <label className="el-field"><span>{label}</span><span className="el-input"><input type="number" step="any" value={value} onChange={e => onChange(e.target.value)} /><span>{unit}</span></span></label>
}
function ErrorText({ text }: { text: string }) { return <p className="el-error" role="status">{text}</p> }
function Ohms() {
  const [pair, setPair] = useState('VR')
  const [values, setValues] = useState<Record<Quantity, string>>({ V: '12', I: '0.12', R: '100', P: '1.44' })
  const [a, b] = pair.split('') as [Quantity, Quantity]
  const result = ohmsLaw(a, parse(values[a]), b, parse(values[b]))
  return <section className="el-card" id="ohms"><div className="el-card-head"><div><span className="el-number">01 / FUNDAMENTALS</span><h2>Ohm’s law</h2><p>Find the relationship between voltage, current, resistance and power.</p></div><span className="el-symbol">V = IR</span></div>
    <div className="el-workspace"><div><label className="el-field"><span>Known quantities</span><select value={pair} onChange={e => setPair(e.target.value)}>{pairs.map(([x, y]) => <option key={x + y} value={x + y}>{quantities[x].name} + {quantities[y].name}</option>)}</select></label><div className="el-fields">{[a, b].map(q => <Field key={q} label={`${quantities[q].name} (${q})`} unit={quantities[q].unit} value={values[q]} onChange={v => setValues({ ...values, [q]: v })} />)}</div></div>
    <div className="el-result"><span className="el-result-label">CALCULATED VALUES</span>{result.ok ? <div className="el-readings">{(Object.keys(quantities) as Quantity[]).map(q => <div key={q}><span>{quantities[q].name} {q === a || q === b ? '· input' : ''}</span><strong>{format(result.value[q])} <small>{quantities[q].unit}</small></strong></div>)}</div> : <ErrorText text={result.error} />}</div></div>
    <p className="el-note"><b>Model:</b> Ideal passive resistance, using non-negative magnitudes. V = IR and P = VI. Zero voltage or current is supported when resistance is known; an ideal short is excluded.</p></section>
}
function Divider() {
  const [v, setV] = useState('10'), [r1, setR1] = useState('1000'), [r2, setR2] = useState('1000'), [load, setLoad] = useState('')
  const result = voltageDivider(parse(v), parse(r1), parse(r2), load.trim() === '' ? undefined : parse(load))
  return <section className="el-card" id="divider"><div className="el-card-head"><div><span className="el-number">02 / CIRCUITS</span><h2>Voltage divider</h2><p>Calculate the voltage across the lower resistor.</p></div><span className="el-symbol">V<tspan>out</tspan></span></div><div className="el-workspace"><div className="el-fields"><Field label="Input voltage (Vin)" unit="V" value={v} onChange={setV} /><Field label="Upper resistance (R1)" unit="Ω" value={r1} onChange={setR1} /><Field label="Lower resistance (R2)" unit="Ω" value={r2} onChange={setR2} /><Field label="Load resistance (optional)" unit="Ω" value={load} onChange={setLoad} /></div><div className="el-result"><span className="el-result-label">OUTPUT ACROSS R2</span>{result.ok ? <div className="el-large">{format(result.value)} <small>V</small></div> : <ErrorText text={result.error} />}<p className="el-formula">Vout = Vin × Rbottom / (R1 + Rbottom)</p></div></div><p className="el-note"><b>Model:</b> Ideal DC divider with positive resistances. Rbottom is R2 alone, or R2 in parallel with the optional load. This is not a regulated supply.</p></section>
}
function Network({ mode }: { mode: 'series' | 'parallel' }) {
  const [rows, setRows] = useState([{ id: 1, value: '100' }, { id: 2, value: '100' }])
  const [next, setNext] = useState(3)
  const result = resistanceNetwork(rows.map(r => parse(r.value)), mode)
  return <section className="el-card" id={mode}><div className="el-card-head"><div><span className="el-number">{mode === 'series' ? '03' : '04'} / NETWORKS</span><h2>{mode === 'series' ? 'Series' : 'Parallel'} resistance</h2><p>{mode === 'series' ? 'Resistors connected end to end.' : 'Resistors connected across the same two nodes.'}</p></div><span className="el-symbol">{mode === 'series' ? 'R + R' : 'R ∥ R'}</span></div><div className="el-workspace"><div><div className="el-rows">{rows.map((row, index) => <div className="el-row" key={row.id}><Field label={`Resistor ${index + 1}`} unit="Ω" value={row.value} onChange={value => setRows(rows.map(r => r.id === row.id ? { ...r, value } : r))} /><button type="button" className="el-remove" aria-label={`Remove resistor ${index + 1}`} onClick={() => setRows(rows.filter(r => r.id !== row.id))}>Remove</button></div>)}</div><button type="button" className="el-add" onClick={() => { setRows([...rows, { id: next, value: '' }]); setNext(next + 1) }}>+ Add resistor</button></div><div className="el-result"><span className="el-result-label">EQUIVALENT RESISTANCE</span>{result.ok ? <div className="el-large">{format(result.value)} <small>Ω</small></div> : <ErrorText text={result.error} />}<p className="el-formula">{mode === 'series' ? 'Req = R1 + R2 + …' : '1 / Req = 1 / R1 + 1 / R2 + …'}</p></div></div><p className="el-note"><b>Model:</b> Ideal resistors with no tolerance or wiring resistance. {mode === 'parallel' ? 'A 0 Ω branch is an ideal short, giving 0 Ω equivalent resistance.' : 'A 0 Ω resistor contributes no resistance.'}</p></section>
}
export default function LabPage() {
  return <main className="electronics"><div className="el-shell"><header className="el-top"><Link to="/" className="el-back">← <span>Back to OpenLab</span></Link><span className="el-tag">OPENLAB / OL-03</span></header><div className="el-hero"><div><span className="el-kicker">THE ELECTRONICS TOOLBOX</span><h1>Build. Measure. <em>Understand.</em></h1><p>Explore the fundamentals of DC circuits with practical, transparent calculations.</p></div><div className="el-hero-mark" aria-hidden="true"><span>V</span><span>Ω</span><span>A</span><span>W</span></div></div><div className="el-disclaimer"><strong>Educational models</strong><span>These ideal calculations are for learning and estimates, not a verification of component ratings or circuit safety.</span></div><nav className="el-nav" aria-label="Calculator sections"><a href="#ohms">Ohm’s law</a><a href="#divider">Voltage divider</a><a href="#series">Series</a><a href="#parallel">Parallel</a></nav><div className="el-section-title"><div><span className="el-kicker">THE WORKBENCH</span><h2>Core calculators</h2></div><p>Enter values to calculate instantly · SI units</p></div><div className="el-stack"><Ohms /><Divider /><Network mode="series" /><Network mode="parallel" /></div><footer className="el-footer"><span>OPENLAB / ELECTRONICS TOOLBOX</span><span>Advanced simulation and Maker Studio are future work.</span></footer></div></main>
}
