import { SHELL_NAMES } from '../domain/configurations'
import styles from '../styles/PeriodicTable.module.css'

interface ShellDiagramProps {
  symbol: string
  atomicNumber: number
  shells: readonly number[]
  neutrons?: number | null
  electronCountOverride?: number
  size?: number
  familyClassName?: string
}

export function ShellDiagram({
  symbol,
  atomicNumber,
  shells,
  neutrons = null,
  electronCountOverride,
  size = 228,
  familyClassName = '',
}: ShellDiagramProps) {
  const center = size / 2
  const nucleusRadius = Math.max(20, size * 0.115)
  const maxRadius = center - 14
  const ringCount = shells.length
  const ringSpacing = ringCount > 0 ? (maxRadius - nucleusRadius - 10) / ringCount : 0
  const totalElectrons =
    electronCountOverride ?? shells.reduce((sum, count) => sum + count, 0)
  const outerShellCount = ringCount > 0 ? shells[ringCount - 1] : null

  const accessibleSummary =
    neutrons !== null
      ? `Schematic shell model for ${symbol}: nucleus with ${atomicNumber} protons and ${neutrons} neutrons, surrounded by ${totalElectrons} electrons across ${ringCount} shells (${shells.join(', ')}). Not to scale.`
      : `Schematic neutral shell model for ${symbol}: nucleus with ${atomicNumber} protons, surrounded by ${totalElectrons} electrons across ${ringCount} shells (${shells.join(', ')}). Not to scale.`

  return (
    <figure className={`${styles.shellFigure} ${familyClassName}`}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-label={accessibleSummary}
        className={styles.shellSvg}
      >
        {/* Occupied concentric rings */}
        {shells.map((count, idx) => {
          const isOutermost = idx === ringCount - 1
          const r = nucleusRadius + 10 + ringSpacing * (idx + 1)
          const dots = []
          for (let e = 0; e < count; e += 1) {
            // Deterministic angles starting from top (-PI/2)
            const angle = -Math.PI / 2 + (2 * Math.PI * e) / Math.max(1, count)
            const cx = center + r * Math.cos(angle)
            const cy = center + r * Math.sin(angle)
            dots.push(
              <circle
                key={`e-${idx}-${e}`}
                cx={cx}
                cy={cy}
                r={isOutermost ? (ringCount >= 6 ? 3.6 : 4.4) : ringCount >= 6 ? 3 : 3.8}
                className={isOutermost ? styles.shellElectronValence : styles.shellElectron}
              />,
            )
          }

          return (
            <g key={`shell-${idx}`}>
              <circle
                cx={center}
                cy={center}
                r={r}
                className={isOutermost ? styles.shellRingValence : styles.shellRing}
              />
              {dots}
            </g>
          )
        })}

        {/* Symbolic nucleus */}
        <circle cx={center} cy={center} r={nucleusRadius} className={styles.shellNucleus} />
        <text
          x={center}
          y={neutrons !== null ? center - 4 : center - 3}
          textAnchor="middle"
          dominantBaseline="central"
          className={styles.shellNucleusSymbol}
        >
          {symbol}
        </text>
        <text
          x={center}
          y={neutrons !== null ? center + 10 : center + 11}
          textAnchor="middle"
          dominantBaseline="central"
          className={styles.shellNucleusSub}
        >
          {neutrons !== null ? `${atomicNumber}p⁺ ${neutrons}n⁰` : `${atomicNumber}p⁺`}
        </text>
      </svg>

      <figcaption className={styles.shellCaption}>
        <span>Schematic shell model · not to scale</span>
        {shells.length > 0 && (
          <>
            <span className={styles.shellCountsLine}>
              {shells.map((count, i) => `${SHELL_NAMES[i] ?? `n${i + 1}`}:${count}`).join(' · ')}
            </span>
            <span className={styles.shellLegendRow}>
              {ringCount > 1 && (
                <span className={styles.shellLegendItem}>
                  <span className={styles.dotInner} aria-hidden="true" />
                  <span>Inner shells</span>
                </span>
              )}
              <span className={styles.shellLegendItem}>
                <span className={styles.dotValence} aria-hidden="true" />
                <span>Outer shell ({outerShellCount} e⁻)</span>
              </span>
            </span>
          </>
        )}
      </figcaption>
    </figure>
  )
}
