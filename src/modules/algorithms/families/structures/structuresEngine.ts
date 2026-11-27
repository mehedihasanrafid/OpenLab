// Pure transactional Data Structure engines for OL-06:
// Bounded Stack (LIFO), Circular Queue (Ring Buffer), and Binary Search Tree (BST)

export interface StackStep {
  readonly items: ReadonlyArray<number>
  readonly capacity: number
  readonly topIndex: number
  readonly action: string
  readonly highlightIndex: number | null
  readonly error: string | null
  readonly returnedValue: number | null
}

export interface StackOp {
  readonly kind: 'push' | 'pop' | 'peek'
  readonly value?: number
}

export function runStackSession(capacity: number, ops: ReadonlyArray<StackOp>): StackStep[] {
  const safeCap = Math.max(1, Math.min(12, Math.floor(capacity)))
  const items: number[] = []
  const steps: StackStep[] = [
    {
      items: [],
      capacity: safeCap,
      topIndex: -1,
      action: `Initialized empty bounded stack (capacity = ${safeCap}).`,
      highlightIndex: null,
      error: null,
      returnedValue: null,
    },
  ]

  for (const op of ops) {
    if (op.kind === 'push') {
      const val = op.value ?? 0
      if (items.length >= safeCap) {
        steps.push({
          items: [...items],
          capacity: safeCap,
          topIndex: items.length - 1,
          action: `Push(${val}) rejected: stack overflow (size == capacity ${safeCap}). State unchanged.`,
          highlightIndex: items.length - 1,
          error: 'Stack Overflow',
          returnedValue: null,
        })
      } else {
        items.push(val)
        steps.push({
          items: [...items],
          capacity: safeCap,
          topIndex: items.length - 1,
          action: `Push(${val}): placed at top index ${items.length - 1}.`,
          highlightIndex: items.length - 1,
          error: null,
          returnedValue: null,
        })
      }
    } else if (op.kind === 'pop') {
      if (items.length === 0) {
        steps.push({
          items: [],
          capacity: safeCap,
          topIndex: -1,
          action: 'Pop() rejected: stack underflow (stack is empty). State unchanged.',
          highlightIndex: null,
          error: 'Stack Underflow',
          returnedValue: null,
        })
      } else {
        const popped = items.pop() as number
        steps.push({
          items: [...items],
          capacity: safeCap,
          topIndex: items.length - 1,
          action: `Pop() -> returned ${popped}. Top moved to ${items.length - 1}.`,
          highlightIndex: items.length > 0 ? items.length - 1 : null,
          error: null,
          returnedValue: popped,
        })
      }
    } else {
      if (items.length === 0) {
        steps.push({
          items: [],
          capacity: safeCap,
          topIndex: -1,
          action: 'Peek() rejected: stack is empty (underflow).',
          highlightIndex: null,
          error: 'Empty Stack',
          returnedValue: null,
        })
      } else {
        const topVal = items[items.length - 1]
        steps.push({
          items: [...items],
          capacity: safeCap,
          topIndex: items.length - 1,
          action: `Peek() -> top element is ${topVal} at index ${items.length - 1} (stack unmodified).`,
          highlightIndex: items.length - 1,
          error: null,
          returnedValue: topVal,
        })
      }
    }
  }

  return steps
}

// Circular Queue (Ring Buffer)
export interface QueueOp {
  readonly kind: 'enqueue' | 'dequeue' | 'peek'
  readonly value?: number
}

export interface QueueStep {
  readonly slots: ReadonlyArray<number | null>
  readonly capacity: number
  readonly head: number
  readonly tail: number
  readonly size: number
  readonly action: string
  readonly highlightSlot: number | null
  readonly error: string | null
  readonly returnedValue: number | null
}

