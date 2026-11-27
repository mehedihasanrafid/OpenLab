import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BookOpen, Sparkles } from 'lucide-react'
import { calculateVectors, parseCoordinate } from './vector'
import type { Vector } from './vector'
import './style.css'

const tracks = ['Mathematical Foundations', 'Artificial Intelligence', 'Machine Learning', 'Deep Learning', 'Natural Language Processing', 'Computer Vision', 'Generative AI & LLMs', 'Reinforcement Learning', 'Data Science', 'Graph Machine Learning', 'AI Engineering & MLOps', 'Research & Projects']
const lessons = ['Scalars, vectors and tensors', 'Vector geometry', 'Matrices and linear maps', 'Linear systems and least squares', 'Eigenvalues and eigenvectors', 'SVD and PCA', 'Single-variable calculus', 'Multivariate calculus', 'Chain rule and autodiff', 'Probability', 'Bayes theorem', 'Random variables and expectation', 'Common distributions', 'Statistical inference', 'Information theory', 'Mathematical optimization', 'Numerical stability', 'Similarity and distance']
const initial = ['3', '4', '4', '0']
const fmt = (n: number) => Number(n.toFixed(2)).toString()
const pair = (v: Vector) => `(${fmt(v[0])}, ${fmt(v[1])})`

function Explorer() {
  const [values, setValues] = useState(initial)
  const numbers = values.map(parseCoordinate)
  const valid = numbers.every(n => n !== null)
  const a: Vector = [numbers[0] ?? 0, numbers[1] ?? 0]
  const b: Vector = [numbers[2] ?? 0, numbers[3] ?? 0]
  const result = valid ? calculateVectors(a, b) : null
  const point = (v: Vector) => `${110 + v[0] * 9},${110 - v[1] * 9}`
  return <section className="aa-explorer" aria-labelledby="explorer-title">
    <div className="aa-section-label">INTERACTIVE · COMPUTED</div>
    <h3 id="explorer-title">Try the vectors yourself</h3>
    <p>Change the coordinates and see the calculation update. Each coordinate can be from −10 to 10.</p>
    <div className="aa-lab">
      <div className="aa-plot-wrap">
        {result ? <svg viewBox="0 0 220 220" role="img" aria-label={`Vector a ${pair(a)}, vector b ${pair(b)}${result.projection ? `, projection of a onto b ${pair(result.projection)}` : ''}. Numerical results follow the diagram.`}>
          <defs><pattern id="aa-grid" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M 9 0 L 0 0 0 9" fill="none" stroke="#e7e2d8" strokeWidth="0.7" /></pattern><marker id="aa-arrow-a" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0 0 L5 2.5 L0 5z" fill="#5746b2" /></marker><marker id="aa-arrow-b" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0 0 L5 2.5 L0 5z" fill="#c15b3a" /></marker></defs>
          <rect width="220" height="220" fill="url(#aa-grid)" /><path d="M20 110H200 M110 20V200" stroke="#a6a19a" strokeWidth="1" /><text x="200" y="106">x</text><text x="114" y="23">y</text><text x="113" y="121">0</text>
          {result.projection && <><line x1={point(a).split(',')[0]} y1={point(a).split(',')[1]} x2={point(result.projection).split(',')[0]} y2={point(result.projection).split(',')[1]} stroke="#24806b" strokeWidth="2" strokeDasharray="4 3" /><circle cx={110 + result.projection[0] * 9} cy={110 - result.projection[1] * 9} r="3" fill="#24806b" /></>}
          {(a[0] !== 0 || a[1] !== 0) && <line x1="110" y1="110" x2={110 + a[0] * 9} y2={110 - a[1] * 9} stroke="#5746b2" strokeWidth="3" markerEnd="url(#aa-arrow-a)" />}
          {(b[0] !== 0 || b[1] !== 0) && <line x1="110" y1="110" x2={110 + b[0] * 9} y2={110 - b[1] * 9} stroke="#c15b3a" strokeWidth="3" markerEnd="url(#aa-arrow-b)" />}
        </svg> : <div className="aa-plot-empty">Enter valid coordinates to see the diagram.</div>}
        <div className="aa-legend"><span>● a</span><span>● b</span><span>● projection</span></div>
      </div>
      <div className="aa-controls"><div className="aa-inputs">{values.map((value, i) => <label key={i}>{['a x', 'a y', 'b x', 'b y'][i]}<input type="number" min="-10" max="10" step="any" value={value} aria-invalid={numbers[i] === null} onChange={e => setValues(old => old.map((v, j) => j === i ? e.target.value : v))} /></label>)}</div>
        {!valid && <p className="aa-error" role="alert">Enter a finite number from −10 to 10 in each field.</p>}
        <button className="aa-reset" onClick={() => setValues([...initial])}>Reset example</button>
        {result && <dl className="aa-results"><div><dt>Dot product</dt><dd>{fmt(result.dot)}</dd></div><div><dt>Lengths |a|, |b|</dt><dd>{fmt(result.normA)}, {fmt(result.normB)}</dd></div><div><dt>Cosine similarity</dt><dd>{result.cosine === null ? 'Undefined: zero vector' : fmt(result.cosine)}</dd></div><div><dt>Angle</dt><dd>{result.angle === null ? 'Undefined: zero vector' : `${fmt(result.angle)}°`}</dd></div><div><dt>Projection of a onto b</dt><dd>{result.projection ? pair(result.projection) : 'Undefined: b is zero'}</dd></div><div><dt>Residual</dt><dd>{result.residual ? pair(result.residual) : 'Undefined: b is zero'}</dd></div><div><dt>Distance</dt><dd>{fmt(result.distance)}</dd></div></dl>}
      </div>
    </div>
  </section>
}

