import { FAMILY_MAP, SOURCE_MAP } from '../data/sources'
import type { DatasetValidationReport, ElementIdentity, ValidationIssue } from './types'

export function validateElementDataset(
  elements: readonly ElementIdentity[],
): DatasetValidationReport {
  const issues: ValidationIssue[] = []

  if (elements.length !== 118) {
    issues.push({
      code: 'COUNT_MISMATCH',
      message: `Expected 118 elements, found ${elements.length}.`,
    })
  }

  const seenZ = new Set<number>()
  const seenSymbols = new Set<string>()
  const seenNames = new Set<string>()
  const seenCoords = new Set<string>()

  let lanthanoidCount = 0
  let actinoidCount = 0

  for (const el of elements) {
    if (!Number.isInteger(el.atomicNumber) || el.atomicNumber < 1 || el.atomicNumber > 118) {
      issues.push({
        code: 'INVALID_Z',
        message: `Element ${el.symbol} has invalid atomic number ${el.atomicNumber}.`,
      })
    } else if (seenZ.has(el.atomicNumber)) {
      issues.push({
        code: 'DUPLICATE_Z',
        message: `Duplicate atomic number ${el.atomicNumber}.`,
      })
    } else {
      seenZ.add(el.atomicNumber)
    }

    const symKey = el.symbol.toLowerCase()
    if (!/^[A-Z][a-z]?$/.test(el.symbol)) {
      issues.push({
        code: 'INVALID_SYMBOL',
        message: `Invalid symbol format "${el.symbol}" for Z=${el.atomicNumber}.`,
      })
    } else if (seenSymbols.has(symKey)) {
      issues.push({
        code: 'DUPLICATE_SYMBOL',
        message: `Duplicate symbol "${el.symbol}".`,
      })
    } else {
      seenSymbols.add(symKey)
    }

    const nameKey = el.name.toLowerCase()
    if (!el.name.trim()) {
      issues.push({
        code: 'EMPTY_NAME',
        message: `Empty name for Z=${el.atomicNumber}.`,
      })
    } else if (seenNames.has(nameKey)) {
      issues.push({
        code: 'DUPLICATE_NAME',
        message: `Duplicate name "${el.name}".`,
      })
    } else {
      seenNames.add(nameKey)
    }

    if (el.period < 1 || el.period > 7) {
      issues.push({
        code: 'INVALID_PERIOD',
        message: `${el.symbol} has invalid period ${el.period}.`,
      })
    }

    if (el.group !== null && (!Number.isInteger(el.group) || el.group < 1 || el.group > 18)) {
      issues.push({
        code: 'INVALID_GROUP',
        message: `${el.symbol} has invalid group ${String(el.group)}.`,
      })
    }

    const { row, column } = el.layout
    const validRow = (row >= 1 && row <= 7) || row === 9 || row === 10
    const validCol = column >= 1 && column <= 18
    if (!validRow || !validCol) {
      issues.push({
        code: 'INVALID_COORDS',
        message: `${el.symbol} has invalid grid coordinate (${row}, ${column}).`,
      })
    }

    if ((row === 6 || row === 7) && column === 3) {
      issues.push({
        code: 'PLACEHOLDER_COLLISION',
        message: `${el.symbol} occupies Group 3 f-block range placeholder (${row}, ${column}).`,
      })
    }

    const coordKey = `${row}:${column}`
    if (seenCoords.has(coordKey)) {
      issues.push({
        code: 'OVERLAPPING_TILE',
        message: `Overlapping grid coordinate (${row}, ${column}) at ${el.symbol}.`,
      })
    } else {
      seenCoords.add(coordKey)
    }

    if (!FAMILY_MAP.has(el.familyId)) {
      issues.push({
        code: 'UNKNOWN_FAMILY',
        message: `${el.symbol} references unknown family "${el.familyId}".`,
      })
    }

    if (el.sourceIds.length === 0) {
      issues.push({
        code: 'MISSING_SOURCE',
        message: `${el.symbol} has no sourceIds.`,
      })
    } else {
      for (const sourceId of el.sourceIds) {
        if (!SOURCE_MAP.has(sourceId)) {
          issues.push({
            code: 'UNKNOWN_SOURCE',
            message: `${el.symbol} references unknown sourceId "${sourceId}".`,
          })
        }
      }
    }

    if (row === 9) lanthanoidCount += 1
    if (row === 10) actinoidCount += 1
  }

  for (let z = 1; z <= 118; z += 1) {
    if (!seenZ.has(z)) {
      issues.push({
        code: 'MISSING_Z',
        message: `Missing atomic number ${z}.`,
      })
    }
  }

  if (lanthanoidCount !== 15) {
    issues.push({
      code: 'LANTHANOID_COUNT',
      message: `Expected 15 elements in detached lanthanoid row, found ${lanthanoidCount}.`,
    })
  }

  if (actinoidCount !== 15) {
    issues.push({
      code: 'ACTINOID_COUNT',
      message: `Expected 15 elements in detached actinoid row, found ${actinoidCount}.`,
    })
  }

  return {
    valid: issues.length === 0,
    elementCount: elements.length,
    issues,
  }
}
