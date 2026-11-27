import type { ElementRecord } from './types'

const MAX_INPUT_LENGTH = 256
const MAX_NESTING_DEPTH = 12
const MAX_ELEMENT_COUNT = 1_000_000

const SUBSCRIPT_DIGITS: Record<string, string> = {
  '₀': '0',
  '₁': '1',
  '₂': '2',
  '₃': '3',
  '₄': '4',
  '₅': '5',
  '₆': '6',
  '₇': '7',
  '₈': '8',
  '₉': '9',
}

export interface FormulaParseError {
  ok: false
  message: string
  position: number
}

export interface FormulaComposition {
  ok: true
  normalizedInput: string
  counts: ReadonlyMap<string, number>
  orderedSymbols: readonly string[]
}

export type FormulaParseResult = FormulaComposition | FormulaParseError

/**
 * Normalize Unicode subscripts and middle dots while keeping a 1:1 index mapping
 * back to the user's original string so error positions remain accurate.
 */
function normalizeFormulaPreservingIndex(raw: string): string {
  let out = ''
  for (let i = 0; i < raw.length; i += 1) {
    const ch = raw[i]
    if (ch in SUBSCRIPT_DIGITS) {
      out += SUBSCRIPT_DIGITS[ch]
    } else if (ch === '·' || ch === '•' || ch === '∙' || ch === '*') {
      out += '.'
    } else {
      out += ch
    }
  }
  return out
}

/**
 * Pure recursive-descent chemical formula parser.
 * Grammar:
 *   Formula = Segment ('.' Segment)*
 *   Segment = [PositiveInt] Term+
 *   Term    = (ElementSymbol | '(' Term+ ')' | '[' Term+ ']') [PositiveInt]
 */