function Lesson({ onBack }: { onBack: () => void }) {
  return <><div className="aa-breadcrumb"><button onClick={onBack}><ArrowLeft size={16} /> Academy overview</button><span>/</span><span>Mathematical Foundations</span></div>
    <article className="aa-article"><div className="aa-section-label">AI-01 · LESSON 02 · BEGINNER</div><h1>Get to know vectors.</h1><p className="aa-lede">Vectors give us a way to describe direction and size—and a useful language for working with data in AI.</p><div className="aa-meta"><span>Vector geometry</span><span>Original draft · review pending</span></div>
      <div className="aa-callout"><strong>Before we begin</strong><p>A scalar is one number. A vector is an ordered list of numbers: a = (3, 4) has an x-coordinate of 3 and a y-coordinate of 4. Its coordinates can describe a point or an arrow from the origin. The introductory tensors lesson is still being built.</p></div>
      <h2>What can a vector tell us?</h2><p>Think of a vector as an arrow. Its length tells us its magnitude; its direction tells us where it points. In machine learning, vectors can represent a sample, model parameters, or an embedding. Their axes do not have to represent physical directions.</p>
      <p>For two vectors with the same number of coordinates, multiply matching coordinates and add the results. This is the <strong>dot product</strong>, a single number:</p><div className="aa-formula">a · b = a₁b₁ + a₂b₂</div><p>For nonzero vectors, a positive dot product means they point broadly in the same direction, a negative one means opposite directions, and zero means they are perpendicular. The result depends on their lengths too.</p>
      <h2>Length, angle, and projection</h2><p>The Euclidean length (or L2 norm) of a = (a₁, a₂) is √(a₁² + a₂²). The L1 norm adds the absolute coordinate values instead. Distance between a and b is the length of a − b. Dividing a nonzero vector by its length gives a unit vector.</p><p><strong>Cosine similarity</strong> divides the dot product by both lengths, isolating directional alignment. It ranges from −1 to 1 for nonzero vectors. The angle is arccos(cosine). A zero vector has no direction, so its cosine and angle are undefined.</p><div className="aa-formula">cosine = (a · b) / (|a| |b|)</div><p>A <strong>projection</strong> is the closest point to a on the line through b. For nonzero b, multiply b by (a · b) / (b · b). The leftover vector, called the residual, is perpendicular to b.</p>
      <div className="aa-example"><span className="aa-section-label">WORKED EXAMPLE</span><h2>Let’s work one out.</h2><p>Take a = (3, 4) and b = (4, 0).</p><ol><li>Dot product: 3 × 4 + 4 × 0 = <strong>12</strong>.</li><li>Lengths: |a| = √(9 + 16) = <strong>5</strong>; |b| = <strong>4</strong>.</li><li>Cosine: 12 / (5 × 4) = <strong>0.6</strong>, so the angle is about <strong>53.13°</strong>.</li><li>Projection multiplier: 12 / 16 = 0.75. The projection is <strong>(3, 0)</strong>; the residual is (0, 4), perpendicular to b.</li><li>Distance: √((3 − 4)² + (4 − 0)²) = <strong>√17</strong>.</li></ol></div>
      <Explorer />
      <h2>Why does this matter for AI?</h2><p>Cosine similarity can compare the directions of embeddings. If all vectors have unit length, cosine and Euclidean distance give equivalent rankings apart from ties; without normalization they can differ. Similarity alone does not guarantee factual correctness or relevance.</p>
      <div className="aa-practice"><span className="aa-section-label">YOUR TURN</span><h2>Try a quick check</h2><p>What is the projection of (2, 3) onto (1, 1)? Why can two vectors have cosine 1 but a nonzero distance?</p><details><summary>Reveal the answers</summary><p>The multiplier is 5/2, so the projection is (2.5, 2.5). Vectors can point in the same direction but have different lengths.</p></details></div>
      <h2>Sources &amp; further reading</h2><p>Adapted from the original OpenLab Academy note <strong>AI-01-L02: Vector Geometry — Dot Product, Norms and Projections</strong>, version 0.1. Its numerical Python fixture was checked in the vault; independent editorial review is pending.</p><ul><li>Deisenroth, Faisal and Ong, <a href="https://doi.org/10.1017/9781108679930">Mathematics for Machine Learning</a>, analytic geometry.</li><li><a href="https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/">MIT OpenCourseWare: Linear Algebra</a>, supplementary course.</li></ul><button className="aa-text-button" onClick={onBack}><ArrowLeft size={16} /> Back to Academy overview</button>
    </article></>
}

