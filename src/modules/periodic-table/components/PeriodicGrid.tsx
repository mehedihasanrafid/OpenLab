import { useRef, useState } from 'react'
import { FAMILY_MAP } from '../data/sources'
import { computeShellPopulations } from '../domain/configurations'
import {
  NUMERIC_PROPERTY_MAP,
  normalizeToUnitInterval,
  sequentialRampColor,
  type ScaleDomain,
} from '../domain/quantities'
import { findNextGridElement, type GridNavDirection } from '../domain/search'
import type { ElementRecord, OverlayMode, UnitPreferences } from '../domain/types'
import styles from '../styles/PeriodicTable.module.css'

const GROUPS = Array.from({ length: 18 }, (_, i) => i + 1)
const PERIODS = [1, 2, 3, 4, 5, 6, 7]

interface PeriodicGridProps {
  elements: readonly ElementRecord[]
  matchedZSet: ReadonlySet<number>
  hasActiveFilter: boolean
  selectedZ: number
  favoriteZs: ReadonlySet<number>
  compareZs: readonly number[]
  overlay: OverlayMode
  scaleDomain: ScaleDomain | null
  unitPrefs: UnitPreferences
  comfortableZoom?: boolean
  onSelect: (z: number) => void
}

export function PeriodicGrid({
  elements,
  matchedZSet,
  hasActiveFilter,
  selectedZ,
  favoriteZs,
  compareZs,
  overlay,
  scaleDomain,
  unitPrefs,
  comfortableZoom = false,
  onSelect,
}: PeriodicGridProps) {
  const tileRefs = useRef<Map<number, HTMLButtonElement>>(new Map())
  const [hoveredZ, setHoveredZ] = useState<number | null>(null)
  const compareSet = new Set(compareZs)
  const numericProp =
    overlay !== 'family' && overlay !== 'block' && overlay !== 'state'
      ? NUMERIC_PROPERTY_MAP.get(overlay) ?? null
      : null

  const spotlightElement =
    elements.find((el) => el.atomicNumber === (hoveredZ ?? selectedZ)) ??
    elements.find((el) => el.atomicNumber === selectedZ) ??
    elements[0]
  const spotlightFamily = spotlightElement ? FAMILY_MAP.get(spotlightElement.familyId) : undefined
  const spotlightShells = spotlightElement?.properties.electronConfig
    ? computeShellPopulations(spotlightElement.properties.electronConfig.subshells)
    : null

  const focusElement = (z: number) => {
    const node = tileRefs.current.get(z)
    if (node) {
      node.focus()
      node.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    }
  }

  const handleTileKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    element: ElementRecord,
  ) => {
    let direction: GridNavDirection | null = null
    if (event.key === 'ArrowUp') direction = 'up'
    else if (event.key === 'ArrowDown') direction = 'down'
    else if (event.key === 'ArrowLeft') direction = 'left'
    else if (event.key === 'ArrowRight') direction = 'right'
    else if (event.key === 'Home') direction = 'home'
    else if (event.key === 'End') direction = 'end'

    if (!direction) return

    const next = findNextGridElement(elements, element, direction)
    if (next) {
      event.preventDefault()
      focusElement(next.atomicNumber)
    }
  }

  return (
    <div className={styles.gridScroller} role="region" aria-label="Periodic table of the elements">
      <div
        className={`${styles.periodicGrid} ${
          comfortableZoom ? styles.periodicGridComfortable : ''
        }`}
      >
        <div
          className={styles.axisCorner}
          style={{ gridRow: 1, gridColumn: 1 }}
          aria-hidden="true"
          title="Rows = Periods (1–7), Columns = Groups (1–18)"
        >
          P\G
        </div>

        {GROUPS.map((group) => (
          <div
            key={`group-${group}`}
            className={styles.groupHeader}
            style={{ gridRow: 1, gridColumn: group + 1 }}
            aria-hidden="true"
          >
            {group}
          </div>
        ))}

        {PERIODS.map((period) => (
          <div
            key={`period-${period}`}
            className={styles.periodHeader}
            style={{ gridRow: period + 1, gridColumn: 1 }}
            aria-hidden="true"
          >
            {period}
          </div>
        ))}

        {/* First-year student quick tile guide tucked into empty Periods 1–3, Groups 3–12 space */}
        {spotlightElement && (
          <div
            className={`${styles.gridSpotlight} ${styles[`fam-${spotlightElement.familyId}`]}`}
            style={{ gridRow: '2 / span 3', gridColumn: '4 / span 10' }}
            aria-hidden="true"
          >
            <div className={styles.spotlightLeft}>
              <div className={styles.spotlightSample}>
                <span className={styles.spotlightSampleZ}>{spotlightElement.atomicNumber}</span>
                <span className={styles.spotlightSampleSym}>{spotlightElement.symbol}</span>
                <span className={styles.spotlightSampleName}>
                  {spotlightElement.properties.abridgedWeight
                    ? spotlightElement.properties.abridgedWeight.raw
                    : spotlightElement.name}
                </span>
              </div>
              <div className={styles.spotlightInfo}>
                <div className={styles.spotlightEyebrow}>
                  {hoveredZ !== null ? 'Previewing element' : 'Selected element'}
                </div>
                <div className={styles.spotlightName}>
                  {spotlightElement.name} ({spotlightElement.symbol})
                </div>
                <div className={styles.spotlightMeta}>
                  {spotlightFamily?.label ?? spotlightElement.familyId} · Period{' '}
                  {spotlightElement.period}
                  {spotlightElement.group !== null ? `, Group ${spotlightElement.group}` : ' · f-block'}
                </div>
                <div className={styles.spotlightMeta}>
                  {spotlightShells
                    ? `Shells: ${spotlightShells.join(' · ')} (${spotlightShells[spotlightShells.length - 1]} outer e⁻)`
                    : 'NIST shell data unavailable (superheavy)'}
                </div>
              </div>
            </div>
            <div className={styles.spotlightKey}>
              <span>
                <strong>Top-left:</strong> Z (protons)
              </span>
              <span>
                <strong>Center:</strong> IUPAC symbol
              </span>
              <span>
                <strong>Bottom:</strong> {numericProp ? numericProp.shortLabel : overlay === 'block' ? 'Orbital block' : overlay === 'state' ? 'State at 298 K' : 'Element name'}
              </span>
            </div>
          </div>
        )}

        <button
          type="button"
          className={`${styles.seriesPlaceholder} ${styles['fam-lanthanoid']}`}
          style={{ gridRow: 7, gridColumn: 4 }}
          aria-label="Lanthanoid series range, atomic numbers 57 to 71. Not an element. Activate to jump to Lanthanum."
          onClick={() => {
            onSelect(57)
            focusElement(57)
          }}
        >
          <span className={styles.placeholderRange}>57–71</span>
          <span className={styles.placeholderTag}>La–Lu</span>
        </button>

        <button
          type="button"
          className={`${styles.seriesPlaceholder} ${styles['fam-actinoid']}`}
          style={{ gridRow: 8, gridColumn: 4 }}
          aria-label="Actinoid series range, atomic numbers 89 to 103. Not an element. Activate to jump to Actinium."
          onClick={() => {
            onSelect(89)
            focusElement(89)
          }}
        >
          <span className={styles.placeholderRange}>89–103</span>
          <span className={styles.placeholderTag}>Ac–Lr</span>
        </button>

        <div
          className={styles.seriesRowLabel}
          style={{ gridRow: 10, gridColumn: '1 / span 4' }}
          aria-hidden="true"
        >
          Lanthanoids (57–71)
        </div>
        <div
          className={styles.seriesRowLabel}
          style={{ gridRow: 11, gridColumn: '1 / span 4' }}
          aria-hidden="true"
        >
          Actinoids (89–103)
        </div>

        {elements.map((element) => {
          const isSelected = element.atomicNumber === selectedZ
          const isMatched = !hasActiveFilter || matchedZSet.has(element.atomicNumber)
          const isFav = favoriteZs.has(element.atomicNumber)
          const isCompared = compareSet.has(element.atomicNumber)
          const family = FAMILY_MAP.get(element.familyId)

          // Compute theme-aware overlay class/styling & bottom metric label
          let semanticOverlayClass = styles[`fam-${element.familyId}`]
          let inlineOverlayStyle: React.CSSProperties | undefined
          let isUnavailableOverlay = false
          let bottomLabel = element.name
          let ariaMetric = family?.label ?? element.familyId

          if (overlay === 'block') {
            semanticOverlayClass = styles[`blk-${element.block}`]
            bottomLabel = `${element.block}-block`
            ariaMetric = `${element.block}-block`
          } else if (overlay === 'state') {
            const stateRec = element.properties.standardState
            if (stateRec) {
              semanticOverlayClass = styles[`state-${stateRec.value}`]
              bottomLabel =
                stateRec.status === 'predicted' ? `${stateRec.value}*` : stateRec.value
              ariaMetric = `${stateRec.value} (${stateRec.status})`
            } else {
              semanticOverlayClass = ''
              isUnavailableOverlay = true
              bottomLabel = 'N/A'
              ariaMetric = 'state not available'
            }
          } else if (numericProp && scaleDomain) {
            semanticOverlayClass = ''
            const val = numericProp.getDisplayValue(element, unitPrefs)
            const t = val !== null ? normalizeToUnitInterval(val, scaleDomain) : null
            if (val !== null && t !== null) {
              const ramp = sequentialRampColor(t)
              inlineOverlayStyle = { background: ramp.bg, borderColor: ramp.border }
              const formatted = numericProp.formatShort(val, unitPrefs)
              const status = numericProp.getStatus(element)
              bottomLabel = status === 'predicted' ? `(${formatted})` : formatted
              ariaMetric = `${numericProp.shortLabel} ${formatted} ${numericProp.getUnit(unitPrefs)}`
            } else {
              isUnavailableOverlay = true
              bottomLabel = '—'
              ariaMetric = `${numericProp.shortLabel} not available`
            }
          } else if (element.properties.abridgedWeight) {
            ariaMetric = `${family?.label ?? element.familyId}, atomic weight ${element.properties.abridgedWeight.value}`
          }

          return (
            <button
              key={element.atomicNumber}
              ref={(node) => {
                if (node) tileRefs.current.set(element.atomicNumber, node)
                else tileRefs.current.delete(element.atomicNumber)
              }}
              type="button"
              className={[
                styles.tile,
                semanticOverlayClass,
                isUnavailableOverlay ? styles.tileUnavailable : '',
                isSelected ? styles.tileSelected : '',
                !isMatched ? styles.tileDimmed : '',
              ]
                .filter(Boolean)
                .join(' ')}
              style={{
                gridRow: element.layout.row + 1,
                gridColumn: element.layout.column + 1,
                ...inlineOverlayStyle,
              }}
              aria-pressed={isSelected}
              aria-label={`${element.name}, symbol ${element.symbol}, atomic number ${element.atomicNumber}, ${ariaMetric}${
                isFav ? ', favorited' : ''
              }${isCompared ? ', pinned to compare' : ''}${
                hasActiveFilter && !isMatched ? ', dimmed by active filter' : ''
              }`}
              onMouseEnter={() => setHoveredZ(element.atomicNumber)}
              onMouseLeave={() => setHoveredZ((curr) => (curr === element.atomicNumber ? null : curr))}
              onFocus={() => setHoveredZ(element.atomicNumber)}
              onBlur={() => setHoveredZ((curr) => (curr === element.atomicNumber ? null : curr))}
              onClick={() => onSelect(element.atomicNumber)}
              onKeyDown={(e) => handleTileKeyDown(e, element)}
            >
              <span className={styles.tileTop}>
                <span className={styles.tileZ}>{element.atomicNumber}</span>
                <span className={styles.tileMarkers} aria-hidden="true">
                  {isFav && <span className={styles.favMarker}>★</span>}
                  {isCompared && <span className={styles.compareMarker}>C</span>}
                  {isSelected && <span className={styles.selectedDot} />}
                </span>
              </span>
              <span className={styles.tileSymbol}>{element.symbol}</span>
              <span className={styles.tileName}>{bottomLabel}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
