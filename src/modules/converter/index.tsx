import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRightLeft, Check, Copy, RotateCcw, Ruler, Scale, Thermometer, Square, Box, Clock3, Gauge, HardDrive } from 'lucide-react'
import { categories, convert, formatValue } from './conversions'
import './converter.css'

const icons = [Ruler, Scale, Thermometer, Square, Box, Clock3, Gauge, HardDrive]

export default function ConverterLab() {
  const [categoryId, setCategoryId] = useState('length')
  const [fromId, setFromId] = useState('km')
  const [toId, setToId] = useState('m')
  const [input, setInput] = useState('1')
  const [copyMessage, setCopyMessage] = useState('')
  const category = categories.find(item => item.id === categoryId)!
  const from = category.units.find(unit => unit.id === fromId)!
  const to = category.units.find(unit => unit.id === toId)!
  const result = convert(input, category, from, to)

  function chooseCategory(id: string) {
    const next = categories.find(item => item.id === id)!
    setCopyMessage('')
    setCategoryId(id)
    setFromId(next.units[0].id)
    setToId(next.units[1].id)
  }
  async function copyResult() {
    if (result.kind !== 'ok') return
    try {
      await navigator.clipboard.writeText(`${formatValue(result.value)} ${to.symbol}`)
      setCopyMessage('Result copied.')
    } catch {
      setCopyMessage('Could not copy. Select the result to copy it manually.')
    }
  }
  function swap() {
    setCopyMessage('')
    if (result.kind === 'ok') setInput(String(result.value))
    setFromId(toId)
    setToId(fromId)
  }
  return <main className="converter">
    <div className="converter-shell">
      <header className="converter-top"><Link to="/" className="converter-back"><ArrowLeft size={16} aria-hidden="true" /> Back to OpenLab</Link><span>OPENLAB / OL-02</span></header>
      <div className="converter-heading"><div><div className="converter-kicker"><span /> THE EVERYDAY TOOLKIT</div><h1>Universal <em>Converter.</em></h1><p>One place for the conversions you need. Choose a category, enter a value, and let the numbers do the talking.</p></div><div className="converter-heading-mark" aria-hidden="true"><ArrowRightLeft size={42}/><span>CONVERT<br/>WITH CLARITY</span></div></div>
      <div className="converter-layout">
        <aside className="converter-categories"><div className="converter-section-label">01 <span>CHOOSE A CATEGORY</span></div><div className="converter-category-list">{categories.map((item, i) => { const Icon = icons[i]; return <button key={item.id} type="button" aria-pressed={item.id === categoryId} onClick={() => chooseCategory(item.id)}><Icon size={18} aria-hidden="true"/><span>{item.name}</span>{item.id === categoryId && <Check size={15} aria-hidden="true"/>}</button> })}</div><div className="converter-sidebar-note"><span>✳</span><p><strong>Ready when you are.</strong><br/>Conversions happen instantly, right in your browser.</p></div></aside>
        <section className="converter-workspace" aria-labelledby="workspace-title"><div className="converter-workspace-head"><div><div className="converter-section-label">02 <span>CONVERSION WORKSPACE</span></div><h2 id="workspace-title">{category.name}</h2><p>{category.description}</p></div><span className="converter-live"><i/> INSTANT RESULT</span></div>
          <div className="converter-fields"><div className="converter-field"><label htmlFor="converter-input">From <span>INPUT VALUE</span></label><input id="converter-input" type="text" inputMode="decimal" value={input} onChange={event => { setInput(event.target.value); setCopyMessage('') }} aria-invalid={result.kind === 'error'} aria-describedby="converter-message" spellCheck={false}/><label className="converter-select-label" htmlFor="converter-from">From unit</label><select id="converter-from" value={fromId} onChange={event => { setFromId(event.target.value); setCopyMessage('') }}>{category.units.map(unit => <option value={unit.id} key={unit.id}>{unit.label} ({unit.symbol})</option>)}</select></div>
          <button className="converter-swap" type="button" onClick={swap} aria-label="Swap units" title="Swap units"><ArrowRightLeft size={19} aria-hidden="true"/></button>
          <div className="converter-field converter-result"><label htmlFor="converter-to">To <span>CONVERTED VALUE</span></label><output aria-live="polite" aria-atomic="true">{result.kind === 'ok' ? formatValue(result.value) : '—'}</output><label className="converter-select-label" htmlFor="converter-to">To unit</label><select id="converter-to" value={toId} onChange={event => { setToId(event.target.value); setCopyMessage('') }}>{category.units.map(unit => <option value={unit.id} key={unit.id}>{unit.label} ({unit.symbol})</option>)}</select></div></div>
          <div id="converter-message" className={result.kind === 'error' ? 'converter-message error' : 'converter-message'} role="status">{result.kind === 'error' ? result.message : result.kind === 'empty' ? 'Enter a value to see your result.' : `${input} ${from.symbol} = ${formatValue(result.value)} ${to.symbol}`}</div>
          <div className="converter-actions"><button type="button" onClick={copyResult} disabled={result.kind !== 'ok'}><Copy size={15} aria-hidden="true"/> Copy result</button><button type="button" onClick={() => { setInput(''); setCopyMessage('') }}><RotateCcw size={15} aria-hidden="true"/> Clear</button><span role="status">{copyMessage}</span></div>
          <div className="converter-info"><div className="converter-info-icon">i</div><div><strong>Good to know</strong><p>{category.id === 'storage' ? 'A byte is 8 bits. Decimal kB uses 1,000 bytes; binary KiB uses 1,024 bytes.' : category.id === 'temperature' ? 'These are absolute temperatures. Values below absolute zero are not supported.' : category.id === 'volume' ? 'The gallon shown is the US liquid gallon.' : category.id === 'time' ? 'A day is 24 hours and a week is 7 days; calendar months are not fixed durations.' : 'Results are displayed to 10 significant digits and may be rounded.'}</p></div></div>
        </section>
      </div>
      <footer className="converter-footer"><span>OL-02 <b> / </b> UNIVERSAL CONVERTER</span><span>Definitions: <a href="https://www.bipm.org/en/si-brochure-9">BIPM SI</a> · <a href="https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors">NIST SP 811</a> · <a href="https://www.nist.gov/pml/owm/metric-si-prefixes">NIST prefixes</a></span></footer>
    </div>
  </main>
}
