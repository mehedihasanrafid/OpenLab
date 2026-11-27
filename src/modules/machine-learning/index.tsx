import { Link } from 'react-router-dom'
import { ArrowLeft, Construction } from 'lucide-react'

export default function LabPage() {
  return (
    <main className="placeholder">
      <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
        <Link className="back-link" to="/labs/ai-academy">
          <ArrowLeft size={18} /> Back to AI Academy
        </Link>
        <Link className="back-link" to="/">
          OpenLab Home
        </Link>
      </div>
      <div className="placeholder-content">
        <div className="placeholder-icon">
          <Construction size={32} />
        </div>
        <span className="eyebrow">OL-11 AI ACADEMY · TRACK AI-03 · PLANNED</span>
        <h1 style={{ fontSize: 'clamp(2.2rem, 5.5vw, 3.8rem)' }}>Machine Learning</h1>
        <p>
          Machine Learning is Track AI-03 inside OpenLab AI Academy (OL-11). This legacy route is preserved for
          compatibility while the interactive track and notes are planned.
        </p>
        <Link className="primary-button" to="/labs/ai-academy">
          Open AI Academy Overview
        </Link>
      </div>
    </main>
  )
}
