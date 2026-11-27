import { useState } from 'react'
import { Link } from 'react-router-dom'
import { baseNames, bases, divisionSteps, formatInteger, MAX_DIGITS, parseInteger, placeValues } from './domain'
import type { Base } from './domain'
import './style.css'

const examples: { label: string; value: string; from: Base; to: Base }[] = [
  { label: 'A byte · 255', value: '255', from: 10, to: 2 },
  { label: 'Hex · FF', value: 'FF', from: 16, to: 10 },
  { label: 'Negative · −13', value: '-13', from: 10, to: 2 },
]
export default function LabPage() {
  const [input, setInput] = useState('13')
  const [from, setFrom] = useState<Base>(10)
  const [to, setTo] = useState<Base>(2)
  const parsed = parseInteger(input, from)
  const places = parsed.ok ? placeValues(parsed.digits, from) : []
  const divisions = parsed.ok ? divisionSteps(parsed.value, to) : []
  function reset() { setInput('13'); setFrom(10); setTo(2) }
  return <main className="ns"><div className="ns-shell">
    <header className="ns-top"><Link to="/" className="ns-back">← Back to OpenLab</Link><span>OPENLAB / 10</span></header>
    <section className="ns-hero"><div><span className="ns-eyebrow">A FRESH WAY TO SEE NUMBERS</span><h1>Number Systems <em>Playground.</em></h1><p>Same number, different outfit. Explore how bases put digits to work.</p></div><div className="ns-decor" aria-hidden="true"><span>01</span><span>✳</span><span>F</span></div></section>
    <div className="ns-grid"><section className="ns-card ns-workspace" aria-labelledby="convert-title"><div className="ns-heading"><div><span className="ns-kicker">01 / TRY IT OUT</span><h2 id="convert-title">Meet your number</h2></div><button className="ns-reset" onClick={reset}>↺ Reset</button></div><p className="ns-intro">Choose a starting base, then type an integer. Your answer updates as you go.</p>
      <div className="ns-fields"><label>Starting base<select value={from} onChange={e => setFrom(Number(e.target.value) as Base)}>{bases.map(base => <option key={base} value={base}>{baseNames[base]} · base {base}</option>)}</select></label><label>Convert to<select value={to} onChange={e => setTo(Number(e.target.value) as Base)}>{bases.map(base => <option key={base} value={base}>{baseNames[base]} · base {base}</option>)}</select></label></div>
      <label className="ns-input-label" htmlFor="ns-number">Your number <span>BASE {from}</span></label><input id="ns-number" className="ns-input" type="text" value={input} spellCheck={false} autoComplete="off" onChange={e => setInput(e.target.value)} aria-invalid={!parsed.ok} aria-describedby="ns-input-help ns-error" /><p id="ns-input-help" className="ns-hint">Digits: {from === 16 ? '0–9 and A–F' : `0–${from - 1}`}. Up to {MAX_DIGITS} digits; an optional leading minus sign is supported.</p><p id="ns-error" className="ns-error" role="status">{!parsed.ok ? parsed.error : ''}</p>
      <div className="ns-result" aria-live="polite"><span>YOUR ANSWER · {baseNames[to].toUpperCase()}</span><strong>{parsed.ok ? formatInteger(parsed.value, to) : '—'}</strong><small>base {to}</small></div>
      <div className="ns-examples"><strong>Try an example</strong><div>{examples.map(example => <button key={example.label} onClick={() => { setInput(example.value); setFrom(example.from); setTo(example.to) }}>{example.label} ↗</button>)}</div></div>
      <div className="ns-all"><span className="ns-kicker">ONE VALUE, FOUR WAYS</span><div>{bases.map(base => <div key={base}><span>{baseNames[base]} <small>/{base}</small></span><strong>{parsed.ok ? formatInteger(parsed.value, base) : '—'}</strong></div>)}</div></div>
    </section><section className="ns-card ns-learn" aria-labelledby="learn-title"><span className="ns-kicker">02 / SEE HOW IT WORKS</span><h2 id="learn-title">Let’s break it down</h2><p className="ns-intro">Each position is worth a power of the base. Start at the right with power zero.</p>
      {!parsed.ok ? <div className="ns-empty">Enter a valid number to see its place values and conversion steps.</div> : <>
        <div className="ns-section-head"><span className="ns-number-badge">1</span><div><h3>Read the place values</h3><p>Each digit × its place value gives its contribution.</p></div></div>
        <div className="ns-places" aria-label="Place values, from left to right">{places.map((place, index) => <div className="ns-place" key={index}><span>{from}<sup>{place.power}</sup></span><strong>{place.digit}</strong><small>× {place.placeValue.toString()}</small><b>= {place.contribution.toString()}</b></div>)}</div>
        <p className="ns-explain">Add the contributions to get <strong>{(parsed.value < 0n ? -parsed.value : parsed.value).toString()} in decimal</strong>.{parsed.negative ? ` The minus sign makes the value ${parsed.value.toString()}.` : ''}</p>
        <div className="ns-section-head"><span className="ns-number-badge coral">2</span><div><h3>Build the base {to} answer</h3><p>Divide the magnitude by {to}. Keep each remainder.</p></div></div>
        <div className="ns-division" role="region" aria-label="Division steps" tabIndex={0}><table><thead><tr><th>Divide</th><th>Quotient</th><th>Remainder</th></tr></thead><tbody>{divisions.map((step, index) => <tr key={index}><td>{step.dividend.toString()} ÷ {to}</td><td>{step.quotient.toString()}</td><td>{step.remainder}{step.digit !== String(step.remainder) ? ` = ${step.digit}` : ''}</td></tr>)}</tbody></table></div>
        <p className="ns-explain">Read the remainders <strong>from bottom to top</strong>: {divisions.map(s => s.digit).reverse().join('')}.{parsed.negative ? ' Put the minus sign back in front.' : ''} That gives <strong>{formatInteger(parsed.value, to)} in base {to}</strong>.</p>
      </>}
    </section></div><footer className="ns-footer"><span>MADE FOR CURIOUS MINDS ✳</span><span>Integers only · Negative values use a minus sign, not fixed-width two’s complement.</span></footer>
  </div></main>
}
