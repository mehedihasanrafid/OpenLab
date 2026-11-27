import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight, Atom, Compass, FlaskConical, Monitor, Moon, Search, Sun, X } from 'lucide-react'
import { labs } from '../labs'

type Theme = 'light' | 'dark' | 'system'
const categories = ['All labs', 'Science', 'Mathematics', 'Engineering', 'Computing', 'Artificial Intelligence', 'Design']

function initialTheme(): Theme {
  try {
    const saved = localStorage.getItem('openlab-theme')
    return saved === 'light' || saved === 'dark' ? saved : 'system'
  } catch {
    return 'system'
  }
}

export default function Home() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All labs')
  const [theme, setTheme] = useState<Theme>(initialTheme)

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      document.documentElement.dataset.theme = theme === 'system' ? (media.matches ? 'dark' : 'light') : theme
    }
    apply()
    media.addEventListener('change', apply)
    try {
      localStorage.setItem('openlab-theme', theme)
    } catch {
      /* preferences are optional */
    }
    return () => media.removeEventListener('change', apply)
  }, [theme])

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return labs.filter((lab) => {
      const matchesCategory = category === 'All labs' || lab.category === category
      const searchable = `${lab.id} ${lab.name} ${lab.category} ${lab.description} ${(lab.keywords ?? []).join(' ')}`.toLowerCase()
      return matchesCategory && searchable.includes(normalized)
    })
  }, [query, category])

  return (
    <>
      <header className="header">
        <div className="container nav">
          <Link className="brand" to="/" aria-label="OpenLab home">
            <span className="brand-icon">
              <Atom size={22} />
            </span>
            open<span>lab</span>
            <i>.</i>
          </Link>
          <nav aria-label="Main navigation">
            <a href="#labs">Explore labs</a>
            <a href="#about">About</a>
          </nav>
          <div className="theme-control">
            <label className="sr-only" htmlFor="theme">
              Color theme
            </label>
            {theme === 'dark' ? <Moon size={16} /> : theme === 'light' ? <Sun size={16} /> : <Monitor size={16} />}
            <select id="theme" value={theme} onChange={(e) => setTheme(e.target.value as Theme)}>
              <option value="system">System</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </div>
        </div>
      </header>

      <main>
        <section className="hero container">
          <div className="hero-copy">
            <div className="pill">
              <span /> A SPACE FOR CURIOUS MINDS
            </div>
            <h1>
              Big ideas start
              <br />
              with <em>curiosity.</em>
            </h1>
            <p>
              Explore science, technology and the world around you. One question, one experiment, one discovery at a
              time.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#labs">
                Explore the labs <ArrowDown size={17} />
              </a>
              <span>
                <span className="tiny-spark">✳</span> Made for the endlessly curious
              </span>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="orbit orbit-one">
              <b />
              <i />
            </div>
            <div className="orbit orbit-two">
              <b />
              <i />
            </div>
            <div className="orbit orbit-three">
              <b />
            </div>
            <div className="art-core">
              <Atom size={68} strokeWidth={1} />
            </div>
            <div className="art-label label-one">
              <span>✳</span> IDEAS IN MOTION
            </div>
            <div className="art-label label-two">
              <span>✦</span> STAY CURIOUS
            </div>
            <div className="art-dot dot-one" />
            <div className="art-dot dot-two" />
            <div className="art-cross">+</div>
          </div>
        </section>

        <section className="catalog" id="labs">
          <div className="container">
            <div className="section-heading">
              <div>
                <div className="eyebrow">
                  <span className="section-dot" /> YOUR NEXT DISCOVERY
                </div>
                <h2>
                  Find your field of wonder<span>.</span>
                </h2>
                <p>Pick a subject and see where your curiosity takes you.</p>
              </div>
              <div className="catalog-count">
                <strong>{labs.length}</strong>
                <span>
                  parent modules
                  <br />
                  to explore
                </span>
              </div>
            </div>

            <div className="toolbar">
              <div className="filters" aria-label="Filter by category">
                {categories.map((c) => (
                  <button
                    key={c}
                    className={category === c ? 'active' : ''}
                    aria-pressed={category === c}
                    onClick={() => setCategory(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <div className="search">
                <Search size={19} />
                <label htmlFor="search" className="sr-only">
                  Search labs
                </label>
                <input
                  id="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search labs or tracks..."
                />
                {query && (
                  <button onClick={() => setQuery('')} aria-label="Clear search">
                    <X size={17} />
                  </button>
                )}
              </div>
            </div>

            <div className="results-line" aria-live="polite">
              <span>
                {filtered.length} {filtered.length === 1 ? 'LAB' : 'LABS'} TO EXPLORE
              </span>
              <span>CHOOSE YOUR ADVENTURE</span>
            </div>

            <div className="grid">
              {filtered.map((lab) => {
                const Icon = lab.icon
                const isPreview = lab.status === 'early-preview'
                return (
                  <Link to={`/labs/${lab.slug}`} className={`lab-card ${lab.color}`} key={lab.slug}>
                    <div className="card-top">
                      <span className="lab-icon">
                        <Icon size={25} strokeWidth={1.6} />
                      </span>
                      <ArrowUpRight className="card-arrow" size={19} />
                    </div>
                    <div>
                      <span className="card-category">
                        {lab.id} · {lab.category}
                      </span>
                      <h3>{lab.name}</h3>
                      <p>{lab.description}</p>
                    </div>
                    <div className="card-bottom">
                      <span style={isPreview ? { color: 'var(--accent)' } : undefined}>
                        {lab.statusLabel ?? 'COMING SOON'}
                      </span>
                      <span>
                        {isPreview ? 'Open lab' : 'Explore space'} <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </Link>
                )
              })}
            </div>

            {filtered.length === 0 && (
              <div className="empty">
                <Compass size={28} />
                <h3>No labs found</h3>
                <p>Try another search or category.</p>
                <button
                  onClick={() => {
                    setQuery('')
                    setCategory('All labs')
                  }}
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="about container" id="about">
          <div className="about-icon">
            <FlaskConical size={24} />
          </div>
          <div>
            <span className="eyebrow">A LITTLE ABOUT OPENLAB</span>
            <h2>Built for the joy of figuring things out.</h2>
            <p>
              OpenLab is a growing collection of 15 browser-first spaces for science, engineering, computing, AI and
              design. Labs are rolling out one working slice at a time.
            </p>
          </div>
          <a href="#labs">
            Find a lab <ArrowUpRight size={17} />
          </a>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <div className="brand footer-brand">
            <span className="brand-icon">
              <Atom size={19} />
            </span>
            open<span>lab</span>
            <i>.</i>
          </div>
          <p>Made for curious minds, everywhere.</p>
          <a href="#top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  )
}