export function runCircularQueueSession(capacity: number, ops: ReadonlyArray<QueueOp>): QueueStep[] {
  const safeCap = Math.max(1, Math.min(12, Math.floor(capacity)))
  const slots: (number | null)[] = new Array<number | null>(safeCap).fill(null)
  let head = 0
  let tail = 0
  let size = 0

  const steps: QueueStep[] = [
    {
      slots: [...slots],
      capacity: safeCap,
      head,
      tail,
      size,
      action: `Initialized circular queue (ring buffer capacity = ${safeCap}, head = 0, tail = 0, size = 0).`,
      highlightSlot: null,
      error: null,
      returnedValue: null,
    },
  ]

  for (const op of ops) {
    if (op.kind === 'enqueue') {
      const val = op.value ?? 0
      if (size >= safeCap) {
        steps.push({
          slots: [...slots],
          capacity: safeCap,
          head,
          tail,
          size,
          action: `Enqueue(${val}) rejected: ring buffer full (size == capacity ${safeCap}). State unchanged.`,
          highlightSlot: tail,
          error: 'Queue Full',
          returnedValue: null,
        })
      } else {
        const writeSlot = tail
        slots[writeSlot] = val
        tail = (tail + 1) % safeCap
        size += 1
        steps.push({
          slots: [...slots],
          capacity: safeCap,
          head,
          tail,
          size,
          action: `Enqueue(${val}) at slot ${writeSlot}; tail wraps via (${writeSlot} + 1) % ${safeCap} = ${tail}, size = ${size}.`,
          highlightSlot: writeSlot,
          error: null,
          returnedValue: null,
        })
      }
    } else if (op.kind === 'dequeue') {
      if (size === 0) {
        steps.push({
          slots: [...slots],
          capacity: safeCap,
          head,
          tail,
          size,
          action: 'Dequeue() rejected: queue empty (underflow). State unchanged.',
          highlightSlot: null,
          error: 'Queue Empty',
          returnedValue: null,
        })
      } else {
        const readSlot = head
        const removed = slots[readSlot] as number
        slots[readSlot] = null
        head = (head + 1) % safeCap
        size -= 1
        steps.push({
          slots: [...slots],
          capacity: safeCap,
          head,
          tail,
          size,
          action: `Dequeue() -> ${removed} from slot ${readSlot}; head wraps via (${readSlot} + 1) % ${safeCap} = ${head}, size = ${size}.`,
          highlightSlot: readSlot,
          error: null,
          returnedValue: removed,
        })
      }
    } else {
      if (size === 0) {
        steps.push({
          slots: [...slots],
          capacity: safeCap,
          head,
          tail,
          size,
          action: 'Peek() rejected: queue is empty.',
          highlightSlot: null,
          error: 'Queue Empty',
          returnedValue: null,
        })
      } else {
        const frontVal = slots[head] as number
        steps.push({
          slots: [...slots],
          capacity: safeCap,
          head,
          tail,
          size,
          action: `Peek() -> front element is ${frontVal} at head slot ${head}.`,
          highlightSlot: head,
          error: null,
          returnedValue: frontVal,
        })
      }
    }
  }

  return steps
}

// Binary Search Tree (BST) with duplicate count, insert/search/delete, and traversals
export interface BstNode {
  readonly id: string
  readonly key: number
  readonly count: number
  readonly left: BstNode | null
  readonly right: BstNode | null
}

export interface BstLayoutNode {
  readonly id: string
  readonly key: number
  readonly count: number
  readonly x: number
  readonly y: number
  readonly parentId: string | null
}

export interface BstStep {
  readonly root: BstNode | null
  readonly activeNodeId: string | null
  readonly visitedIds: ReadonlyArray<string>
  readonly matchedNodeId: string | null
  readonly traversalOutput: ReadonlyArray<number>
  readonly caption: string
}

let bstIdSeq = 0

function makeBstNode(key: number): BstNode {
  bstIdSeq += 1
  return { id: `n-${key}-${bstIdSeq}`, key, count: 1, left: null, right: null }
}

export function buildBstFromKeys(keys: ReadonlyArray<number>): BstNode | null {
  bstIdSeq = 0
  let root: BstNode | null = null
  for (const key of keys) {
    root = insertBstPure(root, key)
  }
  return root
}

function insertBstPure(node: BstNode | null, key: number): BstNode {
  if (!node) return makeBstNode(key)
  if (key === node.key) return { ...node, count: node.count + 1 }
  if (key < node.key) return { ...node, left: insertBstPure(node.left, key) }
  return { ...node, right: insertBstPure(node.right, key) }
}

