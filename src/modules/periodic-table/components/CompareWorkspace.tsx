import { useState } from 'react'
import { ArrowLeft, ArrowRight, Download, Plus, Trash2 } from 'lucide-react'
import { FULL_ELEMENTS, FULL_ELEMENTS_BY_Z } from '../data/elements'
import { DATASET_META, FAMILY_MAP } from '../data/sources'
import { formatNobleGasShorthand } from '../domain/configurations'
import {
  buildElementsCsv,
  formatNumber,
  NUMERIC_PROPERTIES,
  NUMERIC_PROPERTY_MAP,
} from '../domain/quantities'
import type {
  DensityUnit,
  ElementRecord,
  EnergyUnit,
  TemperatureUnit,
  UnitPreferences,
} from '../domain/types'
import styles from '../styles/PeriodicTable.module.css'

const COMPARE_PRESETS: readonly { label: string; zs: readonly number[] }[] = [
  { label: 'Alkali metals (Li, Na, K)', zs: [3, 11, 19] },
  { label: 'Halogens (F, Cl, Br, I)', zs: [9, 17, 35, 53] },
  { label: 'Period 2 (C, N, O, F)', zs: [6, 7, 8, 9] },
  { label: 'Everyday metals (Al, Ti, Fe, Cu)', zs: [13, 22, 26, 29] },
]

interface CompareWorkspaceProps {
  compareZs: readonly number[]
  unitPrefs: UnitPreferences
  onChangeCompareZs: (next: number[]) => void
  onInspectElement: (z: number) => void
  onUnitChange?: (next: UnitPreferences) => void
}

