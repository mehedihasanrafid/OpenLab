import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Keyboard, Pause, Play, SkipBack, SkipForward } from 'lucide-react'
import styles from '../styles/AlgorithmStudio.module.css'

const SPEED_OPTIONS = [0.25, 0.5, 1, 2, 4, 8] as const

interface PlaybackTransportProps {
  cursor: number
  totalSteps: number
  isPlaying: boolean
  speed: number
  onSpeedChange: (speed: number) => void
  onCursorChange: (cursor: number) => void
  onTogglePlay: () => void
  onStepBack: () => void
  onStepForward: () => void
  onReset: () => void
  onJumpEnd: () => void
  hasPendingEdit?: boolean
  enableShortcuts?: boolean
}

export default function PlaybackTransport({
  cursor,
  totalSteps,
  isPlaying,
  speed,
  onSpeedChange,
  onCursorChange,
  onTogglePlay,
  onStepBack,
  onStepForward,
  onReset,
  onJumpEnd,
  hasPendingEdit = false,
  enableShortcuts = true,
}: PlaybackTransportProps) {
  const [shortcutsActive, setShortcutsActive] = useState(enableShortcuts)

  useEffect(() => {
    setShortcutsActive(enableShortcuts)
  }, [enableShortcuts])

  useEffect(() => {
    if (!shortcutsActive) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target as HTMLElement | null
      const tag = target?.tagName
      if (
        target &&
        (tag === 'INPUT' ||
          tag === 'TEXTAREA' ||
          tag === 'SELECT' ||
          target.isContentEditable)
      ) {
        return
      }
      // Never hijack Space when a user is activating a focused button, link, or summary
      if (event.code === 'Space') {
        if (tag === 'BUTTON' || tag === 'A' || tag === 'SUMMARY') return
        event.preventDefault()
        onTogglePlay()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onStepBack()
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        onStepForward()
      } else if (event.key === 'Home') {
        event.preventDefault()
        onReset()
      } else if (event.key === 'End') {
        event.preventDefault()
        onJumpEnd()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [shortcutsActive, onTogglePlay, onStepBack, onStepForward, onReset, onJumpEnd])

  return (
    <section className={`${styles.panel} ${styles.transportCard}`} aria-label="Playback controls">
      <div className={styles.transportRow}>
        <div className={styles.transportButtons}>
          <button
            type="button"
            className={styles.btnSecondary}
            onClick={onReset}
            disabled={cursor === 0 && !isPlaying}
            title="Reset to start (Home)"
          >
            <SkipBack size={15} aria-hidden="true" /> Reset
          </button>
          <button
            type="button"
            className={styles.btnSecondary}
            onClick={onStepBack}
            disabled={cursor === 0}
            title="Step backward (Left Arrow)"
          >
            <ChevronLeft size={16} aria-hidden="true" /> Back
          </button>
          <button
            type="button"
            className={styles.btnPrimary}
            onClick={onTogglePlay}
            title="Play or Pause (Space)"
          >
            {isPlaying ? (
              <>
                <Pause size={15} aria-hidden="true" /> Pause
              </>
            ) : cursor >= totalSteps && !hasPendingEdit ? (
              <>
                <Play size={15} aria-hidden="true" /> Replay
              </>
            ) : (
              <>
                <Play size={15} aria-hidden="true" /> Play
              </>
            )}
          </button>
          <button
            type="button"
            className={styles.btnSecondary}
            onClick={onStepForward}
            disabled={cursor >= totalSteps}
            title="Step forward (Right Arrow)"
          >
            Next <ChevronRight size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={styles.btnSecondary}
            onClick={onJumpEnd}
            disabled={cursor >= totalSteps}
            title="Jump to final step (End)"
          >
            End <SkipForward size={15} aria-hidden="true" />
          </button>
        </div>

        <div className={styles.transportMeta}>
          <label htmlFor="shared-playback-speed" style={{ color: 'var(--studio-muted)', fontSize: 12, fontWeight: 700 }}>
            Speed
          </label>
          <select
            id="shared-playback-speed"
            className={styles.selectInput}
            style={{ height: 34 }}
            value={speed}
            onChange={(e) => onSpeedChange(Number(e.target.value))}
          >
            {SPEED_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}×
              </option>
            ))}
          </select>
          <span className={styles.stepProgressPill}>
            Step {cursor} / {totalSteps}
          </span>
        </div>
      </div>

      <div className={styles.scrubberRow}>
        <label className="sr-only" htmlFor="shared-trace-scrubber">
          Scrub execution trace
        </label>
        <input
          id="shared-trace-scrubber"
          type="range"
          className={styles.scrubber}
          min={0}
          max={totalSteps}
          value={cursor}
          aria-valuetext={`Step ${cursor} of ${totalSteps}`}
          onChange={(e) => onCursorChange(Number(e.target.value))}
        />
      </div>

      <div className={styles.shortcutRow}>
        <div className={styles.shortcutHint}>
          <span>
            <span className={styles.kbd}>Space</span> Play/Pause
          </span>
          <span>
            <span className={styles.kbd}>←</span> / <span className={styles.kbd}>→</span> Step
          </span>
          <span>
            <span className={styles.kbd}>Home</span> Reset
          </span>
          <span>
            <span className={styles.kbd}>End</span> Final
          </span>
        </div>
        <button
          type="button"
          className={styles.btnGhost}
          aria-pressed={shortcutsActive}
          onClick={() => setShortcutsActive((prev) => !prev)}
          title="Toggle keyboard playback shortcuts"
        >
          <Keyboard size={13} aria-hidden="true" /> Keys: {shortcutsActive ? 'On' : 'Off'}
        </button>
      </div>
    </section>
  )
}
