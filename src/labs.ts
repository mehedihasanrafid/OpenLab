import {
  Atom,
  Binary,
  Blocks,
  BrainCircuit,
  Calculator,
  CircuitBoard,
  Code2,
  Cpu,
  FlaskConical,
  GitFork,
  Orbit,
  Palette,
  Sparkles,
  Waves,
  Waypoints,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type LabStatus = 'coming-soon' | 'early-preview'

export type Lab = {
  id: string
  slug: string
  name: string
  category: string
  description: string
  icon: LucideIcon
  color: string
  status?: LabStatus
  statusLabel?: string
  keywords?: string[]
}

export const labs: Lab[] = [
  {
    id: 'OL-01',
    slug: 'periodic-table',
    name: 'Periodic Table',
    category: 'Science',
    description: 'Meet the building blocks of everything.',
    icon: Atom,
    color: 'cyan',
  },
  {
    id: 'OL-02',
    slug: 'converter',
    name: 'Universal Converter',
    category: 'Mathematics',
    description: 'Make sense of units and measurements.',
    icon: Calculator,
    color: 'orange',
  },
  {
    id: 'OL-03',
    slug: 'electronics',
    name: 'Electronics Toolbox',
    category: 'Engineering',
    description: 'Get hands-on with circuits and components.',
    icon: CircuitBoard,
    color: 'orange',
  },
  {
    id: 'OL-04',
    slug: 'solar-system',
    name: 'Solar System',
    category: 'Science',
    description: 'Journey through our cosmic neighborhood.',
    icon: Orbit,
    color: 'violet',
  },
  {
    id: 'OL-05',
    slug: 'physics',
    name: 'Physics Lab',
    category: 'Science',
    description: 'Explore the forces that shape our world.',
    icon: Waves,
    color: 'blue',
  },
  {
    id: 'OL-06',
    slug: 'algorithms',
    name: 'Algorithm Studio',
    category: 'Computing',
    description: '18 live interactive visualizers across Sorting, Compare, Searching, Data Structures, Graphs, DP and Complexity.',
    icon: Code2,
    color: 'blue',
    status: 'early-preview',
    statusLabel: '18 LIVE TOOLS · INTERACTIVE',
    keywords: ['sorting', 'merge sort', 'quick sort', 'binary search', 'bst', 'dijkstra', 'bfs', 'dfs', 'dp', 'knapsack', 'data structures', 'dsa'],
  },
  {
    id: 'OL-07',
    slug: 'graph-theory',
    name: 'Graph Theory',
    category: 'Computing',
    description: 'Explore connections, paths and networks.',
    icon: GitFork,
    color: 'pink',
  },
  {
    id: 'OL-08',
    slug: 'mathematics',
    name: 'Mathematics Lab',
    category: 'Mathematics',
    description: 'Discover patterns, functions and ideas.',
    icon: Sparkles,
    color: 'violet',
  },
  {
    id: 'OL-09',
    slug: 'digital-logic',
    name: 'Digital Logic',
    category: 'Engineering',
    description: 'Build from bits to brilliant ideas.',
    icon: Blocks,
    color: 'cyan',
  },
  {
    id: 'OL-10',
    slug: 'number-systems',
    name: 'Number Systems',
    category: 'Computing',
    description: 'Think in binary, decimal and beyond.',
    icon: Binary,
    color: 'orange',
  },
  {
    id: 'OL-11',
    slug: 'ai-academy',
    name: 'AI Academy',
    category: 'Artificial Intelligence',
    description: '12 tracks including Machine Learning, Deep Learning, NLP, Computer Vision and Generative AI.',
    icon: BrainCircuit,
    color: 'violet',
    keywords: ['machine learning', 'computer vision', 'deep learning', 'nlp', 'llm', 'generative ai', 'reinforcement learning', 'data science'],
  },
  {
    id: 'OL-12',
    slug: 'molecular-explorer',
    name: 'Molecular Explorer',
    category: 'Science',
    description: 'See how atoms come together.',
    icon: FlaskConical,
    color: 'pink',
  },
  {
    id: 'OL-13',
    slug: 'pc-hardware',
    name: 'PC Hardware',
    category: 'Engineering',
    description: 'Plan desktop builds, check component compatibility and estimate power.',
    icon: Cpu,
    color: 'blue',
    keywords: ['pc building', 'cpu', 'gpu', 'motherboard', 'ram', 'hardware'],
  },
  {
    id: 'OL-14',
    slug: 'networking',
    name: 'Networking',
    category: 'Computing',
    description: 'Understand how our connected world works.',
    icon: Waypoints,
    color: 'cyan',
  },
  {
    id: 'OL-15',
    slug: 'design-studio',
    name: 'Design Studio',
    category: 'Design',
    description: 'Craft color palettes, contrast checks, typography scales and design tokens.',
    icon: Palette,
    color: 'pink',
    keywords: ['ui', 'ux', 'css', 'wcag', 'contrast', 'tokens', 'typography'],
  },
]
