import type { CodeLine } from '../../engine/types'

export type GraphAlgorithmId = 'bfs' | 'dfs' | 'dijkstra'

export interface GraphNode {
  readonly id: string
  readonly x: number
  readonly y: number
}

export interface GraphEdge {
  readonly id: string
  readonly from: string
  readonly to: string
  readonly weight: number
}

export interface GraphDefinition {
  readonly id: string
  readonly label: string
  readonly directed: boolean
  readonly nodes: ReadonlyArray<GraphNode>
  readonly edges: ReadonlyArray<GraphEdge>
  readonly defaultStart: string
  readonly defaultGoal?: string
}

export interface GraphSnapshot {
  readonly activeNodeId: string | null
  readonly activeEdgeId: string | null
  readonly frontier: ReadonlyArray<string>
  readonly visited: ReadonlyArray<string>
  readonly visitOrder: ReadonlyArray<string>
  readonly discoveryEdgeIds: ReadonlyArray<string>
  readonly distances: Readonly<Record<string, number | null>>
  readonly predecessors: Readonly<Record<string, string | null>>
  readonly pathNodeIds: ReadonlyArray<string>
  readonly pathEdgeIds: ReadonlyArray<string>
  readonly activeCodeLineIds: ReadonlyArray<string>
  readonly caption: string
  readonly invariant: string
  readonly counters: {
    readonly nodeVisits: number
    readonly edgeInspections: number
    readonly relaxations: number
  }
}

export interface GraphTrace {
  readonly algorithmId: GraphAlgorithmId
  readonly title: string
  readonly timeComplexity: string
  readonly spaceComplexity: string
  readonly code: ReadonlyArray<CodeLine>
  readonly snapshots: ReadonlyArray<GraphSnapshot>
  readonly error: string | null
}

export const GRAPH_PRESETS: ReadonlyArray<GraphDefinition> = [
  {
    id: 'weighted-network',
    label: 'Weighted Network (6 nodes)',
    directed: false,
    defaultStart: 'A',
    defaultGoal: 'F',
    nodes: [
      { id: 'A', x: 90, y: 150 },
      { id: 'B', x: 230, y: 65 },
      { id: 'C', x: 230, y: 235 },
      { id: 'D', x: 390, y: 65 },
      { id: 'E', x: 390, y: 235 },
      { id: 'F', x: 530, y: 150 },
    ],
    edges: [
      { id: 'e-ab', from: 'A', to: 'B', weight: 4 },
      { id: 'e-ac', from: 'A', to: 'C', weight: 2 },
      { id: 'e-bc', from: 'B', to: 'C', weight: 1 },
      { id: 'e-bd', from: 'B', to: 'D', weight: 5 },
      { id: 'e-ce', from: 'C', to: 'E', weight: 8 },
      { id: 'e-cd', from: 'C', to: 'D', weight: 7 },
      { id: 'e-de', from: 'D', to: 'E', weight: 2 },
      { id: 'e-df', from: 'D', to: 'F', weight: 6 },
      { id: 'e-ef', from: 'E', to: 'F', weight: 3 },
    ],
  },
  {
    id: 'directed-dag',
    label: 'Directed Paths (6 nodes)',
    directed: true,
    defaultStart: 'S',
    defaultGoal: 'T',
    nodes: [
      { id: 'S', x: 85, y: 150 },
      { id: 'U', x: 235, y: 65 },
      { id: 'V', x: 235, y: 235 },
      { id: 'W', x: 395, y: 65 },
      { id: 'X', x: 395, y: 235 },
      { id: 'T', x: 540, y: 150 },
    ],
    edges: [
      { id: 'e-su', from: 'S', to: 'U', weight: 3 },
      { id: 'e-sv', from: 'S', to: 'V', weight: 5 },
      { id: 'e-uv', from: 'U', to: 'V', weight: 1 },
      { id: 'e-uw', from: 'U', to: 'W', weight: 6 },
      { id: 'e-vw', from: 'V', to: 'W', weight: 2 },
      { id: 'e-vx', from: 'V', to: 'X', weight: 4 },
      { id: 'e-wt', from: 'W', to: 'T', weight: 2 },
      { id: 'e-xt', from: 'X', to: 'T', weight: 3 },
    ],
  },
  {
    id: 'disconnected',
    label: 'Disconnected Components (6 nodes)',
    directed: false,
    defaultStart: 'A',
    defaultGoal: 'F',
    nodes: [
      { id: 'A', x: 100, y: 90 },
      { id: 'B', x: 240, y: 70 },
      { id: 'C', x: 180, y: 215 },
      { id: 'D', x: 330, y: 205 },
      { id: 'E', x: 470, y: 95 },
      { id: 'F', x: 540, y: 215 },
    ],
    edges: [
      { id: 'e-ab', from: 'A', to: 'B', weight: 2 },
      { id: 'e-ac', from: 'A', to: 'C', weight: 3 },
      { id: 'e-bc', from: 'B', to: 'C', weight: 1 },
      { id: 'e-cd', from: 'C', to: 'D', weight: 4 },
      { id: 'e-ef', from: 'E', to: 'F', weight: 2 },
    ],
  },
]

