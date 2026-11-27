import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Placeholder from './components/Placeholder'
import PeriodicTableLab from './modules/periodic-table'
import ConverterLab from './modules/converter'
import ElectronicsLab from './modules/electronics'
import SolarSystemLab from './modules/solar-system'
import PhysicsLab from './modules/physics'
import AlgorithmsLab from './modules/algorithms'
import GraphTheoryLab from './modules/graph-theory'
import MathematicsLab from './modules/mathematics'
import DigitalLogicLab from './modules/digital-logic'
import NumberSystemsLab from './modules/number-systems'
import AiAcademyLab from './modules/ai-academy'
import MolecularExplorerLab from './modules/molecular-explorer'
import PcHardwareLab from './modules/pc-hardware'
import NetworkingLab from './modules/networking'
import DesignStudioLab from './modules/design-studio'
import MachineLearningTrack from './modules/machine-learning'
import ComputerVisionTrack from './modules/computer-vision'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {/* 15 original parent modules (OL-01 .. OL-15) */}
      <Route path="/labs/periodic-table" element={<PeriodicTableLab />} />
      <Route path="/labs/converter" element={<ConverterLab />} />
      <Route path="/labs/electronics" element={<ElectronicsLab />} />
      <Route path="/labs/solar-system" element={<SolarSystemLab />} />
      <Route path="/labs/physics" element={<PhysicsLab />} />
      <Route path="/labs/algorithms" element={<AlgorithmsLab />} />
      <Route path="/labs/algorithms/*" element={<AlgorithmsLab />} />
      <Route path="/labs/graph-theory" element={<GraphTheoryLab />} />
      <Route path="/labs/mathematics" element={<MathematicsLab />} />
      <Route path="/labs/digital-logic" element={<DigitalLogicLab />} />
      <Route path="/labs/number-systems" element={<NumberSystemsLab />} />
      <Route path="/labs/ai-academy" element={<AiAcademyLab />} />
      <Route path="/labs/ai-academy/tracks/machine-learning" element={<MachineLearningTrack />} />
      <Route path="/labs/ai-academy/tracks/computer-vision" element={<ComputerVisionTrack />} />
      <Route path="/labs/molecular-explorer" element={<MolecularExplorerLab />} />
      <Route path="/labs/pc-hardware" element={<PcHardwareLab />} />
      <Route path="/labs/networking" element={<NetworkingLab />} />
      <Route path="/labs/design-studio" element={<DesignStudioLab />} />

      {/* Preserved compatibility routes for AI Academy tracks */}
      <Route path="/labs/machine-learning" element={<MachineLearningTrack />} />
      <Route path="/labs/computer-vision" element={<ComputerVisionTrack />} />

      <Route path="*" element={<Placeholder name="Page not found" />} />
    </Routes>
  )
}
