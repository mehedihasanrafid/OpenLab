import { lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'

const Explorer = lazy(() => import('./Explorer'))

export default function SolarSystemLab() {
  return <Suspense fallback={<main><Link to="/">← Back to OpenLab</Link><p>Loading the solar system…</p></main>}>
    <Explorer />
  </Suspense>
}