function triggerDownload(content: string, filename: string, mime: string) {
  const blob = new Blob([content], { type: mime })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export function CompareWorkspace({
  compareZs,
  unitPrefs,
  onChangeCompareZs,
  onInspectElement,
  onUnitChange,
}: CompareWorkspaceProps) {
  const [pickerZ, setPickerZ] = useState<number>(8)
  const [notice, setNotice] = useState<string | null>(null)

  const elements: ElementRecord[] = compareZs
    .map((z) => FULL_ELEMENTS_BY_Z.get(z))
    .filter((el): el is ElementRecord => Boolean(el))

  const addElement = (z: number) => {
    if (compareZs.includes(z)) {
      setNotice(`${FULL_ELEMENTS_BY_Z.get(z)?.name ?? 'Element'} is already in the comparison.`)
      return
    }
    if (compareZs.length >= 4) {
      setNotice('Comparison is capped at 4 elements. Remove one to add another.')
      return
    }
    setNotice(null)
    onChangeCompareZs([...compareZs, z])
  }

  const removeElement = (z: number) => {
    setNotice(null)
    onChangeCompareZs(compareZs.filter((item) => item !== z))
  }

  const moveElement = (index: number, delta: -1 | 1) => {
    const target = index + delta
    if (target < 0 || target >= compareZs.length) return
    const next = [...compareZs]
    ;[next[index], next[target]] = [next[target], next[index]]
    onChangeCompareZs(next)
  }

  const exportCsv = () => {
    if (elements.length === 0) return
    const csv = buildElementsCsv(elements, unitPrefs)
    triggerDownload(
      csv,
      `openlab-ol01-compare-${DATASET_META.datasetVersion}.csv`,
      'text/csv;charset=utf-8',
    )
  }

  const exportJson = () => {
    if (elements.length === 0) return
    const payload = {
      format: 'openlab-ol01-comparison',
      datasetVersion: DATASET_META.datasetVersion,
      units: unitPrefs,
      elements: elements.map((el) => ({
        atomicNumber: el.atomicNumber,
        symbol: el.symbol,
        name: el.name,
        family: el.familyId,
        period: el.period,
        group: el.group,
        block: el.block,
        properties: el.properties,
      })),
    }
    triggerDownload(
      JSON.stringify(payload, null, 2),
      `openlab-ol01-compare-${DATASET_META.datasetVersion}.json`,
      'application/json;charset=utf-8',
    )
  }

  // Quick student highlights when comparing 2+ elements
  const highlights = (() => {
    if (elements.length < 2) return []
    const items: { label: string; winner: string; value: string }[] = []
    const checks: readonly { id: 'abridgedWeight' | 'electronegativity' | 'ionizationEnergy'; label: string }[] = [
      { id: 'abridgedWeight', label: 'Heaviest atomic weight' },
      { id: 'electronegativity', label: 'Strongest electron pull (EN)' },
      { id: 'ionizationEnergy', label: 'Highest 1st ionization energy' },
    ]
    for (const check of checks) {
      const prop = NUMERIC_PROPERTY_MAP.get(check.id)
      if (!prop) continue
      let bestVal = -Infinity
      let bestEls: ElementRecord[] = []
      for (const el of elements) {
        const v = prop.getDisplayValue(el, unitPrefs)
        if (v === null) continue
        if (v > bestVal) {
          bestVal = v
          bestEls = [el]
        } else if (v === bestVal) {
          bestEls.push(el)
        }
      }
      if (bestEls.length > 0 && bestVal > -Infinity) {
        items.push({
          label: check.label,
          winner: bestEls.map((e) => `${e.name} (${e.symbol})`).join(', '),
          value: `${prop.formatShort(bestVal, unitPrefs)} ${prop.getUnit(unitPrefs)}`,
        })
      }
    }
    return items
  })()

  const colSpanAll = elements.length + 1 + (elements.length === 2 ? 1 : 0)

  return (
    <section className={styles.workspaceCard} aria-label="Element comparison workspace">
      <div className={styles.workspaceCardHeader}>
        <div>
          <h2>Compare Elements (up to 4)</h2>
          <p className={styles.subtitle}>
            Inspect side-by-side verified properties, min/max badges, and pairwise differences.
            Missing measurements stay clearly marked instead of zeroed out.
          </p>
        </div>
        <div className={styles.controlGroup}>
          <button
            type="button"
            className={styles.actionBtn}
            disabled={elements.length === 0}
            onClick={exportCsv}
          >
            <Download size={14} aria-hidden="true" />
            <span>CSV</span>
          </button>
          <button
            type="button"
            className={styles.actionBtn}
            disabled={elements.length === 0}
            onClick={exportJson}
          >
            <Download size={14} aria-hidden="true" />
            <span>JSON</span>
          </button>
        </div>
      </div>

      <div className={styles.compareControls}>
        <div className={styles.controlGroup}>
          <label className={styles.selectLabel} htmlFor="compare-picker">
            <span>Add element</span>
            <select
              id="compare-picker"
              className={styles.select}
              value={pickerZ}
              onChange={(e) => setPickerZ(Number(e.target.value))}
            >
              {FULL_ELEMENTS.map((el) => (
                <option key={el.atomicNumber} value={el.atomicNumber}>
                  {el.atomicNumber} · {el.symbol} — {el.name}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            className={styles.primarySmallBtn}
            onClick={() => addElement(pickerZ)}
          >
            <Plus size={14} aria-hidden="true" />
            <span>Add ({compareZs.length}/4)</span>
          </button>

          {onUnitChange && (
            <>
              <label className={styles.selectLabel} htmlFor="compare-temp-unit">
                <span>Temp</span>
                <select
                  id="compare-temp-unit"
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
              <label className={styles.selectLabel} htmlFor="compare-energy-unit">
                <span>Energy</span>
                <select
                  id="compare-energy-unit"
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
              <label className={styles.selectLabel} htmlFor="compare-density-unit">
                <span>Density</span>
                <select
                  id="compare-density-unit"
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
            </>
          )}
        </div>

        <div className={styles.presetRow} role="group" aria-label="Comparison presets">
          {COMPARE_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              className={styles.presetBtn}
              onClick={() => {
                setNotice(null)
                onChangeCompareZs([...preset.zs])
              }}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {notice && (
        <div className={styles.filteredOutNotice} role="status" style={{ marginBottom: 12 }}>
          <span>{notice}</span>
        </div>
      )}

      {highlights.length > 0 && (
        <div className={styles.compareHighlights} aria-label="Comparison highlights">
          {highlights.map((h) => (
            <div key={h.label} className={styles.highlightCard}>
              <div className={styles.quickStatLabel}>{h.label}</div>
              <div style={{ marginTop: 3 }}>
                <strong>{h.winner}</strong> · <span className={styles.tabular}>{h.value}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {elements.length === 0 ? (
        <div className={styles.emptyNotice}>
          <p>Select a preset above or add 2–4 elements to compare them side by side.</p>
        </div>
      ) : (
        <>
          {elements.length === 1 && (
            <div className={styles.filteredOutNotice} style={{ marginBottom: 12 }}>
              <span>Add at least one more element to enable min/max comparison and differences.</span>
            </div>
          )}

          <div className={styles.compareTableWrap}>
            <table className={styles.compareTable}>
              <thead>
                <tr>
                  <th scope="col" className={styles.compareStickyCol}>
                    Property
                  </th>
                  {elements.map((el, idx) => {
                    const famClass = styles[`fam-${el.familyId}`]
                    return (
                      <th key={el.atomicNumber} scope="col" className={styles.compareColHead}>
                        <div className={`${styles.compareHeadCard} ${famClass}`}>
                          <div className={styles.compareHeadTop}>
                            <button
                              type="button"
                              className={styles.inlineLinkBtn}
                              style={{ textDecoration: 'none', color: 'var(--pt-text)' }}
                              onClick={() => onInspectElement(el.atomicNumber)}
                              title={`Inspect ${el.name} in Explorer`}
                            >
                              <strong>
                                {el.atomicNumber} · {el.symbol}
                              </strong>
                            </button>
                            <div className={styles.stepControls}>
                              <button
                                type="button"
                                className={styles.miniIconBtn}
                                disabled={idx === 0}
                                aria-label={`Move ${el.name} left`}
                                onClick={() => moveElement(idx, -1)}
                              >
                                <ArrowLeft size={12} />
                              </button>
                              <button
                                type="button"
                                className={styles.miniIconBtn}
                                disabled={idx === elements.length - 1}
                                aria-label={`Move ${el.name} right`}
                                onClick={() => moveElement(idx, 1)}
                              >
                                <ArrowRight size={12} />
                              </button>
                              <button
                                type="button"
                                className={styles.miniIconBtn}
                                aria-label={`Remove ${el.name} from comparison`}
                                onClick={() => removeElement(el.atomicNumber)}
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          </div>
                          <div className={styles.compareElName}>{el.name}</div>
                        </div>
                      </th>
                    )
                  })}
                  {elements.length === 2 && <th scope="col">Difference (B − A)</th>}
                </tr>
              </thead>
              <tbody>
                <tr className={styles.compareSectionRow}>
                  <th colSpan={colSpanAll} scope="colgroup">
                    Identity &amp; Electron Structure
                  </th>
                </tr>
                <tr>
                  <th scope="row" className={styles.compareStickyCol}>
                    Chemical family
                  </th>
                  {elements.map((el) => (
                    <td key={el.atomicNumber}>
                      <span className={`${styles.familyBadge} ${styles[`fam-${el.familyId}`]}`}>
                        {FAMILY_MAP.get(el.familyId)?.label ?? el.familyId}
                      </span>
                    </td>
                  ))}
                  {elements.length === 2 && <td className={styles.mutedCell}>Categorical</td>}
                </tr>
                <tr>
                  <th scope="row" className={styles.compareStickyCol}>
                    Period / Group / Block
                  </th>
                  {elements.map((el) => (
                    <td key={el.atomicNumber} className={styles.tabular}>
                      P{el.period} · {el.group !== null ? `G${el.group}` : 'f-block'} · {el.block}
                    </td>
                  ))}
                  {elements.length === 2 && <td className={styles.mutedCell}>—</td>}
                </tr>
                <tr>
                  <th scope="row" className={styles.compareStickyCol}>
                    Standard atomic weight (CIAAW)
                  </th>
                  {elements.map((el) => (
                    <td key={el.atomicNumber} className={styles.tabular}>
                      {el.properties.atomicWeight.kind === 'none'
                        ? 'No standard weight'
                        : el.properties.atomicWeight.raw}
                    </td>
                  ))}
                  {elements.length === 2 && (
                    <td className={styles.mutedCell}>Use abridged row for scalar delta</td>
                  )}
                </tr>
                <tr>
                  <th scope="row" className={styles.compareStickyCol}>
                    Ground-state config (NIST)
                  </th>
                  {elements.map((el) => (
                    <td key={el.atomicNumber} className={styles.mono}>
                      {el.properties.electronConfig
                        ? formatNobleGasShorthand(
                            el.atomicNumber,
                            el.properties.electronConfig.subshells,
                          )
                        : 'Not available'}
                    </td>
                  ))}
                  {elements.length === 2 && <td className={styles.mutedCell}>—</td>}
                </tr>
                <tr>
                  <th scope="row" className={styles.compareStickyCol}>
                    Standard state (298 K)
                  </th>
                  {elements.map((el) => (
                    <td key={el.atomicNumber} style={{ textTransform: 'capitalize' }}>
                      {el.properties.standardState ? (
                        <>
                          {el.properties.standardState.value}
                          {el.properties.standardState.status === 'predicted' && (
                            <span className={styles.statusTag}>Predicted</span>
                          )}
                        </>
                      ) : (
                        'Not available'
                      )}
                    </td>
                  ))}
                  {elements.length === 2 && <td className={styles.mutedCell}>—</td>}
                </tr>

                <tr className={styles.compareSectionRow}>
                  <th colSpan={colSpanAll} scope="colgroup">
                    Quantitative Properties
                  </th>
                </tr>

                {NUMERIC_PROPERTIES.map((prop) => {
                  const unit = prop.getUnit(unitPrefs)
                  const values = elements.map((el) => prop.getDisplayValue(el, unitPrefs))
                  const finiteValues = values.filter(
                    (v): v is number => v !== null && Number.isFinite(v),
                  )
                  const minVal = finiteValues.length >= 2 ? Math.min(...finiteValues) : null
                  const maxVal = finiteValues.length >= 2 ? Math.max(...finiteValues) : null
                  const allEqual = minVal !== null && maxVal !== null && minVal === maxVal
                  const barScaleMax =
                    finiteValues.length > 0 && Math.min(...finiteValues) >= 0
                      ? Math.max(...finiteValues)
                      : 0

                  let deltaText = '—'
                  if (elements.length === 2) {
                    const a = values[0]
                    const b = values[1]
                    if (a !== null && b !== null) {
                      const diff = b - a
                      const sign = diff > 0 ? '+' : ''
                      let ratio = ''
                      if (prop.ratioMeaningful && a > 0 && b >= 0) {
                        ratio = ` (${formatNumber(b / a, 2)}×)`
                      }
                      deltaText = `${sign}${formatNumber(diff, 3)}${ratio}`
                    } else {
                      deltaText = 'Not comparable'
                    }
                  }

                  return (
                    <tr key={prop.id}>
                      <th scope="row" className={styles.compareStickyCol}>
                        <div>{prop.label}</div>
                        <div className={styles.unitHint}>{unit}</div>
                      </th>
                      {elements.map((el, i) => {
                        const v = values[i]
                        const isMin = !allEqual && minVal !== null && v === minVal
                        const isMax = !allEqual && maxVal !== null && v === maxVal
                        const barWidth =
                          v !== null && v >= 0 && barScaleMax > 0
                            ? Math.max(4, (v / barScaleMax) * 100)
                            : 0
                        const famClass = styles[`fam-${el.familyId}`]

                        return (
                          <td key={el.atomicNumber} className={`${styles.tabular} ${famClass}`}>
                            {v !== null ? (
                              <div>
                                <div className={styles.compareValLine}>
                                  <span>{formatNumber(v, 3)}</span>
                                  {isMin && <span className={styles.minTag}>↓ Min</span>}
                                  {isMax && <span className={styles.maxTag}>↑ Max</span>}
                                </div>
                                {barScaleMax > 0 && (
                                  <div className={styles.barTrack} aria-hidden="true">
                                    <div
                                      className={styles.barFill}
                                      style={{ width: `${barWidth}%` }}
                                    />
                                  </div>
                                )}
                              </div>
                            ) : (
                              <span className={styles.mutedCell}>Not available</span>
                            )}
                          </td>
                        )
                      })}
                      {elements.length === 2 && <td className={styles.tabular}>{deltaText}</td>}
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  )
}
