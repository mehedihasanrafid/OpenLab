import styles from '../styles/AlgorithmStudio.module.css'

export type StepTone = 'ready' | 'active' | 'compare' | 'write' | 'aux' | 'done' | 'error'

interface StepExplainerBarProps {
  stepLabel: string
  actionLabel: string
  tone: StepTone
  caption: string
  detail?: string | null
  isPlaying?: boolean
}

const TONE_SYMBOL: Record<StepTone, string> = {
  ready: '●',
  active: '▶',
  compare: '⇄',
  write: '✎',
  aux: '◈',
  done: '✓',
  error: '!',
}

const TONE_CLASS: Record<StepTone, string> = {
  ready: styles.stepToneReady,
  active: styles.stepToneActive,
  compare: styles.stepToneCompare,
  write: styles.stepToneWrite,
  aux: styles.stepToneAux,
  done: styles.stepToneDone,
  error: styles.stepToneError,
}

export default function StepExplainerBar({
  stepLabel,
  actionLabel,
  tone,
  caption,
  detail,
  isPlaying = false,
}: StepExplainerBarProps) {
  return (
    <div
      className={`${styles.stepBanner} ${TONE_CLASS[tone]}`}
      aria-live={isPlaying ? 'off' : 'polite'}
      aria-atomic="true"
    >
      <div className={styles.stepBannerTop}>
        <span className={styles.stepCounterPill}>{stepLabel}</span>
        <span className={styles.stepActionBadge}>
          <span aria-hidden="true">{TONE_SYMBOL[tone]}</span> {actionLabel}
        </span>
      </div>
      <div className={styles.stepBannerCaption}>{caption}</div>
      {detail && <div className={styles.stepBannerDetail}>{detail}</div>}
    </div>
  )
}