export default function LabPage() {
  const [view, setView] = useState<'overview' | 'lesson'>('overview')
  const open = (next: 'overview' | 'lesson') => { setView(next); window.scrollTo(0, 0) }
  return <main className="aa"><div className="aa-shell"><header className="aa-top"><Link to="/" className="aa-home"><ArrowLeft size={16} /> OpenLab</Link><button className="aa-brand" onClick={() => open('overview')}><span className="aa-brand-icon"><Sparkles size={18} /></span> AI Academy</button><span className="aa-top-note">A little curiosity goes a long way ✳</span></header>
    {view === 'lesson' ? <Lesson onBack={() => open('overview')} /> : <><section className="aa-hero"><div><div className="aa-section-label">WELCOME TO AI ACADEMY <span>✳</span></div><h1>Big ideas.<br /><em>Small steps.</em></h1><p>AI is a big world. Start with one idea, play with it, and see where your curiosity takes you.</p><button className="aa-primary" onClick={() => open('lesson')}>Start learning <ArrowRight size={18} /></button><span className="aa-hero-note">No experience needed</span></div><div className="aa-hero-art" aria-hidden="true"><span className="aa-art-star">✳</span><span className="aa-art-circle">a</span><span className="aa-art-arrow">↗</span><span className="aa-art-caption">YOUR FIRST<br />AHA! MOMENT</span></div></section>
      <section className="aa-feature"><div className="aa-feature-icon"><BookOpen size={24} /></div><div><div className="aa-section-label">YOUR FIRST LESSON · AI-01</div><h2>Meet vector geometry</h2><p>Discover how arrows, angles, and a little multiplication help us understand data.</p></div><button className="aa-feature-link" onClick={() => open('lesson')}>Explore lesson <ArrowRight size={18} /></button></section>
      <section className="aa-tracks"><div className="aa-section-heading"><div><div className="aa-section-label">THE BIG PICTURE</div><h2>Find your path.</h2><p>12 tracks to explore, one concept at a time.</p></div><span className="aa-count">01 / 12 STARTED</span></div><div className="aa-grid">{tracks.map((name, i) => <div className={`aa-card ${i === 0 ? 'aa-card-active' : ''}`} key={name}><div className="aa-card-top"><span>AI-{String(i + 1).padStart(2, '0')}</span><span>{i === 0 ? '1 LESSON READY' : 'UNFINISHED'}</span></div><h3>{name}</h3>{i === 0 ? <button onClick={() => open('lesson')}>Start with vectors <ArrowRight size={15} /></button> : <p>Lessons coming later</p>}</div>)}</div></section>
      <section className="aa-lesson-list"><div><div className="aa-section-label">AI-01 · MATHEMATICAL FOUNDATIONS</div><h2>A peek at the path</h2><p>Start with vectors; the rest of this track is still being built.</p></div><div className="aa-lessons">{lessons.map((name, i) => <div key={name}><span>{String(i + 1).padStart(2, '0')}</span><strong>{name}</strong>{i === 1 ? <button onClick={() => open('lesson')}>Open lesson <ArrowRight size={14} /></button> : <small>Unfinished</small>}</div>)}</div></section></>}
    <footer className="aa-footer"><span>Made for curious minds ✳</span><Link to="/">Back to OpenLab <ArrowRight size={15} /></Link></footer></div></main>
}