export function traceBstInsert(root: BstNode | null, key: number): { steps: BstStep[]; nextRoot: BstNode } {
  const steps: BstStep[] = []
  const visited: string[] = []

  if (!root) {
    const created = makeBstNode(key)
    steps.push({
      root: created,
      activeNodeId: created.id,
      visitedIds: [created.id],
      matchedNodeId: created.id,
      traversalOutput: [],
      caption: `Tree was empty: inserted ${key} as the root node.`,
    })
    return { steps, nextRoot: created }
  }

  let curr: BstNode | null = root
  while (curr) {
    visited.push(curr.id)
    if (key === curr.key) {
      const nextRoot = insertBstPure(root, key)
      steps.push({
        root: nextRoot,
        activeNodeId: curr.id,
        visitedIds: [...visited],
        matchedNodeId: curr.id,
        traversalOutput: [],
        caption: `Key ${key} already exists: incremented duplicate count to ${curr.count + 1}.`,
      })
      return { steps, nextRoot }
    }
    if (key < curr.key) {
      steps.push({
        root,
        activeNodeId: curr.id,
        visitedIds: [...visited],
        matchedNodeId: null,
        traversalOutput: [],
        caption: `${key} < ${curr.key}: descend into left subtree.`,
      })
      if (!curr.left) break
      curr = curr.left
    } else {
      steps.push({
        root,
        activeNodeId: curr.id,
        visitedIds: [...visited],
        matchedNodeId: null,
        traversalOutput: [],
        caption: `${key} > ${curr.key}: descend into right subtree.`,
      })
      if (!curr.right) break
      curr = curr.right
    }
  }

  const nextRoot = insertBstPure(root, key)
  const inserted = findBstNode(nextRoot, key)
  steps.push({
    root: nextRoot,
    activeNodeId: inserted?.id ?? null,
    visitedIds: [...visited, ...(inserted ? [inserted.id] : [])],
    matchedNodeId: inserted?.id ?? null,
    traversalOutput: [],
    caption: `Inserted new leaf node ${key} while preserving BST ordering invariant.`,
  })
  return { steps, nextRoot }
}

function findBstNode(node: BstNode | null, key: number): BstNode | null {
  if (!node) return null
  if (key === node.key) return node
  return key < node.key ? findBstNode(node.left, key) : findBstNode(node.right, key)
}

export function traceBstSearch(root: BstNode | null, key: number): BstStep[] {
  const steps: BstStep[] = []
  const visited: string[] = []
  let curr = root
  while (curr) {
    visited.push(curr.id)
    if (key === curr.key) {
      steps.push({
        root,
        activeNodeId: curr.id,
        visitedIds: [...visited],
        matchedNodeId: curr.id,
        traversalOutput: [],
        caption: `Found key ${key} (count=${curr.count}) after visiting ${visited.length} node(s).`,
      })
      return steps
    }
    steps.push({
      root,
      activeNodeId: curr.id,
      visitedIds: [...visited],
      matchedNodeId: null,
      traversalOutput: [],
      caption: key < curr.key ? `${key} < ${curr.key}: search left subtree.` : `${key} > ${curr.key}: search right subtree.`,
    })
    curr = key < curr.key ? curr.left : curr.right
  }
  steps.push({
    root,
    activeNodeId: null,
    visitedIds: [...visited],
    matchedNodeId: null,
    traversalOutput: [],
    caption: `Reached null child: key ${key} is not in the BST.`,
  })
  return steps
}

function minNode(node: BstNode): BstNode {
  let curr = node
  while (curr.left) curr = curr.left
  return curr
}

function deleteBstPure(node: BstNode | null, key: number): BstNode | null {
  if (!node) return null
  if (key < node.key) return { ...node, left: deleteBstPure(node.left, key) }
  if (key > node.key) return { ...node, right: deleteBstPure(node.right, key) }
  if (node.count > 1) return { ...node, count: node.count - 1 }
  if (!node.left) return node.right
  if (!node.right) return node.left
  const successor = minNode(node.right)
  return {
    ...successor,
    left: node.left,
    right: deleteBstPure(node.right, successor.key),
  }
}

