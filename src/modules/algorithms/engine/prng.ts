import type { ValidationResult } from './types'

export const MAX_SORT_INPUT_LENGTH = 48

/**
 * Deterministic 32-bit PRNG (Mulberry32) so seeded datasets are reproducible
 * across runs without relying on Math.random().
 */
export function createSeededRng(seed: number): () => number {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function generateSeededArray(seed: number, length: number, min = -20, max = 95): number[] {
  const safeLength = Math.max(0, Math.min(MAX_SORT_INPUT_LENGTH, Math.floor(length)))
  const rng = createSeededRng(seed)
  const span = max - min + 1
  const out: number[] = []
  for (let idx = 0; idx < safeLength; idx += 1) {
    out.push(min + Math.floor(rng() * span))
  }
  return out
}

/**
 * Strict comma-separated numeric array parser.
 * Rejects empty tokens (e.g. "1,,2"), non-numeric text, NaN, and Infinity.
 * Normalizes -0 to 0 for display/consistency.
 */
export function parseNumberArrayInput(
  raw: string,
  maxLength = MAX_SORT_INPUT_LENGTH,
): ValidationResult<number[]> {
  const trimmed = raw.trim()
  if (trimmed === '') {
    return { ok: true, value: [] }
  }

  const tokens = trimmed.split(',')
  if (tokens.length > maxLength) {
    return {
      ok: false,
      error: `Input has ${tokens.length} items; maximum supported in this interactive workspace is ${maxLength}.`,
    }
  }

  const values: number[] = []
  for (let idx = 0; idx < tokens.length; idx += 1) {
    const token = tokens[idx].trim()
    if (token === '') {
      return {
        ok: false,
        error: `Empty token at position ${idx + 1}. Remove extra commas (no implicit blank-to-zero conversion).`,
      }
    }
    if (!/^[+-]?(\d+(\.\d+)?|\.\d+)$/.test(token)) {
      return {
        ok: false,
        error: `Invalid number "${token}" at position ${idx + 1}. Use finite comma-separated numbers.`,
      }
    }
    const parsed = Number(token)
    if (!Number.isFinite(parsed)) {
      return {
        ok: false,
        error: `Value "${token}" at position ${idx + 1} is not a finite number.`,
      }
    }
    values.push(Object.is(parsed, -0) ? 0 : parsed)
  }

  return { ok: true, value: values }
}

export function formatNumberForDisplay(value: number): string {
  const normalized = Object.is(value, -0) ? 0 : value
  return String(normalized)
}