export function parseChemicalFormula(
  rawInput: string,
  validSymbols: ReadonlySet<string>,
): FormulaParseResult {
  const input = normalizeFormulaPreservingIndex(rawInput)
  const trimmedCheck = input.trim()
  if (!trimmedCheck) {
    return { ok: false, message: 'Enter a chemical formula such as H2O or CuSO4·5H2O.', position: 0 }
  }
  if (input.length > MAX_INPUT_LENGTH) {
    return {
      ok: false,
      message: `Formula exceeds the ${MAX_INPUT_LENGTH}-character safety limit.`,
      position: MAX_INPUT_LENGTH,
    }
  }

  let pos = 0

  function skipSpaces() {
    while (pos < input.length && input[pos] === ' ') pos += 1
  }

  function parsePositiveInt(): { value: number; start: number } | FormulaParseError | null {
    const start = pos
    if (pos >= input.length || !/[0-9]/.test(input[pos])) return null
    let numStr = ''
    while (pos < input.length && /[0-9]/.test(input[pos])) {
      numStr += input[pos]
      pos += 1
    }
    const val = Number.parseInt(numStr, 10)
    if (!Number.isSafeInteger(val) || val <= 0) {
      return { ok: false, message: 'Counts and subscripts must be positive integers.', position: start }
    }
    if (val > MAX_ELEMENT_COUNT) {
      return {
        ok: false,
        message: `Multiplier ${val} exceeds the maximum count limit (${MAX_ELEMENT_COUNT.toLocaleString()}).`,
        position: start,
      }
    }
    return { value: val, start }
  }

  function mergeCounts(
    target: Map<string, number>,
    addition: Map<string, number>,
    multiplier: number,
    errPos: number,
  ): FormulaParseError | null {
    for (const [sym, cnt] of addition.entries()) {
      const next = (target.get(sym) ?? 0) + cnt * multiplier
      if (!Number.isSafeInteger(next) || next > MAX_ELEMENT_COUNT) {
        return {
          ok: false,
          message: `Count for ${sym} exceeds the maximum allowed limit (${MAX_ELEMENT_COUNT.toLocaleString()}).`,
          position: errPos,
        }
      }
      target.set(sym, next)
    }
    return null
  }

  function parseTerms(
    depth: number,
    closingDelimiter: ')' | ']' | null,
  ): { ok: true; counts: Map<string, number> } | FormulaParseError {
    if (depth > MAX_NESTING_DEPTH) {
      return {
        ok: false,
        message: `Nesting depth exceeds maximum limit (${MAX_NESTING_DEPTH}).`,
        position: pos,
      }
    }

    const counts = new Map<string, number>()
    let parsedAny = false

    while (pos < input.length) {
      skipSpaces()
      if (pos >= input.length) break

      const ch = input[pos]
      if (ch === '.') {
        if (closingDelimiter !== null) {
          return {
            ok: false,
            message: `Unexpected hydrate separator before closing "${closingDelimiter}".`,
            position: pos,
          }
        }
        break
      }

      if (ch === ')' || ch === ']') {
        if (closingDelimiter === ch) {
          if (!parsedAny) {
            return { ok: false, message: 'Empty parenthesized group is not valid.', position: pos }
          }
          pos += 1
          return { ok: true, counts }
        }
        return {
          ok: false,
          message: closingDelimiter
            ? `Expected "${closingDelimiter}" but found "${ch}".`
            : `Unmatched closing "${ch}".`,
          position: pos,
        }
      }

      if (ch === '(' || ch === '[') {
        const groupStart = pos
        const expectedClose = ch === '(' ? ')' : ']'
        pos += 1
        const inner = parseTerms(depth + 1, expectedClose)
        if (!inner.ok) return inner
        const multRes = parsePositiveInt()
        if (multRes && 'ok' in multRes) return multRes
        const mult = multRes ? multRes.value : 1
        const mergeErr = mergeCounts(counts, inner.counts, mult, groupStart)
        if (mergeErr) return mergeErr
        parsedAny = true
        continue
      }

      if (/[A-Z]/.test(ch)) {
        const symStart = pos
        let sym = ch
        pos += 1
        if (pos < input.length && /[a-z]/.test(input[pos])) {
          sym += input[pos]
          pos += 1
        }
        if (!validSymbols.has(sym)) {
          return {
            ok: false,
            message: `Unknown chemical symbol "${sym}" (element symbols are case-sensitive).`,
            position: symStart,
          }
        }
        const countRes = parsePositiveInt()
        if (countRes && 'ok' in countRes) return countRes
        const count = countRes ? countRes.value : 1
        const nextCount = (counts.get(sym) ?? 0) + count
        if (nextCount > MAX_ELEMENT_COUNT) {
          return {
            ok: false,
            message: `Count for ${sym} exceeds the maximum allowed limit (${MAX_ELEMENT_COUNT.toLocaleString()}).`,
            position: symStart,
          }
        }
        counts.set(sym, nextCount)
        parsedAny = true
        continue
      }

      if (/[a-z]/.test(ch)) {
        return {
          ok: false,
          message: `Unexpected lowercase letter "${ch}". Element symbols must start with an uppercase letter.`,
          position: pos,
        }
      }

      if (ch === '+' || ch === '-' || ch === '−') {
        return {
          ok: false,
          message: 'Ionic charge notation is not yet supported in the neutral formula calculator.',
          position: pos,
        }
      }

      return {
        ok: false,
        message: `Unexpected character "${ch}".`,
        position: pos,
      }
    }

    if (closingDelimiter !== null) {
      return {
        ok: false,
        message: `Missing closing "${closingDelimiter}".`,
        position: pos,
      }
    }

    if (!parsedAny) {
      return {
        ok: false,
        message: 'Expected an element symbol or parenthesized group.',
        position: pos,
      }
    }

    return { ok: true, counts }
  }

  const totalCounts = new Map<string, number>()

  while (pos < input.length) {
    skipSpaces()
    const segStart = pos
    const leadMultRes = parsePositiveInt()
    if (leadMultRes && 'ok' in leadMultRes) return leadMultRes
    const segMult = leadMultRes ? leadMultRes.value : 1
    skipSpaces()

    const segResult = parseTerms(0, null)
    if (!segResult.ok) return segResult

    const mergeErr = mergeCounts(totalCounts, segResult.counts, segMult, segStart)
    if (mergeErr) return mergeErr

    skipSpaces()
    if (pos < input.length) {
      if (input[pos] === '.') {
        pos += 1
        skipSpaces()
        if (pos >= input.length) {
          return { ok: false, message: 'Trailing hydrate separator with no following segment.', position: pos - 1 }
        }
      } else {
        return { ok: false, message: `Unexpected token "${input[pos]}".`, position: pos }
      }
    }
  }

  return {
    ok: true,
    normalizedInput: rawInput.trim(),
    counts: totalCounts,
    orderedSymbols: Array.from(totalCounts.keys()),
  }
}

