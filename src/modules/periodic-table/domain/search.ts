import { FAMILY_MAP } from '../data/sources'
import type {
  Block,
  ElementFamilyId,
  ElementIdentity,
  ElementRecord,
  PhysicalState,
  SortDirection,
  SortField,
} from './types'

export function normalizeQuery(raw: string): string {
  return raw.normalize('NFKC').trim().replace(/\s+/g, ' ').toLowerCase()
}

export interface ElementSearchMatch<T extends ElementIdentity = ElementRecord> {
  element: T
  score: number
  matchedAlias?: string
}

export function matchElement<T extends ElementIdentity>(
  element: T,
  normalizedQuery: string,
): ElementSearchMatch<T> | null {
  if (!normalizedQuery) {
    return { element, score: 0 }
  }

  const zStr = String(element.atomicNumber)
  const symbolLower = element.symbol.toLowerCase()
  const nameLower = element.name.toLowerCase()

  if (zStr === normalizedQuery || symbolLower === normalizedQuery) {
    return { element, score: 100 }
  }

  if (nameLower === normalizedQuery) {
    return { element, score: 90 }
  }

  for (const alias of element.aliases) {
    if (alias.toLowerCase() === normalizedQuery) {
      return { element, score: 90, matchedAlias: alias }
    }
  }

  if (symbolLower.startsWith(normalizedQuery)) {
    return { element, score: 75 }
  }

  if (nameLower.startsWith(normalizedQuery)) {
    return { element, score: 65 }
  }

  for (const alias of element.aliases) {
    if (alias.toLowerCase().startsWith(normalizedQuery)) {
      return { element, score: 65, matchedAlias: alias }
    }
  }

  if (/^\d+$/.test(normalizedQuery) && zStr.startsWith(normalizedQuery)) {
    return { element, score: 55 }
  }

  if (nameLower.includes(normalizedQuery)) {
    return { element, score: 45 }
  }

  for (const alias of element.aliases) {
    if (alias.toLowerCase().includes(normalizedQuery)) {
      return { element, score: 45, matchedAlias: alias }
    }
  }

  if (normalizedQuery.length >= 3) {
    const family = FAMILY_MAP.get(element.familyId)
    if (family && family.label.toLowerCase().includes(normalizedQuery)) {
      return { element, score: 30 }
    }
  }

  return null
}

export interface FilterCriteria {
  query: string
  families: ReadonlySet<ElementFamilyId>
  block: Block | 'all'
  state?: PhysicalState | 'all'
  period?: number | 'all'
  favoritesOnly?: boolean
  favoriteZs?: ReadonlySet<number>
}

export function filterAndRankElements(
  elements: readonly ElementRecord[],
  criteria: FilterCriteria,
): ElementSearchMatch<ElementRecord>[] {
  const normalized = normalizeQuery(criteria.query)
  const matches: ElementSearchMatch<ElementRecord>[] = []

  for (const element of elements) {
    if (criteria.families.size > 0 && !criteria.families.has(element.familyId)) {
      continue
    }
    if (criteria.block !== 'all' && element.block !== criteria.block) {
      continue
    }
    if (criteria.period && criteria.period !== 'all' && element.period !== criteria.period) {
      continue
    }
    if (criteria.state && criteria.state !== 'all') {
      if (element.properties.standardState?.value !== criteria.state) {
        continue
      }
    }
    if (criteria.favoritesOnly && criteria.favoriteZs && !criteria.favoriteZs.has(element.atomicNumber)) {
      continue
    }

    const match = matchElement(element, normalized)
    if (match) {
      matches.push(match)
    }
  }

  if (normalized) {
    matches.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score
      return a.element.atomicNumber - b.element.atomicNumber
    })
  } else {
    matches.sort((a, b) => a.element.atomicNumber - b.element.atomicNumber)
  }

  return matches
}