export const BFS_CODE: ReadonlyArray<CodeLine> = [
  { id: 'init', text: 'procedure BFS(G, start):' },
  { id: 'seed', text: '  queue = [start]; dist[start] = 0; visited = {start}' },
  { id: 'pop', text: '  while queue not empty: u = dequeue(queue)' },
  { id: 'scan', text: '    for each neighbor v of u (sorted by ID):' },
  { id: 'discover', text: '      if v not in visited: visited.add(v); dist[v] = dist[u] + 1; enqueue(v)' },
  { id: 'done', text: '  return dist, parent' },
]

export const DFS_CODE: ReadonlyArray<CodeLine> = [
  { id: 'init', text: 'procedure DFS(G, start):  // iterative explicit stack' },
  { id: 'seed', text: '  stack = [start]; visited = {}' },
  { id: 'pop', text: '  while stack not empty: u = pop(stack)' },
  { id: 'visit', text: '    if u in visited: continue; visited.add(u)' },
  { id: 'push', text: '    for each unvisited neighbor v of u (reverse sorted): push(stack, v)' },
  { id: 'done', text: '  return visitOrder, parent' },
]

export const DIJKSTRA_CODE: ReadonlyArray<CodeLine> = [
  { id: 'init', text: 'procedure Dijkstra(G, start):  // requires weight >= 0' },
  { id: 'seed', text: '  dist[start] = 0; PQ = {(0, start)}' },
  { id: 'pop', text: '  while PQ not empty: u = extractMin(PQ)' },
  { id: 'scan', text: '    for each edge (u, v, w):' },
  { id: 'relax', text: '      if dist[u] + w < dist[v]: dist[v] = dist[u] + w; parent[v] = u' },
  { id: 'done', text: '  return dist, parent' },
]

interface AdjEntry {
  readonly to: string
  readonly edgeId: string
  readonly weight: number
}

function buildAdjacency(graph: GraphDefinition): Map<string, AdjEntry[]> {
  const map = new Map<string, AdjEntry[]>()
  for (const node of graph.nodes) map.set(node.id, [])
  for (const edge of graph.edges) {
    map.get(edge.from)?.push({ to: edge.to, edgeId: edge.id, weight: edge.weight })
    if (!graph.directed) {
      map.get(edge.to)?.push({ to: edge.from, edgeId: edge.id, weight: edge.weight })
    }
  }
  for (const list of map.values()) {
    list.sort((a, b) => a.to.localeCompare(b.to) || a.edgeId.localeCompare(b.edgeId))
  }
  return map
}

