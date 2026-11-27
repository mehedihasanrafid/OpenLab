import { useEffect, useState } from 'react'
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react'
import { FULL_ELEMENTS } from '../data/elements'
import {
  evaluateTypedAnswer,
  generateQuizQuestions,
  type QuizMode,
  type QuizQuestion,
  type QuizScope,
} from '../domain/quiz'
import styles from '../styles/PeriodicTable.module.css'

const OPTION_KEYS = ['A', 'B', 'C', 'D'] as const

interface PracticeWorkspaceProps {
  onInspectElement: (z: number) => void
}

export function PracticeWorkspace({ onInspectElement }: PracticeWorkspaceProps) {
  const [mode, setMode] = useState<QuizMode>('symbol-to-name')
  const [scope, setScope] = useState<QuizScope>('first-20')
  const [inputStyle, setInputStyle] = useState<'choice' | 'typed'>('choice')
  const [questions, setQuestions] = useState<QuizQuestion[]>(() =>
    generateQuizQuestions(FULL_ELEMENTS, 'symbol-to-name', 'first-20', 10, 42),
  )
  const [index, setIndex] = useState(0)
  const [typedInput, setTypedInput] = useState('')
  const [feedback, setFeedback] = useState<{
    status: 'correct' | 'incorrect' | 'skipped'
    chosen?: string
    caseWarning?: string
  } | null>(null)
  const [stats, setStats] = useState({ correct: 0, incorrect: 0, skipped: 0 })
  const [missedZs, setMissedZs] = useState<number[]>([])
  const [finished, setFinished] = useState(false)

  const startSession = (
    nextMode = mode,
    nextScope = scope,
    onlyZs?: readonly number[],
  ) => {
    const qs = generateQuizQuestions(
      FULL_ELEMENTS,
      nextMode,
      nextScope,
      onlyZs ? onlyZs.length : 10,
      Date.now(),
      onlyZs,
    )
    setQuestions(qs)
    setIndex(0)
    setTypedInput('')
    setFeedback(null)
    setStats({ correct: 0, incorrect: 0, skipped: 0 })
    setMissedZs([])
    setFinished(false)
  }

  const current = questions[index]

  const submitChoice = (choice: string) => {
    if (!current || feedback) return
    const isCorrect = choice === current.correctAnswer
    setFeedback({ status: isCorrect ? 'correct' : 'incorrect', chosen: choice })
    setStats((prev) => ({
      ...prev,
      correct: prev.correct + (isCorrect ? 1 : 0),
      incorrect: prev.incorrect + (isCorrect ? 0 : 1),
    }))
    if (!isCorrect) {
      setMissedZs((prev) =>
        prev.includes(current.element.atomicNumber) ? prev : [...prev, current.element.atomicNumber],
      )
    }
  }

  const submitTyped = (e: React.FormEvent) => {
    e.preventDefault()
    if (!current || feedback || !typedInput.trim()) return
    const res = evaluateTypedAnswer(current, typedInput)
    setFeedback({
      status: res.correct ? 'correct' : 'incorrect',
      chosen: typedInput.trim(),
      caseWarning: res.caseWarning,
    })
    setStats((prev) => ({
      ...prev,
      correct: prev.correct + (res.correct ? 1 : 0),
      incorrect: prev.incorrect + (res.correct ? 0 : 1),
    }))
    if (!res.correct) {
      setMissedZs((prev) =>
        prev.includes(current.element.atomicNumber) ? prev : [...prev, current.element.atomicNumber],
      )
    }
  }

  const skipQuestion = () => {
    if (!current || feedback) return
    setFeedback({ status: 'skipped' })
    setStats((prev) => ({ ...prev, skipped: prev.skipped + 1 }))
    setMissedZs((prev) =>
      prev.includes(current.element.atomicNumber) ? prev : [...prev, current.element.atomicNumber],
    )
  }

  const advance = () => {
    if (index + 1 >= questions.length) {
      setFinished(true)
    } else {
      setIndex((prev) => prev + 1)
      setTypedInput('')
      setFeedback(null)
    }
  }

  // Optional 1-4 keyboard shortcuts for multiple choice (ignored when focused on inputs/selects)
  useEffect(() => {
    if (finished || !current || (inputStyle !== 'choice' && mode !== 'family')) return
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
      if (!feedback) {
        const idx = ['1', '2', '3', '4'].indexOf(e.key)
        if (idx >= 0 && current.options[idx]) {
          e.preventDefault()
          submitChoice(current.options[idx])
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  const attempted = stats.correct + stats.incorrect
  const accuracy = attempted > 0 ? Math.round((stats.correct / attempted) * 100) : null
  const completedCount = finished ? questions.length : index + (feedback ? 1 : 0)
  const progressPct = questions.length > 0 ? Math.round((completedCount / questions.length) * 100) : 0

  return (
    <section className={styles.workspaceCard} aria-label="Chemistry practice quiz">
      <div className={styles.workspaceCardHeader}>
        <div>
          <h2>Practice &amp; Study Lab</h2>
          <p className={styles.subtitle}>
            Generated strictly from validated IUPAC and NIST ASD records. No timer pressure—read
            each explanation before moving on.
          </p>
        </div>
        <button type="button" className={styles.actionBtn} onClick={() => startSession()}>
          <RotateCcw size={14} aria-hidden="true" />
          <span>New round</span>
        </button>
      </div>

      <div className={styles.toolbar} style={{ marginBottom: 12 }}>
        <div className={styles.toolbarPrimary}>
          <label className={styles.selectLabel} htmlFor="quiz-mode">
            <span>Mode</span>
            <select
              id="quiz-mode"
              className={styles.select}
              value={mode}
              onChange={(e) => {
                const next = e.target.value as QuizMode
                setMode(next)
                startSession(next, scope)
              }}
            >
              <option value="symbol-to-name">Symbol → Name</option>
              <option value="name-to-symbol">Name → Symbol</option>
              <option value="z-to-element">Atomic Number → Element</option>
              <option value="family">Chemical Family</option>
              <option value="shells">Electron Shell Counts (NIST)</option>
            </select>
          </label>

          <label className={styles.selectLabel} htmlFor="quiz-scope">
            <span>Set</span>
            <select
              id="quiz-scope"
              className={styles.select}
              value={scope}
              onChange={(e) => {
                const next = e.target.value as QuizScope
                setScope(next)
                startSession(mode, next)
              }}
            >
              <option value="first-20">First 20 elements</option>
              <option value="main-group">Main group (s &amp; p)</option>
              <option value="transition">Transition metals</option>
              <option value="all-118">All 118 elements</option>
            </select>
          </label>

          {mode !== 'family' && (
            <div className={styles.segmented} role="group" aria-label="Answer style">
              <button
                type="button"
                className={`${styles.segmentedBtn} ${
                  inputStyle === 'choice' ? styles.segmentedBtnActive : ''
                }`}
                aria-pressed={inputStyle === 'choice'}
                onClick={() => setInputStyle('choice')}
              >
                Multiple choice
              </button>
              <button
                type="button"
                className={`${styles.segmentedBtn} ${
                  inputStyle === 'typed' ? styles.segmentedBtnActive : ''
                }`}
                aria-pressed={inputStyle === 'typed'}
                onClick={() => setInputStyle('typed')}
              >
                Typed
              </button>
            </div>
          )}
        </div>
      </div>

      <div className={styles.metaStrip}>
        <span>
          Question{' '}
          <strong>
            {Math.min(index + 1, questions.length)} / {questions.length}
          </strong>
          {inputStyle === 'choice' || mode === 'family' ? ' · Keys 1–4 choose an answer' : ''}
        </span>
        <div className={styles.scorePills}>
          <span className={styles.scorePill}>Correct: {stats.correct}</span>
          <span className={styles.scorePill}>Incorrect: {stats.incorrect}</span>
          <span className={styles.scorePill}>Skipped: {stats.skipped}</span>
          {accuracy !== null && <span className={styles.scorePill}>Accuracy: {accuracy}%</span>}
        </div>
      </div>

      <div
        className={styles.progressTrack}
        role="progressbar"
        aria-valuenow={progressPct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Round progress"
      >
        <div className={styles.progressFill} style={{ width: `${progressPct}%` }} />
      </div>

      {finished ? (
        <div className={styles.quizCard}>
          <h3 style={{ margin: '0 0 8px' }}>Round Complete</h3>
          <p className={styles.subtitle}>
            You answered <strong>{stats.correct}</strong> of <strong>{attempted}</strong> attempted
            questions correctly ({accuracy !== null ? `${accuracy}%` : 'no attempts'}), with{' '}
            <strong>{stats.skipped}</strong> skipped.
          </p>
          <div className={styles.controlGroup} style={{ marginTop: 14 }}>
            <button type="button" className={styles.primarySmallBtn} onClick={() => startSession()}>
              Start fresh round
            </button>
            {missedZs.length > 0 && (
              <button
                type="button"
                className={styles.actionBtn}
                onClick={() => startSession(mode, scope, missedZs)}
              >
                Retry {missedZs.length} missed / skipped
              </button>
            )}
          </div>
        </div>
      ) : current ? (
        <div className={styles.quizCard}>
          <h3 className={styles.quizPrompt}>{current.prompt}</h3>

          {inputStyle === 'choice' || mode === 'family' ? (
            <div className={styles.quizOptions}>
              {current.options.map((opt, optIdx) => {
                const isCorrectOpt = opt === current.correctAnswer
                const isChosen = feedback?.chosen === opt
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={Boolean(feedback)}
                    className={[
                      styles.quizOptionBtn,
                      feedback && isCorrectOpt ? styles.quizOptionCorrect : '',
                      feedback && isChosen && !isCorrectOpt ? styles.quizOptionWrong : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    onClick={() => submitChoice(opt)}
                  >
                    <span className={styles.quizOptionKey} aria-hidden="true">
                      {OPTION_KEYS[optIdx] ?? optIdx + 1}
                    </span>
                    <span>{opt}</span>
                  </button>
                )
              })}
            </div>
          ) : (
            <form onSubmit={submitTyped} className={styles.formulaInputRow}>
              <label htmlFor="quiz-typed" className={styles.srOnly}>
                Type your answer
              </label>
              <input
                id="quiz-typed"
                type="text"
                className={styles.formulaInput}
                disabled={Boolean(feedback)}
                value={typedInput}
                onChange={(e) => setTypedInput(e.target.value)}
                placeholder={
                  mode === 'name-to-symbol'
                    ? 'Enter exact symbol (e.g. Fe, Na)…'
                    : mode === 'shells'
                      ? 'Enter comma-separated shell counts (e.g. 2, 8, 1)…'
                      : 'Type element name…'
                }
                autoComplete="off"
                spellCheck={false}
              />
              <button
                type="submit"
                className={styles.primarySmallBtn}
                disabled={Boolean(feedback) || !typedInput.trim()}
              >
                Check
              </button>
            </form>
          )}

          {!feedback ? (
            <div style={{ marginTop: 12 }}>
              <button type="button" className={styles.inlineLinkBtn} onClick={skipQuestion}>
                Skip question
              </button>
            </div>
          ) : (
            <div className={styles.quizFeedback} role="status" aria-live="polite">
              <div className={styles.quizFeedbackTitle}>
                {feedback.status === 'correct' ? (
                  <>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>Correct!</span>
                  </>
                ) : feedback.status === 'skipped' ? (
                  <span>Skipped — Answer: {current.correctAnswer}</span>
                ) : (
                  <>
                    <XCircle size={16} aria-hidden="true" />
                    <span>Incorrect — Answer: {current.correctAnswer}</span>
                  </>
                )}
              </div>
              {feedback.caseWarning && <p className={styles.aliasLine}>{feedback.caseWarning}</p>}
              <p style={{ margin: '6px 0 10px', fontSize: 13.5 }}>{current.explanation}</p>
              <div className={styles.controlGroup}>
                <button type="button" className={styles.primarySmallBtn} onClick={advance}>
                  {index + 1 >= questions.length ? 'Finish round' : 'Next question →'}
                </button>
                <button
                  type="button"
                  className={styles.actionBtn}
                  onClick={() => onInspectElement(current.element.atomicNumber)}
                >
                  Inspect {current.element.symbol} in Explorer
                </button>
              </div>
            </div>
          )}
        </div>
      ) : null}
    </section>
  )
}
