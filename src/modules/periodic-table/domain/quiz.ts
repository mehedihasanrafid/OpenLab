import { FAMILY_MAP } from '../data/sources'
import { computeShellPopulations } from './configurations'
import type { ElementRecord } from './types'

export type QuizMode =
  | 'symbol-to-name'
  | 'name-to-symbol'
  | 'z-to-element'
  | 'family'
  | 'shells'

export type QuizScope = 'first-20' | 'main-group' | 'transition' | 'all-118'

export interface QuizQuestion {
  id: string
  mode: QuizMode
  element: ElementRecord
  prompt: string
  correctAnswer: string
  acceptedTypedAnswers: readonly string[]
  options: readonly string[]
  explanation: string
}

/** Deterministic Mulberry32 PRNG for reproducible tests and clean shuffles */
export function createSeededRng(seed: number): () => number {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function shuffle<T>(items: readonly T[], rng: () => number): T[] {
  const arr = [...items]
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

export function filterQuizPool(
  elements: readonly ElementRecord[],
  scope: QuizScope,
  mode: QuizMode,
): ElementRecord[] {
  return elements.filter((el) => {
    if (mode === 'shells' && !el.properties.electronConfig) return false
    if (scope === 'first-20') return el.atomicNumber <= 20
    if (scope === 'main-group') return el.block === 's' || el.block === 'p'
    if (scope === 'transition') return el.familyId === 'transition-metal'
    return true
  })
}

export function generateQuizQuestions(
  allElements: readonly ElementRecord[],
  mode: QuizMode,
  scope: QuizScope,
  count = 10,
  seed = Date.now(),
  onlyAtomicNumbers?: readonly number[],
): QuizQuestion[] {
  const rng = createSeededRng(seed)
  let pool = filterQuizPool(allElements, scope, mode)
  if (onlyAtomicNumbers && onlyAtomicNumbers.length > 0) {
    const allowed = new Set(onlyAtomicNumbers)
    pool = allElements.filter((el) => allowed.has(el.atomicNumber))
  }
  const picked = shuffle(pool, rng).slice(0, Math.min(count, pool.length))

  return picked.map((el, idx) => {
    const family = FAMILY_MAP.get(el.familyId)

    if (mode === 'symbol-to-name') {
      const distractors = shuffle(
        pool.filter((other) => other.atomicNumber !== el.atomicNumber),
        rng,
      )
        .slice(0, 3)
        .map((other) => other.name)
      return {
        id: `${mode}-${el.atomicNumber}-${idx}`,
        mode,
        element: el,
        prompt: `Which element has the official IUPAC symbol "${el.symbol}"?`,
        correctAnswer: el.name,
        acceptedTypedAnswers: [el.name, ...el.aliases],
        options: shuffle([el.name, ...distractors], rng),
        explanation: `${el.symbol} is ${el.name} (atomic number ${el.atomicNumber}, ${family?.label ?? el.familyId}).`,
      }
    }

    if (mode === 'name-to-symbol') {
      const distractors = shuffle(
        pool.filter((other) => other.atomicNumber !== el.atomicNumber),
        rng,
      )
        .slice(0, 3)
        .map((other) => other.symbol)
      return {
        id: `${mode}-${el.atomicNumber}-${idx}`,
        mode,
        element: el,
        prompt: `What is the official chemical symbol for ${el.name}?`,
        correctAnswer: el.symbol,
        acceptedTypedAnswers: [el.symbol],
        options: shuffle([el.symbol, ...distractors], rng),
        explanation: `${el.name} (Z = ${el.atomicNumber}) has the official IUPAC symbol ${el.symbol}.`,
      }
    }

    if (mode === 'z-to-element') {
      const distractors = shuffle(
        pool.filter((other) => other.atomicNumber !== el.atomicNumber),
        rng,
      )
        .slice(0, 3)
        .map((other) => `${other.name} (${other.symbol})`)
      const correct = `${el.name} (${el.symbol})`
      return {
        id: `${mode}-${el.atomicNumber}-${idx}`,
        mode,
        element: el,
        prompt: `Which element has atomic number Z = ${el.atomicNumber}?`,
        correctAnswer: correct,
        acceptedTypedAnswers: [el.name, el.symbol, ...el.aliases, correct],
        options: shuffle([correct, ...distractors], rng),
        explanation: `Atomic number ${el.atomicNumber} identifies ${el.name} (${el.symbol}), with ${el.atomicNumber} protons in its nucleus.`,
      }
    }

    if (mode === 'family') {
      const correct = family?.label ?? el.familyId
      const otherFamilies = shuffle(
        Array.from(FAMILY_MAP.values()).filter((f) => f.id !== el.familyId),
        rng,
      )
        .slice(0, 3)
        .map((f) => f.label)
      return {
        id: `${mode}-${el.atomicNumber}-${idx}`,
        mode,
        element: el,
        prompt: `Under the OpenLab OL-01 convention, which chemical family contains ${el.name} (${el.symbol}, Z = ${el.atomicNumber})?`,
        correctAnswer: correct,
        acceptedTypedAnswers: [correct],
        options: shuffle([correct, ...otherFamilies], rng),
        explanation: `${el.name} (${el.symbol}) is classified as ${correct} (Period ${el.period}, ${el.group !== null ? `Group ${el.group}` : 'detached f-block'}).`,
      }
    }

    // mode === 'shells'
    const shells = computeShellPopulations(el.properties.electronConfig!.subshells)
    const correct = shells.join(', ')
    const distractorCandidates = Array.from(
      new Set(
        pool
          .filter((other) => other.atomicNumber !== el.atomicNumber && other.properties.electronConfig)
          .map((other) => computeShellPopulations(other.properties.electronConfig!.subshells).join(', '))
          .filter((str) => str !== correct),
      ),
    )
    const distractors = shuffle(distractorCandidates, rng).slice(0, 3)
    return {
      id: `${mode}-${el.atomicNumber}-${idx}`,
      mode,
      element: el,
      prompt: `What are the neutral ground-state electron shell populations for ${el.name} (${el.symbol}, Z = ${el.atomicNumber})?`,
      correctAnswer: correct,
      acceptedTypedAnswers: [correct, shells.join('/')],
      options: shuffle([correct, ...distractors], rng),
      explanation: `From NIST ASD ground-state configuration ${el.properties.electronConfig!.nistRaw}, ${el.name} has ${shells.length} occupied shells: ${correct} (total ${el.atomicNumber} electrons).`,
    }
  })
}

export function evaluateTypedAnswer(question: QuizQuestion, rawInput: string): {
  correct: boolean
  caseWarning?: string
} {
  const cleaned = rawInput.trim()
  if (!cleaned) return { correct: false }

  if (question.mode === 'name-to-symbol') {
    if (cleaned === question.correctAnswer) {
      return { correct: true }
    }
    if (cleaned.toLowerCase() === question.correctAnswer.toLowerCase()) {
      return {
        correct: false,
        caseWarning: `Chemical symbols are case-sensitive: write "${question.correctAnswer}" rather than "${cleaned}".`,
      }
    }
    return { correct: false }
  }

  const lower = cleaned.toLowerCase()
  const matched = question.acceptedTypedAnswers.some((ans) => ans.toLowerCase() === lower)
  return { correct: matched }
}
