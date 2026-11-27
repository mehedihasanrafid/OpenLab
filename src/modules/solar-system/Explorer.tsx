import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Compass, Minus, Pause, Play, Plus, RotateCcw } from 'lucide-react'
import { Scene, portrait } from './Scene'
import { bodies, clamp, defaultCamera } from './model'
import './solar.css'

export default function Explorer() {
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>(() => {
    try { const saved = localStorage.getItem('openlab-theme'); return saved === 'light' || saved === 'dark' ? saved : 'system' } catch { return 'system' }
  })
  const [selected, select] = useState(6)
  const [map, setMap] = useState(false)
  const [camera, setCamera] = useState(defaultCamera)
  const [speed, setSpeed] = useState(1)
  const [playing, setPlaying] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches)
  const body = bodies[selected]

  useEffect(() => {
    const media = matchMedia('(prefers-color-scheme: dark)')
    const apply = () => { document.documentElement.dataset.theme = theme === 'system' ? (media.matches ? 'dark' : 'light') : theme }
    apply()
    media.addEventListener('change', apply)
    try { localStorage.setItem('openlab-theme', theme) } catch { /* preference is optional */ }
    return () => media.removeEventListener('change', apply)
  }, [theme])

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const changed = () => { if (media.matches) setPlaying(false) }
    media.addEventListener('change', changed)
    return () => media.removeEventListener('change', changed)
  }, [])

  function orbit(amount: number) {
    setCamera(value => ({ ...value, yaw: value.yaw + amount }))
  }
  function tilt(amount: number) {
    setCamera(value => ({ ...value, elevation: clamp(value.elevation + amount, .17, 1.44) }))
  }
  function zoom(amount: number) {
    setCamera(value => ({ ...value, zoom: clamp(value.zoom + amount, .65, 1.8) }))
  }
  return <main className="solar-lab"><div className="solar-shell">
    <header className="solar-top"><Link to="/"><ArrowLeft size={16}/> Back to OpenLab</Link><div className="solar-top-actions"><span>OL–04 / ASTRONOMY</span><label htmlFor="solar-theme">Theme</label><select id="solar-theme" value={theme} onChange={event => setTheme(event.target.value as typeof theme)}><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select></div></header>
    <h1>Solar System <em>Explorer</em></h1>
    <p className="solar-intro">Choose a world to learn about it. Drag the orbit view to see the planets from another angle.</p>
    <div className="solar-workbench">
      <section className="solar-view" aria-label="Orbital scene">
        <div className="solar-viewbar"><span><Compass size={16}/> System view</span>
          <div className="solar-switch">{['3D orbit', '2D map'].map((label, i) =>
            <button key={label} aria-pressed={map === Boolean(i)} onClick={() => setMap(Boolean(i))}>{label}</button>)}</div>
        </div>
        <div className="solar-sky"><Scene selected={selected} select={select} camera={camera} setCamera={setCamera}
          playing={playing} speed={speed} map={map}/></div>
        <p className="solar-note"><strong>Illustrative model</strong> · Sizes, distances, orbital speeds and positions are adjusted for viewing.</p>
        <div className="solar-controls">
          <button className="solar-play" onClick={() => setPlaying(!playing)}>{playing ? <Pause size={16}/> : <Play size={16}/>} {playing ? 'Pause' : 'Play'}</button>
          <label>Speed <select value={speed} onChange={event => setSpeed(Number(event.target.value))}>
            {[.25, 1, 2, 4].map(rate => <option key={rate} value={rate}>{rate}×</option>)}</select></label>
          <button className="solar-reset" onClick={() => { setCamera(defaultCamera); setMap(false) }}><RotateCcw size={15}/> Reset view</button>
        </div>
        {!map && <div className="solar-camera" aria-label="Camera controls">
          <span>Orbit</span><button aria-label="Orbit left" onClick={() => orbit(-.22)}>←</button><button aria-label="Orbit right" onClick={() => orbit(.22)}>→</button>
          <span>Tilt</span><button aria-label="Tilt down" onClick={() => tilt(-.15)}>↓</button><button aria-label="Tilt up" onClick={() => tilt(.15)}>↑</button>
          <span>Zoom</span><button aria-label="Zoom out" onClick={() => zoom(-.15)}><Minus size={15}/></button><button aria-label="Zoom in" onClick={() => zoom(.15)}><Plus size={15}/></button>
        </div>}
      </section>
      <aside className="solar-inspector" aria-label="Selected body">
        <label htmlFor="solar-body">Explore a body</label>
        <select id="solar-body" value={selected} onChange={event => select(Number(event.target.value))}>
          {bodies.map((item, i) => <option key={item.id} value={i}>{item.name}</option>)}</select>
        <div className="solar-portrait"><img src={portrait(body.id)} alt=""/></div>
        <div aria-live="polite"><p className="solar-kind">{body.kind}{selected > 0 && ` · Planet ${selected} of 8`}</p>
          <h2>{body.name}</h2><p className="solar-fact">{body.fact}</p>
          <dl><dt>{body.feature}</dt><dd>{body.value}</dd></dl>
          <a className="solar-source" href={`https://science.nasa.gov/${body.id}/facts/`}>NASA {body.name} facts <ArrowUpRight size={15}/></a>
        </div>
      </aside>
    </div>
  </div></main>
}

