export type Graph = { nodes: string[]; edges: [string, string][] }
export type Algorithm = 'BFS' | 'DFS'
export type Step = { current: string | null; frontier: string[]; visited: string[]; explanation: string }

export const exampleGraph = (): Graph => ({ nodes: ['A', 'B', 'C', 'D', 'E'], edges: [['A', 'B'], ['A', 'C'], ['B', 'D'], ['B', 'E'], ['C', 'E']] })
export function addNode(graph: Graph, node: string): Graph {
  return !node || graph.nodes.includes(node) ? graph : { ...graph, nodes: [...graph.nodes, node] }
}
export function removeNode(graph: Graph, node: string): Graph {
  return { nodes: graph.nodes.filter(n => n !== node), edges: graph.edges.filter(([a, b]) => a !== node && b !== node) }
}
export function addEdge(graph: Graph, a: string, b: string): Graph {
  if (a === b || !graph.nodes.includes(a) || !graph.nodes.includes(b) || graph.edges.some(([x, y]) => (x === a && y === b) || (x === b && y === a))) return graph
  return { ...graph, edges: [...graph.edges, [a, b]] }
}
export function removeEdge(graph: Graph, a: string, b: string): Graph {
  return { ...graph, edges: graph.edges.filter(([x, y]) => !((x === a && y === b) || (x === b && y === a))) }
}
export function traversal(graph: Graph, start: string, algorithm: Algorithm): Step[] {
  if (!graph.nodes.includes(start)) return []
  const frontier = [start], discovered = new Set([start]), visited: string[] = []
  const structure = algorithm === 'BFS' ? 'queue' : 'stack'
  const steps: Step[] = [{ current: null, frontier: [...frontier], visited: [], explanation: `Start at ${start}. Add it to the ${structure}.` }]
  while (frontier.length) {
    const current = algorithm === 'BFS' ? frontier.shift()! : frontier.pop()!
    visited.push(current)
    const neighbors = graph.nodes.filter(node => graph.edges.some(([a, b]) => (a === current && b === node) || (b === current && a === node)) && !discovered.has(node))
    neighbors.forEach(node => discovered.add(node))
    frontier.push(...(algorithm === 'DFS' ? [...neighbors].reverse() : neighbors))
    steps.push({ current, frontier: [...frontier], visited: [...visited], explanation: `Visit ${current}. ${neighbors.length ? `Discover ${neighbors.join(', ')} and add ${neighbors.length === 1 ? 'it' : 'them'} to the ${structure}.` : 'There are no new neighbors to add.'}` })
  }
  const unreachable = graph.nodes.filter(node => !discovered.has(node))
  steps.push({ current: null, frontier: [], visited: [...visited], explanation: `Traversal complete.${unreachable.length ? ` ${unreachable.join(', ')} ${unreachable.length === 1 ? 'is' : 'are'} unreachable from ${start}.` : ' Every node was reached.'}` })
  return steps
}
