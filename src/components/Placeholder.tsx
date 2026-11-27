import { Link } from 'react-router-dom'
import { ArrowLeft, Construction } from 'lucide-react'
export default function Placeholder({ name }: { name: string }) {
  return <main className="placeholder"><Link className="back-link" to="/"><ArrowLeft size={18}/> Back to OpenLab</Link><div className="placeholder-content"><div className="placeholder-icon"><Construction size={32}/></div><span className="eyebrow">A NEW SPACE FOR CURIOSITY</span><h1>{name}</h1><p>This laboratory has not been implemented yet. Its space is ready for future development.</p><Link className="primary-button" to="/">Explore OpenLab</Link></div></main>
}