function reconstructPath(
  graph: GraphDefinition,
  predecessors: Readonly<Record<string, string | null>>,
  start: string,
  goal?: string,
): { pathNodeIds: string[]; pathEdgeIds: string[] } {
  if (!goal || goal === start || !predecessors[goal]) {
    return { pathNodeIds: goal === start ? [start] : [], pathEdgeIds: [] }
  }
  const nodes: string[] = []
  const edges: string[] = []
  let curr: string | null = goal
  const guard = new Set<string>()
  while (curr && !guard.has(curr)) {
    guard.add(curr)
    nodes.push(curr)
    const prev: string | null = predecessors[curr] ?? null
    if (prev) {
      const edge = graph.edges.find(
        (e) =>
          (e.from === prev && e.to === curr) ||
          (!graph.directed && e.from === curr && e.to === prev),
      )
      if (edge) edges.push(edge.id)
    }
    curr = prev
  }
  nodes.reverse()
  edges.reverse()
  if (nodes[0] !== start) return { pathNodeIds: [], pathEdgeIds: [] }
  return { pathNodeIds: nodes, pathEdgeIds: edges }
}

export function generateGraphTrace(
  algorithmId: GraphAlgorithmId,
  graph: GraphDefinition,
  startId: string,
  goalId?: string,
): GraphTrace {
  const nodeIds = new Set(graph.nodes.map((n) => n.id))
  if (!nodeIds.has(startId)) {
    return {
      algorithmId,
      title: algorithmId.toUpperCase(),
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V)',
      code: BFS_CODE,
      snapshots: [],
      error: `Start node "${startId}" does not exist in the current graph.`,
    }
  }

  if (algorithmId === 'dijkstra') {
    const negEdge = graph.edges.find((e) => e.weight < 0)
    if (negEdge) {
      return {
        algorithmId,
        title: "Dijkstra's Shortest Path",
        timeComplexity: 'O((V + E) log V)',
        spaceComplexity: 'O(V)',
        code: DIJKSTRA_CODE,
        snapshots: [],
        error: `Dijkstra requires nonnegative edge weights. Edge ${negEdge.from}→${negEdge.to} has weight ${negEdge.weight}.`,
      }
    }
  }

  const adj = buildAdjacency(graph)
  const distances: Record<string, number | null> = {}
  const predecessors: Record<string, string | null> = {}
  for (const node of graph.nodes) {
    distances[node.id] = null
    predecessors[node.id] = null
  }
  const snapshots: GraphSnapshot[] = []
  let nodeVisits = 0
  let edgeInspections = 0
  let relaxations = 0
  const discoveryEdges = new Set<string>()

  const snap = (
    activeNodeId: string | null,
    activeEdgeId: string | null,
    frontier: ReadonlyArray<string>,
    visited: ReadonlyArray<string>,
    visitOrder: ReadonlyArray<string>,
    codeLineIds: ReadonlyArray<string>,
    caption: string,
    invariant: string,
    includePath = false,
  ) => {
    const path = includePath ? reconstructPath(graph, predecessors, startId, goalId) : { pathNodeIds: [], pathEdgeIds: [] }
    snapshots.push({
      activeNodeId,
      activeEdgeId,
      frontier: [...frontier],
      visited: [...visited],
      visitOrder: [...visitOrder],
      discoveryEdgeIds: Array.from(discoveryEdges),
      distances: { ...distances },
      predecessors: { ...predecessors },
      pathNodeIds: path.pathNodeIds,
      pathEdgeIds: path.pathEdgeIds,
      activeCodeLineIds: codeLineIds,
      caption,
      invariant,
      counters: { nodeVisits, edgeInspections, relaxations },
    })
  }

  if (algorithmId === 'bfs') {
    const visited = new Set<string>([startId])
    const queue: string[] = [startId]
    const visitOrder: string[] = []
    distances[startId] = 0

    snap(
      startId,
      null,
      queue,
      Array.from(visited),
      visitOrder,
      ['init', 'seed'],
      `Seed BFS queue with start node ${startId} at hop distance 0.`,
      'BFS explores vertices in non-decreasing unweighted hop distance from start.',
    )

    while (queue.length > 0) {
      const u = queue.shift() as string
      visitOrder.push(u)
      nodeVisits += 1
      snap(
        u,
        null,
        queue,
        Array.from(visited),
        visitOrder,
        ['pop'],
        `Dequeue ${u} (distance ${distances[u]}). Inspect deterministic neighbor list.`,
        'Every vertex ahead in the queue has distance >= dist[u].',
      )

      for (const edge of adj.get(u) ?? []) {
        edgeInspections += 1
        if (!visited.has(edge.to)) {
          visited.add(edge.to)
          distances[edge.to] = (distances[u] ?? 0) + 1
          predecessors[edge.to] = u
          discoveryEdges.add(edge.edgeId)
          queue.push(edge.to)
          snap(
            u,
            edge.edgeId,
            queue,
            Array.from(visited),
            visitOrder,
            ['scan', 'discover'],
            `Discover ${edge.to} via ${u}→${edge.to}: set dist[${edge.to}] = ${distances[edge.to]}, enqueue ${edge.to}.`,
            'First discovery in BFS yields the shortest unweighted path length.',
          )
        } else {
          snap(
            u,
            edge.edgeId,
            queue,
            Array.from(visited),
            visitOrder,
            ['scan'],
            `Inspect edge ${u}→${edge.to}: ${edge.to} already visited (skip).`,
            'Visited vertices are never enqueued twice.',
          )
        }
      }
    }

    const unreachable = graph.nodes.filter((n) => !visited.has(n.id)).map((n) => n.id)
    snap(
      null,
      null,
      [],
      Array.from(visited),
      visitOrder,
      ['done'],
      `BFS complete! Visit order: ${visitOrder.join(' → ')}.${unreachable.length > 0 ? ` Unreachable: ${unreachable.join(', ')}.` : ''}`,
      'All reachable vertices have verified minimum hop distances.',
      true,
    )

    return {
      algorithmId: 'bfs',
      title: 'Breadth-First Search (BFS)',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V)',
      code: BFS_CODE,
      snapshots,
      error: null,
    }
  }

  if (algorithmId === 'dfs') {
    const visited = new Set<string>()
    const stack: string[] = [startId]
    const visitOrder: string[] = []
    distances[startId] = 0

    snap(
      startId,
      null,
      stack,
      [],
      visitOrder,
      ['init', 'seed'],
      `Seed explicit DFS stack with start node ${startId}.`,
      'Explicit stack pushes neighbors in reverse alphabetical order so alphabetical order pops first.',
    )

    while (stack.length > 0) {
      const u = stack.pop() as string
      if (visited.has(u)) {
        snap(
          u,
          null,
          stack,
          Array.from(visited),
          visitOrder,
          ['pop', 'visit'],
          `Pop ${u}: already visited (stale stack entry), skip.`,
          'Each vertex is expanded at most once.',
        )
        continue
      }
      visited.add(u)
      visitOrder.push(u)
      nodeVisits += 1
      snap(
        u,
        null,
        stack,
        Array.from(visited),
        visitOrder,
        ['pop', 'visit'],
        `Visit ${u} (step #${visitOrder.length}). Explore outgoing edges.`,
        'DFS dives deep along each branch before backtracking.',
      )

      const neighbors = [...(adj.get(u) ?? [])].reverse()
      for (const edge of neighbors) {
        edgeInspections += 1
        if (!visited.has(edge.to)) {
          if (predecessors[edge.to] === null && edge.to !== startId) {
            predecessors[edge.to] = u
            distances[edge.to] = (distances[u] ?? 0) + 1
            discoveryEdges.add(edge.edgeId)
          }
          stack.push(edge.to)
          snap(
            u,
            edge.edgeId,
            stack,
            Array.from(visited),
            visitOrder,
            ['push'],
            `Push unvisited neighbor ${edge.to} onto DFS stack via ${u}→${edge.to}.`,
            `Top of stack is now ${stack[stack.length - 1]}.`,
          )
        }
      }
    }

    snap(
      null,
      null,
      [],
      Array.from(visited),
      visitOrder,
      ['done'],
      `DFS complete! Discovery order: ${visitOrder.join(' → ')}.`,
      'Every vertex reachable from start has been visited.',
      true,
    )

    return {
      algorithmId: 'dfs',
      title: 'Depth-First Search (DFS)',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V)',
      code: DFS_CODE,
      snapshots,
      error: null,
    }
  }

  // Dijkstra's shortest path (nonnegative weights validated above)
  const settled = new Set<string>()
  const visitOrder: string[] = []
  distances[startId] = 0
  const pq: Array<{ id: string; dist: number }> = [{ id: startId, dist: 0 }]

  const formatPq = () =>
    [...pq]
      .sort((a, b) => a.dist - b.dist || a.id.localeCompare(b.id))
      .map((entry) => `${entry.id}:${entry.dist}`)

  snap(
    startId,
    null,
    formatPq(),
    [],
    visitOrder,
    ['init', 'seed'],
    `Initialize Dijkstra: dist[${startId}] = 0, all other distances = ∞.`,
    'With nonnegative weights, extracting the minimum-distance vertex settles its shortest path permanently.',
  )

  while (pq.length > 0) {
    pq.sort((a, b) => a.dist - b.dist || a.id.localeCompare(b.id))
    const best = pq.shift() as { id: string; dist: number }
    if (settled.has(best.id)) {
      snap(
        best.id,
        null,
        formatPq(),
        Array.from(settled),
        visitOrder,
        ['pop'],
        `Skip stale priority queue entry (${best.id}:${best.dist}); ${best.id} already settled at ${distances[best.id]}.`,
        'Lazy priority queue skips outdated entries cleanly.',
      )
      continue
    }

    settled.add(best.id)
    visitOrder.push(best.id)
    nodeVisits += 1
    snap(
      best.id,
      null,
      formatPq(),
      Array.from(settled),
      visitOrder,
      ['pop'],
      `Settle ${best.id} with shortest distance ${best.dist}. Relax outgoing edges.`,
      `dist[${best.id}] = ${best.dist} is now optimal.`,
    )

    for (const edge of adj.get(best.id) ?? []) {
      edgeInspections += 1
      const currentDist = distances[edge.to]
      const candidate = best.dist + edge.weight
      if (currentDist === null || candidate < currentDist) {
        distances[edge.to] = candidate
        predecessors[edge.to] = best.id
        discoveryEdges.add(edge.edgeId)
        relaxations += 1
        pq.push({ id: edge.to, dist: candidate })
        snap(
          best.id,
          edge.edgeId,
          formatPq(),
          Array.from(settled),
          visitOrder,
          ['scan', 'relax'],
          `Relax ${best.id}→${edge.to} (w=${edge.weight}): ${best.dist} + ${edge.weight} = ${candidate} < ${currentDist ?? '∞'}. Update dist[${edge.to}] = ${candidate}.`,
          `Predecessor of ${edge.to} is now ${best.id}.`,
        )
      } else {
        snap(
          best.id,
          edge.edgeId,
          formatPq(),
          Array.from(settled),
          visitOrder,
          ['scan'],
          `Check ${best.id}→${edge.to} (w=${edge.weight}): ${best.dist} + ${edge.weight} = ${candidate} >= ${currentDist} (no improvement).`,
          'Only strictly shorter candidate distances trigger relaxation.',
        )
      }
    }
  }

  const goalDist = goalId ? distances[goalId] : null
  snap(
    null,
    null,
    [],
    Array.from(settled),
    visitOrder,
    ['done'],
    goalId
      ? goalDist !== null
        ? `Dijkstra complete! Shortest distance ${startId} → ${goalId} is ${goalDist}.`
        : `Dijkstra complete! ${goalId} is unreachable from ${startId} (distance ∞).`
      : `Dijkstra complete! Settled ${settled.size} reachable vertices.`,
    'All settled vertices have optimal shortest-path distances.',
    true,
  )

  return {
    algorithmId: 'dijkstra',
    title: "Dijkstra's Shortest Path",
    timeComplexity: 'O((V + E) log V)',
    spaceComplexity: 'O(V)',
    code: DIJKSTRA_CODE,
    snapshots,
    error: null,
  }
}
