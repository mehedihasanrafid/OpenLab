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
        <span className="eyebrow">OL-11 AI ACADEMY · TRACK AI-06 · PLANNED</span>
        <h1 style={{ fontSize: 'clamp(2.2rem, 5.5vw, 3.8rem)' }}>Computer Vision</h1>
        <p>
          Computer Vision is Track AI-06 inside OpenLab AI Academy (OL-11). This route is preserved for compatibility
          while the interactive track and notes are planned.
        </p>
        <Link className="primary-button" to="/labs/ai-academy">
          Open AI Academy Overview
        </Link>
      </div>
    </main>
  )
}