export interface MolarMassRow {
  element: ElementRecord
  count: number
  abridgedContribution: number | null
  abridgedUncertainty: number | null
  intervalLow: number | null
  intervalHigh: number | null
  massPercent: number | null
}

export interface MolarMassReport {
  parseResult: FormulaParseResult
  calculable: boolean
  missingWeightElements: readonly ElementRecord[]
  hasIntervalElements: boolean
  abridgedTotal: number | null
  abridgedUncertainty: number | null
  intervalLow: number | null
  intervalHigh: number | null
  rows: readonly MolarMassRow[]
}

export function calculateMolarMass(
  rawFormula: string,
  elementsBySymbolExact: ReadonlyMap<string, ElementRecord>,
): MolarMassReport {
  const validSymbols = new Set(elementsBySymbolExact.keys())
  const parseResult = parseChemicalFormula(rawFormula, validSymbols)

  if (!parseResult.ok) {
    return {
      parseResult,
      calculable: false,
      missingWeightElements: [],
      hasIntervalElements: false,
      abridgedTotal: null,
      abridgedUncertainty: null,
      intervalLow: null,
      intervalHigh: null,
      rows: [],
    }
  }

  const missingWeightElements: ElementRecord[] = []
  let hasIntervalElements = false
  let abridgedTotal = 0
  let abridgedUnc = 0
  let intervalLow = 0
  let intervalHigh = 0

  const partialRows: Omit<MolarMassRow, 'massPercent'>[] = []

  for (const sym of parseResult.orderedSymbols) {
    const element = elementsBySymbolExact.get(sym)!
    const count = parseResult.counts.get(sym)!
    const aw = element.properties.atomicWeight
    const abridged = element.properties.abridgedWeight

    if (aw.kind === 'none' || !abridged) {
      missingWeightElements.push(element)
      partialRows.push({
        element,
        count,
        abridgedContribution: null,
        abridgedUncertainty: null,
        intervalLow: null,
        intervalHigh: null,
      })
      continue
    }

    const abContrib = abridged.value * count
    const abUnc = abridged.uncertainty * count
    abridgedTotal += abContrib
    abridgedUnc += abUnc

    let low: number
    let high: number
    if (aw.kind === 'interval') {
      hasIntervalElements = true
      low = aw.low * count
      high = aw.high * count
    } else {
      low = (aw.value - aw.uncertainty) * count
      high = (aw.value + aw.uncertainty) * count
    }
    intervalLow += low
    intervalHigh += high

    partialRows.push({
      element,
      count,
      abridgedContribution: abContrib,
      abridgedUncertainty: abUnc,
      intervalLow: low,
      intervalHigh: high,
    })
  }

  const calculable = missingWeightElements.length === 0 && abridgedTotal > 0

  const rows: MolarMassRow[] = partialRows.map((row) => ({
    ...row,
    massPercent:
      calculable && row.abridgedContribution !== null
        ? (row.abridgedContribution / abridgedTotal) * 100
        : null,
  }))

  return {
    parseResult,
    calculable,
    missingWeightElements,
    hasIntervalElements,
    abridgedTotal: calculable ? abridgedTotal : null,
    abridgedUncertainty: calculable ? abridgedUnc : null,
    intervalLow: calculable ? intervalLow : null,
    intervalHigh: calculable ? intervalHigh : null,
    rows,
  }
}
