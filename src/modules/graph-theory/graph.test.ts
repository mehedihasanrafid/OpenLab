import { addEdge, addNode, exampleGraph, removeEdge, removeNode, traversal } from './graph'
function check(condition: boolean, message: string) { if (!condition) throw new Error(message) }
const graph = exampleGraph()
check(traversal(graph, 'A', 'BFS').at(-1)?.visited.join('') === 'ABCDE', 'BFS order')
check(traversal(graph, 'A', 'DFS').at(-1)?.visited.join('') === 'ABDEC', 'DFS order')
const cycle = { nodes: ['A', 'B', 'C', 'D'], edges: [['A', 'B'], ['B', 'C'], ['C', 'A']] as [string, string][] }
for (const algorithm of ['BFS', 'DFS'] as const) {
  const steps = traversal(cycle, 'A', algorithm)
  check(steps.at(-1)?.visited.length === 3 && steps.at(-1)!.explanation.includes('D is unreachable'), `${algorithm}: cycle and disconnected node`)
}
check(traversal(graph, 'missing', 'BFS').length === 0 && traversal({ nodes: [], edges: [] }, '', 'DFS').length === 0, 'invalid start')
check(addNode(graph, 'A') === graph && addNode(graph, 'F').nodes.length === 6, 'add node')
check(addEdge(graph, 'A', 'A') === graph && addEdge(graph, 'B', 'A') === graph && addEdge(graph, 'A', 'Z') === graph, 'invalid edges')
check(addEdge(graph, 'C', 'D').edges.length === 6, 'add edge')
check(removeNode(graph, 'B').edges.every(edge => !edge.includes('B')), 'remove incident edges')
check(removeEdge(graph, 'B', 'A').edges.length === 4, 'remove undirected edge')
console.log('Graph theory checks passed')