export function traceBstDelete(root: BstNode | null, key: number): { steps: BstStep[]; nextRoot: BstNode | null } {
  const searchSteps = traceBstSearch(root, key)
  const target = findBstNode(root, key)
  if (!target) {
    return {
      steps: [
        ...searchSteps,
        {
          root,
          activeNodeId: null,
          visitedIds: searchSteps[searchSteps.length - 1]?.visitedIds ?? [],
          matchedNodeId: null,
          traversalOutput: [],
          caption: `Delete(${key}): key not found; tree unchanged.`,
        },
      ],
      nextRoot: root,
    }
  }
  const nextRoot = deleteBstPure(root, key)
  const policyNote =
    target.count > 1
      ? `Decremented count of ${key} to ${target.count - 1}.`
      : target.left && target.right
        ? `Deleted ${key} (2 children) by replacing it with its inorder successor ${minNode(target.right).key}.`
        : target.left || target.right
          ? `Deleted ${key} (1 child) and promoted its child.`
          : `Deleted leaf node ${key}.`

  return {
    steps: [
      ...searchSteps,
      {
        root: nextRoot,
        activeNodeId: null,
        visitedIds: [],
        matchedNodeId: null,
        traversalOutput: [],
        caption: policyNote,
      },
    ],
    nextRoot,
  }
}

export type BstTraversalKind = 'inorder' | 'preorder' | 'postorder'

export function traceBstTraversal(root: BstNode | null, kind: BstTraversalKind): BstStep[] {
  const steps: BstStep[] = []
  const visited: string[] = []
  const output: number[] = []

  function visit(node: BstNode | null): void {
    if (!node) return
    if (kind === 'preorder') {
      visited.push(node.id)
      output.push(node.key)
      steps.push({
        root,
        activeNodeId: node.id,
        visitedIds: [...visited],
        matchedNodeId: node.id,
        traversalOutput: [...output],
        caption: `Preorder visit ${node.key} -> output [${output.join(', ')}].`,
      })
    }
    visit(node.left)
    if (kind === 'inorder') {
      visited.push(node.id)
      output.push(node.key)
      steps.push({
        root,
        activeNodeId: node.id,
        visitedIds: [...visited],
        matchedNodeId: node.id,
        traversalOutput: [...output],
        caption: `Inorder visit ${node.key} -> sorted output [${output.join(', ')}].`,
      })
    }
    visit(node.right)
    if (kind === 'postorder') {
      visited.push(node.id)
      output.push(node.key)
      steps.push({
        root,
        activeNodeId: node.id,
        visitedIds: [...visited],
        matchedNodeId: node.id,
        traversalOutput: [...output],
        caption: `Postorder visit ${node.key} -> output [${output.join(', ')}].`,
      })
    }
  }

  visit(root)
  if (steps.length === 0) {
    steps.push({
      root,
      activeNodeId: null,
      visitedIds: [],
      matchedNodeId: null,
      traversalOutput: [],
      caption: `Tree is empty: ${kind} traversal yields [].`,
    })
  }
  return steps
}

/**
 * Deterministic inorder-slot SVG layout so BST nodes never overlap.
 */
export function layoutBstNodes(root: BstNode | null, width = 640, levelHeight = 76): BstLayoutNode[] {
  if (!root) return []
  const nodes: Array<{ node: BstNode; depth: number; order: number; parentId: string | null }> = []
  let order = 0

  function walk(node: BstNode | null, depth: number, parentId: string | null): void {
    if (!node) return
    walk(node.left, depth + 1, node.id)
    nodes.push({ node, depth, order, parentId })
    order += 1
    walk(node.right, depth + 1, node.id)
  }

  walk(root, 0, null)
  const total = Math.max(1, nodes.length)
  const padX = 44
  const usableW = Math.max(160, width - padX * 2)

  return nodes.map(({ node, depth, order: slot, parentId }) => ({
    id: node.id,
    key: node.key,
    count: node.count,
    x: total === 1 ? width / 2 : padX + (slot / (total - 1)) * usableW,
    y: 42 + depth * levelHeight,
    parentId,
  }))
}
