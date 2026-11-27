import { useMemo, useRef, useState } from 'react'
import { Download, Table as TableIcon } from 'lucide-react'
import { FULL_ELEMENTS } from '../data/elements'
import { DATASET_META, FAMILIES, FAMILY_MAP } from '../data/sources'
import {
  computeScaleDomain,
  escapeCsvCell,
  formatNumber,
  NUMERIC_PROPERTIES,
  NUMERIC_PROPERTY_MAP,
} from '../domain/quantities'
import type {
  DensityUnit,
  ElementRecord,
  EnergyUnit,
  NumericPropertyId,
  TemperatureUnit,
  UnitPreferences,
} from '../domain/types'
import styles from '../styles/PeriodicTable.module.css'

type TrendScope = 'all' | `period-${number}` | `group-${number}` | `family-${string}`

interface TrendPreset {
  label: string
  propertyId: NumericPropertyId
  scope: TrendScope
  insight: string
}

const TREND_PRESETS: readonly TrendPreset[] = [
  {
    label: 'Ionization peaks (All)',
    propertyId: 'ionizationEnergy',
    scope: 'all',
    insight:
      'Notice the sharp sawtooth pattern: noble gases peak at the end of each period while alkali metals drop to the lowest values because their single outer s-electron is shielded.',
  },
  {
    label: 'Electronegativity (Period 2)',
    propertyId: 'electronegativity',
    scope: 'period-2',
    insight:
      'Across Period 2 (Li → F), increasing nuclear charge pulls bonding electrons more strongly, peaking at Fluorine (3.98); Neon has no standard Pauling value.',
  },
  {
    label: 'Alkali melting points',
    propertyId: 'meltingPoint',
    scope: 'family-alkali-metal',
    insight:
      'Down Group 1 (Li → Fr), larger atomic radii weaken metallic bonding, so melting points drop steadily—Caesium melts just above room temperature (301.6 K).',
  },
  {
    label: 'Noble gas radii',
    propertyId: 'vanDerWaalsRadius',
    scope: 'family-noble-gas',
    insight:
      'Adding electron shells down Group 18 generally expands the non-bonded van der Waals radius from Helium (140 pm) down to Radon (220 pm).',
  },
]

interface TrendsWorkspaceProps {
  unitPrefs: UnitPreferences
  selectedZ: number
  onInspectElement: (z: number) => void
  onUnitChange?: (next: UnitPreferences) => void
}