function getNumericSortValue(el: ElementRecord, field: SortField): number | null {
  if (field === 'abridgedWeight') return el.properties.abridgedWeight?.value ?? null
  if (field === 'electronegativity') return el.properties.electronegativityPauling
  if (field === 'ionizationEnergy') return el.properties.ionizationEnergyEv?.value ?? null
  return null
}

/**
 * Sort elements stably; missing numeric values always appear LAST in both ascending and descending order.
 */
export function sortElements(
  elements: readonly ElementRecord[],
  field: SortField,
  direction: SortDirection,
): ElementRecord[] {
  const factor = direction === 'asc' ? 1 : -1
  return [...elements].sort((a, b) => {
    if (field === 'abridgedWeight' || field === 'electronegativity' || field === 'ionizationEnergy') {
      const va = getNumericSortValue(a, field)
      const vb = getNumericSortValue(b, field)
      if (va === null && vb === null) return a.atomicNumber - b.atomicNumber
      if (va === null) return 1
      if (vb === null) return -1
      if (va !== vb) return (va - vb) * factor
      return a.atomicNumber - b.atomicNumber
    }

    let cmp = 0
    if (field === 'atomicNumber') {
      cmp = a.atomicNumber - b.atomicNumber
    } else if (field === 'name') {
      cmp = a.name.localeCompare(b.name, 'en')
    } else if (field === 'symbol') {
      cmp = a.symbol.localeCompare(b.symbol, 'en')
    }
    if (cmp !== 0) return cmp * factor
    return a.atomicNumber - b.atomicNumber
  })
}

export function countByFamily(
  elements: readonly ElementIdentity[],
): ReadonlyMap<ElementFamilyId, number> {
  const counts = new Map<ElementFamilyId, number>()
  for (const element of elements) {
    counts.set(element.familyId, (counts.get(element.familyId) ?? 0) + 1)
  }
  return counts
}

export type GridNavDirection = 'up' | 'down' | 'left' | 'right' | 'home' | 'end'

export function findNextGridElement<T extends ElementIdentity>(
  elements: readonly T[],
  current: T,
  direction: GridNavDirection,
): T | null {
  const { row, column } = current.layout

  if (direction === 'home') {
    const inRow = elements
      .filter((el) => el.layout.row === row)
      .sort((a, b) => a.layout.column - b.layout.column)
    return inRow[0] ?? null
  }

  if (direction === 'end') {
    const inRow = elements
      .filter((el) => el.layout.row === row)
      .sort((a, b) => a.layout.column - b.layout.column)
    return inRow[inRow.length - 1] ?? null
  }

  if (direction === 'left') {
    const candidates = elements
      .filter((el) => el.layout.row === row && el.layout.column < column)
      .sort((a, b) => b.layout.column - a.layout.column)
    return candidates[0] ?? null
  }

  if (direction === 'right') {
    const candidates = elements
      .filter((el) => el.layout.row === row && el.layout.column > column)
      .sort((a, b) => a.layout.column - b.layout.column)
    return candidates[0] ?? null
  }

  if (direction === 'up' || direction === 'down') {
    const stepCheck = (r: number) => (direction === 'up' ? r < row : r > row)
    const rowOrder = (a: number, b: number) => (direction === 'up' ? b - a : a - b)

    const sameColumn = elements
      .filter((el) => el.layout.column === column && stepCheck(el.layout.row))
      .sort((a, b) => rowOrder(a.layout.row, b.layout.row))

    if (sameColumn.length > 0) {
      return sameColumn[0]
    }

    const distinctRows = Array.from(
      new Set(elements.filter((el) => stepCheck(el.layout.row)).map((el) => el.layout.row)),
    ).sort(rowOrder)

    const targetRow = distinctRows[0]
    if (targetRow === undefined) return null

    const rowElements = elements
      .filter((el) => el.layout.row === targetRow)
      .sort((a, b) => {
        const distA = Math.abs(a.layout.column - column)
        const distB = Math.abs(b.layout.column - column)
        if (distA !== distB) return distA - distB
        return a.layout.column - b.layout.column
      })

    return rowElements[0] ?? null
  }

  return null
}
