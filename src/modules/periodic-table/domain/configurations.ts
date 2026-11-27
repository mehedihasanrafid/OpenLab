import type { SubshellTuple } from './types'

const SUPERSCRIPTS: Record<string, string> = {
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
}

export function toSuperscript(n: number): string {
  return String(n)
    .split('')
    .map((ch) => SUPERSCRIPTS[ch] ?? ch)
    .join('')
}

export const SUBSHELL_CAPACITY: Readonly<Record<'s' | 'p' | 'd' | 'f', number>> = {
  s: 2,
  p: 6,
  d: 10,
  f: 14,
}

export const ORBITAL_BOX_COUNT: Readonly<Record<'s' | 'p' | 'd' | 'f', number>> = {
  s: 1,
  p: 3,
  d: 5,
  f: 7,
}

/**
 * Compute occupied electron shell counts (n = 1..maxN) strictly by summing
 * validated subshell occupancies — never by group-number shortcuts.
 */
export function computeShellPopulations(subshells: readonly SubshellTuple[]): number[] {
  const byN = new Map<number, number>()
  let maxN = 0
  for (const [n, , electrons] of subshells) {
    byN.set(n, (byN.get(n) ?? 0) + electrons)
    if (n > maxN) maxN = n
  }
  const shells: number[] = []
  for (let n = 1; n <= maxN; n += 1) {
    shells.push(byN.get(n) ?? 0)
  }
  return shells
}

export function formatSubshell(tuple: SubshellTuple): string {
  const [n, orbital, electrons] = tuple
  return `${n}${orbital}${toSuperscript(electrons)}`
}

export function formatFullConfiguration(subshells: readonly SubshellTuple[]): string {
  return subshells.map(formatSubshell).join(' ')
}

interface NobleCore {
  z: number
  symbol: string
  subshells: readonly SubshellTuple[]
}

const NOBLE_CORES: readonly NobleCore[] = [
  {
    z: 86,
    symbol: 'Rn',
    subshells: [
      [1, 's', 2], [2, 's', 2], [2, 'p', 6], [3, 's', 2], [3, 'p', 6], [3, 'd', 10],
      [4, 's', 2], [4, 'p', 6], [4, 'd', 10], [4, 'f', 14],
      [5, 's', 2], [5, 'p', 6], [5, 'd', 10], [6, 's', 2], [6, 'p', 6],
    ],
  },
  {
    z: 54,
    symbol: 'Xe',
    subshells: [
      [1, 's', 2], [2, 's', 2], [2, 'p', 6], [3, 's', 2], [3, 'p', 6], [3, 'd', 10],
      [4, 's', 2], [4, 'p', 6], [4, 'd', 10], [5, 's', 2], [5, 'p', 6],
    ],
  },
  {
    z: 36,
    symbol: 'Kr',
    subshells: [
      [1, 's', 2], [2, 's', 2], [2, 'p', 6], [3, 's', 2], [3, 'p', 6], [3, 'd', 10],
      [4, 's', 2], [4, 'p', 6],
    ],
  },
  {
    z: 18,
    symbol: 'Ar',
    subshells: [
      [1, 's', 2], [2, 's', 2], [2, 'p', 6], [3, 's', 2], [3, 'p', 6],
    ],
  },
  {
    z: 10,
    symbol: 'Ne',
    subshells: [
      [1, 's', 2], [2, 's', 2], [2, 'p', 6],
    ],
  },
  {
    z: 2,
    symbol: 'He',
    subshells: [[1, 's', 2]],
  },
]

function keyOf(t: SubshellTuple): string {
  return `${t[0]}${t[1]}`
}

/**
 * Derive noble-gas shorthand strictly from validated subshells, ensuring the
 * core is an exact subset of the element's ground-state occupancy map.
 */
export function formatNobleGasShorthand(
  atomicNumber: number,
  subshells: readonly SubshellTuple[],
): string {
  const occMap = new Map<string, number>()
  for (const t of subshells) {
    occMap.set(keyOf(t), (occMap.get(keyOf(t)) ?? 0) + t[2])
  }

  for (const core of NOBLE_CORES) {
    if (atomicNumber <= core.z) continue
    let matchesCore = true
    for (const ct of core.subshells) {
      if (occMap.get(keyOf(ct)) !== ct[2]) {
        matchesCore = false
        break
      }
    }
    if (matchesCore) {
      const coreKeys = new Set(core.subshells.map(keyOf))
      const valence = subshells.filter((t) => !coreKeys.has(keyOf(t)))
      const valenceStr = valence.map(formatSubshell).join(' ')
      return valenceStr ? `[${core.symbol}] ${valenceStr}` : `[${core.symbol}]`
    }
  }

  return formatFullConfiguration(subshells)
}

export const SHELL_NAMES = ['K', 'L', 'M', 'N', 'O', 'P', 'Q'] as const