export function TrendsWorkspace({
  unitPrefs,
  selectedZ,
  onInspectElement,
  onUnitChange,
}: TrendsWorkspaceProps) {
  const [propertyId, setPropertyId] = useState<NumericPropertyId>('ionizationEnergy')
  const [scope, setScope] = useState<TrendScope>('all')
  const [connectLines, setConnectLines] = useState(true)
  const [useLog, setUseLog] = useState(false)
  const [showTable, setShowTable] = useState(false)
  const [hoveredZ, setHoveredZ] = useState<number | null>(null)
  const [activeInsight, setActiveInsight] = useState<string>(TREND_PRESETS[0].insight)
  const svgRef = useRef<SVGSVGElement | null>(null)

  const property = NUMERIC_PROPERTY_MAP.get(propertyId) ?? NUMERIC_PROPERTIES[0]
  const unit = property.getUnit(unitPrefs)

  const scopedElements = useMemo<ElementRecord[]>(() => {
    if (scope === 'all') return [...FULL_ELEMENTS]
    if (scope.startsWith('period-')) {
      const p = Number(scope.slice('period-'.length))
      return FULL_ELEMENTS.filter((el) => el.period === p)
    }
    if (scope.startsWith('group-')) {
      const g = Number(scope.slice('group-'.length))
      return FULL_ELEMENTS.filter((el) => el.group === g)
    }
    if (scope.startsWith('family-')) {
      const fam = scope.slice('family-'.length)
      return FULL_ELEMENTS.filter((el) => el.familyId === fam)
    }
    return [...FULL_ELEMENTS]
  }, [scope])

  const domain = useMemo(
    () => computeScaleDomain(scopedElements, property, unitPrefs, useLog),
    [scopedElements, property, unitPrefs, useLog],
  )

  const points = useMemo(() => {
    return scopedElements.map((el) => {
      const val = property.getDisplayValue(el, unitPrefs)
      const valid = val !== null && Number.isFinite(val) && (!useLog || val > 0)
      return { element: el, value: valid ? val : null }
    })
  }, [scopedElements, property, unitPrefs, useLog])

  const plottedPoints = points.filter(
    (pt): pt is { element: ElementRecord; value: number } => pt.value !== null,
  )

  // Chart dimensions
  const width = 920
  const height = 370
  const padLeft = 68
  const padRight = 24
  const padTop = 26
  const padBottom = 44
  const innerW = width - padLeft - padRight
  const innerH = height - padTop - padBottom

  const minZ = scopedElements.length > 0 ? Math.min(...scopedElements.map((e) => e.atomicNumber)) : 1
  const maxZ = scopedElements.length > 0 ? Math.max(...scopedElements.map((e) => e.atomicNumber)) : 118

  const xOf = (z: number) => {
    if (minZ === maxZ) return padLeft + innerW / 2
    return padLeft + ((z - minZ) / (maxZ - minZ)) * innerW
  }

  const yOf = (val: number) => {
    if (domain.isConstant) return padTop + innerH / 2
    const t = useLog
      ? (Math.log10(val) - Math.log10(domain.min)) / (Math.log10(domain.max) - Math.log10(domain.min))
      : (val - domain.min) / (domain.max - domain.min)
    return padTop + innerH - t * innerH
  }

  // Build polyline segments that break cleanly at missing points (no interpolation across gaps)
  const segments = useMemo(() => {
    if (!connectLines) return []
    const segs: { element: ElementRecord; value: number }[][] = []
    let current: { element: ElementRecord; value: number }[] = []
    for (const pt of points) {
      if (pt.value !== null) {
        current.push({ element: pt.element, value: pt.value })
      } else if (current.length > 0) {
        segs.push(current)
        current = []
      }
    }
    if (current.length > 0) segs.push(current)
    return segs
  }, [points, connectLines])

  const yTicks = useMemo(() => {
    if (domain.availableCount === 0) return []
    if (domain.isConstant) return [domain.min]
    const count = 5
    const ticks: number[] = []
    for (let i = 0; i <= count; i += 1) {
      const f = i / count
      const val = useLog
        ? Math.pow(
            10,
            Math.log10(domain.min) + f * (Math.log10(domain.max) - Math.log10(domain.min)),
          )
        : domain.min + f * (domain.max - domain.min)
      ticks.push(val)
    }
    return ticks
  }, [domain, useLog])

  const hoveredPoint =
    plottedPoints.find((pt) => pt.element.atomicNumber === hoveredZ) ??
    plottedPoints.find((pt) => pt.element.atomicNumber === selectedZ) ??
    plottedPoints[0] ??
    null

  const downloadCsv = () => {
    const header = ['AtomicNumber', 'Symbol', 'Name', `${property.label} (${unit})`, 'Status']
    const rows = points.map((pt) =>
      [
        pt.element.atomicNumber,
        pt.element.symbol,
        pt.element.name,
        pt.value ?? '',
        pt.value !== null ? property.getStatus(pt.element) : 'unavailable',
      ]
        .map(escapeCsvCell)
        .join(','),
    )
    const blob = new Blob([[header.map(escapeCsvCell).join(','), ...rows].join('\n')], {
      type: 'text/csv;charset=utf-8',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `openlab-ol01-trend-${property.id}-${DATASET_META.datasetVersion}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const downloadSvg = () => {
    if (!svgRef.current) return
    const serializer = new XMLSerializer()
    const svgStr = serializer.serializeToString(svgRef.current)
    const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `openlab-ol01-trend-${property.id}.svg`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <section className={styles.workspaceCard} aria-label="Periodic trends chart workspace">
      <div className={styles.workspaceCardHeader}>
        <div>
          <h2>Periodic Trends Plotter</h2>
          <p className={styles.subtitle}>
            Visualize how atomic properties repeat across periods, groups, or families. Points are
            colored by chemical family, and lines break cleanly over missing measurements.
          </p>
        </div>
        <div className={styles.controlGroup}>
          <button
            type="button"
            className={`${styles.actionBtn} ${showTable ? styles.actionBtnActive : ''}`}
            aria-pressed={showTable}
            onClick={() => setShowTable((prev) => !prev)}
          >
            <TableIcon size={14} aria-hidden="true" />
            <span>{showTable ? 'Hide table' : 'Data table'}</span>
          </button>
          <button type="button" className={styles.actionBtn} onClick={downloadSvg}>
            <Download size={14} aria-hidden="true" />
            <span>SVG</span>
          </button>
          <button type="button" className={styles.actionBtn} onClick={downloadCsv}>
            <Download size={14} aria-hidden="true" />
            <span>CSV</span>
          </button>
        </div>
      </div>

      {/* Guided student trend explorations */}
      <div
        className={styles.presetRow}
        role="group"
        aria-label="Guided periodic trend presets"
        style={{ marginBottom: 12 }}
      >
        {TREND_PRESETS.map((preset) => {
          const active = preset.propertyId === propertyId && preset.scope === scope
          return (
            <button
              key={preset.label}
              type="button"
              className={`${styles.presetBtn} ${active ? styles.presetBtnActive : ''}`}
              aria-pressed={active}
              onClick={() => {
                setPropertyId(preset.propertyId)
                setScope(preset.scope)
                setUseLog(false)
                setActiveInsight(preset.insight)
              }}
            >
              {preset.label}
            </button>
          )
        })}
      </div>

      <div className={styles.toolbar} style={{ marginBottom: 12 }}>
        <div className={styles.toolbarPrimary}>
          <label className={styles.selectLabel} htmlFor="trend-prop">
            <span>Y-Axis</span>
            <select
              id="trend-prop"
              className={styles.select}
              value={propertyId}
              onChange={(e) => {
                setPropertyId(e.target.value as NumericPropertyId)
                setActiveInsight('')
              }}
            >
              {NUMERIC_PROPERTIES.map((prop) => (
                <option key={prop.id} value={prop.id}>
                  {prop.label} ({prop.getUnit(unitPrefs)})
                </option>
              ))}
            </select>
          </label>

          <label className={styles.selectLabel} htmlFor="trend-scope">
            <span>Scope</span>
            <select
              id="trend-scope"
              className={styles.select}
              value={scope}
              onChange={(e) => {
                setScope(e.target.value as TrendScope)
                setActiveInsight('')
              }}
            >
              <option value="all">All 118 elements</option>
              <optgroup label="By Period">
                {[1, 2, 3, 4, 5, 6, 7].map((p) => (
                  <option key={`period-${p}`} value={`period-${p}`}>
                    Period {p}
                  </option>
                ))}
              </optgroup>
              <optgroup label="By Group">
                {Array.from({ length: 18 }, (_, i) => i + 1).map((g) => (
                  <option key={`group-${g}`} value={`group-${g}`}>
                    Group {g}
                  </option>
                ))}
              </optgroup>
              <optgroup label="By Family">
                {FAMILIES.map((f) => (
                  <option key={`family-${f.id}`} value={`family-${f.id}`}>
                    {f.label}
                  </option>
                ))}
              </optgroup>
            </select>
          </label>

          {onUnitChange && (propertyId === 'meltingPoint' || propertyId === 'boilingPoint') && (
            <label className={styles.selectLabel} htmlFor="trend-temp-unit">
              <span>Unit</span>
              <select
                id="trend-temp-unit"
                className={styles.select}
                value={unitPrefs.temperature}
                onChange={(e) =>
                  onUnitChange({ ...unitPrefs, temperature: e.target.value as TemperatureUnit })
                }
              >
                <option value="K">K</option>
                <option value="C">°C</option>
                <option value="F">°F</option>
              </select>
            </label>
          )}

          {onUnitChange && (propertyId === 'ionizationEnergy' || propertyId === 'electronAffinity') && (
            <label className={styles.selectLabel} htmlFor="trend-energy-unit">
              <span>Unit</span>
              <select
                id="trend-energy-unit"
                className={styles.select}
                value={unitPrefs.energy}
                onChange={(e) =>
                  onUnitChange({ ...unitPrefs, energy: e.target.value as EnergyUnit })
                }
              >
                <option value="eV">eV</option>
                <option value="kJ/mol">kJ/mol</option>
              </select>
            </label>
          )}

          {onUnitChange && propertyId === 'density' && (
            <label className={styles.selectLabel} htmlFor="trend-density-unit">
              <span>Unit</span>
              <select
                id="trend-density-unit"
                className={styles.select}
                value={unitPrefs.density}
                onChange={(e) =>
                  onUnitChange({ ...unitPrefs, density: e.target.value as DensityUnit })
                }
              >
                <option value="g/cm3">g/cm³</option>
                <option value="kg/m3">kg/m³</option>
              </select>
            </label>
          )}

          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={connectLines}
              onChange={(e) => setConnectLines(e.target.checked)}
            />
            <span>Connect adjacent</span>
          </label>

          <label className={styles.checkboxLabel}>
            <input type="checkbox" checked={useLog} onChange={(e) => setUseLog(e.target.checked)} />
            <span>Log₁₀ Y-axis</span>
          </label>
        </div>
      </div>

      {hoveredPoint && (
        <div className={styles.activePointBar} aria-live="polite">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
            <span
              className={`${styles.symbolPill} ${styles[`fam-${hoveredPoint.element.familyId}`]}`}
            >
              {hoveredPoint.element.symbol}
            </span>
            <span>
              <strong>
                {hoveredPoint.element.name} (Z = {hoveredPoint.element.atomicNumber})
              </strong>{' '}
              · {FAMILY_MAP.get(hoveredPoint.element.familyId)?.shortLabel} ·{' '}
              <strong className={styles.tabular}>
                {formatNumber(hoveredPoint.value, 4)} {unit}
              </strong>
            </span>
          </div>
          <button
            type="button"
            className={styles.inlineLinkBtn}
            onClick={() => onInspectElement(hoveredPoint.element.atomicNumber)}
          >
            Inspect {hoveredPoint.element.symbol} in Explorer →
          </button>
        </div>
      )}

      <div className={styles.metaStrip}>
        <span>
          <strong>{domain.availableCount}</strong> plotted · <strong>{domain.missingCount}</strong>{' '}
          unavailable
          {domain.excludedNonPositive > 0
            ? ` · ${domain.excludedNonPositive} excluded (≤ 0 in log mode)`
            : ''}
          {domain.availableCount > 0
            ? ` · Range: ${formatNumber(domain.min, 3)} – ${formatNumber(domain.max, 3)} ${unit}`
            : ''}
        </span>
        <span>Hover or focus any dot to read exact values · Click to open in Explorer</span>
      </div>

      {domain.availableCount === 0 ? (
        <div className={styles.emptyNotice}>
          <p>
            No comparable points are available for {property.label} in this scope
            {useLog ? ' with logarithmic scale enabled.' : '.'}
          </p>
        </div>
      ) : (
        <div className={styles.chartWrap}>
          <svg
            ref={svgRef}
            viewBox={`0 0 ${width} ${height}`}
            className={styles.trendSvg}
            role="img"
            aria-label={`${property.label} versus atomic number scatter plot. ${domain.availableCount} points plotted, ranging from ${formatNumber(domain.min, 3)} to ${formatNumber(domain.max, 3)} ${unit}.`}
          >
            {/* Horizontal gridlines & Y ticks */}
            {yTicks.map((tick, i) => {
              const y = yOf(tick)
              return (
                <g key={`ytick-${i}`}>
                  <line
                    x1={padLeft}
                    x2={width - padRight}
                    y1={y}
                    y2={y}
                    className={styles.chartGridLine}
                  />
                  <text
                    x={padLeft - 8}
                    y={y}
                    textAnchor="end"
                    dominantBaseline="central"
                    className={styles.chartTickLabel}
                  >
                    {formatNumber(tick, 2)}
                  </text>
                </g>
              )
            })}

            {/* Axes */}
            <line
              x1={padLeft}
              x2={padLeft}
              y1={padTop}
              y2={height - padBottom}
              className={styles.chartAxis}
            />
            <line
              x1={padLeft}
              x2={width - padRight}
              y1={height - padBottom}
              y2={height - padBottom}
              className={styles.chartAxis}
            />

            {/* Axis labels */}
            <text
              x={padLeft + innerW / 2}
              y={height - 10}
              textAnchor="middle"
              className={styles.chartAxisLabel}
            >
              Atomic Number (Z) — {minZ} to {maxZ}
            </text>
            <text
              x={16}
              y={padTop + innerH / 2}
              textAnchor="middle"
              transform={`rotate(-90 16 ${padTop + innerH / 2})`}
              className={styles.chartAxisLabel}
            >
              {property.shortLabel} ({unit}){useLog ? ' [log₁₀]' : ''}
            </text>

            {/* Connected segments (broken across gaps) */}
            {segments.map((seg, idx) =>
              seg.length > 1 ? (
                <polyline
                  key={`seg-${idx}`}
                  fill="none"
                  className={styles.chartLine}
                  points={seg
                    .map((pt) => `${xOf(pt.element.atomicNumber)},${yOf(pt.value)}`)
                    .join(' ')}
                />
              ) : null,
            )}

            {/* Plotted points colored by chemical family */}
            {plottedPoints.map((pt) => {
              const cx = xOf(pt.element.atomicNumber)
              const cy = yOf(pt.value)
              const isHighlighted =
                pt.element.atomicNumber === hoveredZ || pt.element.atomicNumber === selectedZ
              const famClass = styles[`fam-${pt.element.familyId}`]
              return (
                <g key={`pt-${pt.element.atomicNumber}`} className={famClass}>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isHighlighted ? 6.5 : 4.5}
                    className={isHighlighted ? styles.chartPointActive : styles.chartPoint}
                    tabIndex={0}
                    role="button"
                    aria-label={`${pt.element.name} (${pt.element.symbol}), Z=${pt.element.atomicNumber}: ${formatNumber(pt.value, 3)} ${unit}. Activate to inspect in Explorer.`}
                    onMouseEnter={() => setHoveredZ(pt.element.atomicNumber)}
                    onFocus={() => setHoveredZ(pt.element.atomicNumber)}
                    onClick={() => onInspectElement(pt.element.atomicNumber)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        onInspectElement(pt.element.atomicNumber)
                      }
                    }}
                  />
                  {isHighlighted && (
                    <text
                      x={cx}
                      y={Math.max(padTop + 12, cy - 11)}
                      textAnchor="middle"
                      className={styles.chartPointTag}
                    >
                      {pt.element.symbol} ({formatNumber(pt.value, 2)})
                    </text>
                  )}
                </g>
              )
            })}
          </svg>
        </div>
      )}

      {activeInsight && (
        <div className={styles.noteBox}>
          <strong>What to notice:</strong> {activeInsight}
        </div>
      )}

      <p className={styles.aliasLine} style={{ marginTop: 8 }}>
        {property.description} {property.notes ? `Note: ${property.notes}` : ''}
      </p>

      {showTable && (
        <div className={styles.listWrap} style={{ marginTop: 14, maxHeight: 320, overflowY: 'auto' }}>
          <table className={styles.listTable}>
            <thead>
              <tr>
                <th scope="col">Z</th>
                <th scope="col">Symbol</th>
                <th scope="col">Element</th>
                <th scope="col">Family</th>
                <th scope="col">
                  {property.label} ({unit})
                </th>
              </tr>
            </thead>
            <tbody>
              {points.map((pt) => (
                <tr
                  key={pt.element.atomicNumber}
                  className={styles.listRow}
                  onClick={() => onInspectElement(pt.element.atomicNumber)}
                >
                  <td className={styles.tabular}>{pt.element.atomicNumber}</td>
                  <td>
                    <span
                      className={`${styles.symbolPill} ${styles[`fam-${pt.element.familyId}`]}`}
                    >
                      {pt.element.symbol}
                    </span>
                  </td>
                  <td>{pt.element.name}</td>
                  <td className={styles.mutedCell}>
                    {FAMILY_MAP.get(pt.element.familyId)?.shortLabel ?? pt.element.familyId}
                  </td>
                  <td className={styles.tabular}>
                    {pt.value !== null ? formatNumber(pt.value, 4) : 'Not available'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
