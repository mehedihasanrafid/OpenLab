import { useMemo, useState } from 'react'
import { X } from 'lucide-react'
import { FULL_ELEMENTS_BY_SYMBOL_EXACT } from '../data/elements'
import { calculateMolarMass } from '../domain/formulaParser'
import { formatNumber } from '../domain/quantities'
import styles from '../styles/PeriodicTable.module.css'

const FORMULA_EXAMPLES: readonly { formula: string; label: string }[] = [
  { formula: 'H2O', label: 'H₂O · Water' },
  { formula: 'CO2', label: 'CO₂ · Carbon dioxide' },
  { formula: 'Ca(OH)2', label: 'Ca(OH)₂ · Slaked lime' },
  { formula: 'Al2(SO4)3', label: 'Al₂(SO₄)₃' },
  { formula: 'CuSO4·5H2O', label: 'CuSO₄·5H₂O · Hydrate' },
  { formula: 'C6H12O6', label: 'C₆H₁₂O₆ · Glucose' },
  { formula: 'Co', label: 'Co · Cobalt' },
  { formula: 'CO', label: 'CO · Carbon monoxide' },
  { formula: 'TcO4', label: 'TcO₄ · No std weight' },
]

interface FormulaWorkspaceProps {
  onInspectElement: (z: number) => void
}

export function FormulaWorkspace({ onInspectElement }: FormulaWorkspaceProps) {
  const [formula, setFormula] = useState('CuSO4·5H2O')

  const report = useMemo(
    () => calculateMolarMass(formula, FULL_ELEMENTS_BY_SYMBOL_EXACT),
    [formula],
  )

  return (
    <section className={styles.workspaceCard} aria-label="Chemical formula and molar mass calculator">
      <div className={styles.workspaceCardHeader}>
        <div>
          <h2>Formula Parser &amp; Molar Mass Calculator</h2>
          <p className={styles.subtitle}>
            Computes elemental composition and approximate molar mass (g/mol) strictly from{' '}
            <strong>CIAAW 2024 Standard &amp; Abridged Atomic Weights</strong>. Supports nested
            parentheses, hydrate dots (· or .), and Unicode subscripts (H₂O). Symbols are
            case-sensitive (<code>Co</code> ≠ <code>CO</code>).
          </p>
        </div>
      </div>

      <div className={styles.formulaInputRow}>
        <label htmlFor="formula-input" className={styles.srOnly}>
          Chemical formula
        </label>
        <input
          id="formula-input"
          type="text"
          className={styles.formulaInput}
          value={formula}
          onChange={(e) => setFormula(e.target.value)}
          placeholder="e.g. Al2(SO4)3 or CuSO4·5H2O"
          spellCheck={false}
          autoComplete="off"
          aria-invalid={!report.parseResult.ok}
          aria-describedby="formula-feedback"
        />
        {formula && (
          <button
            type="button"
            className={styles.actionBtn}
            aria-label="Clear formula"
            onClick={() => setFormula('')}
          >
            <X size={15} aria-hidden="true" />
            <span>Clear</span>
          </button>
        )}
      </div>

      <div
        className={styles.presetRow}
        role="group"
        aria-label="Example formulas"
        style={{ marginBottom: 14 }}
      >
        {FORMULA_EXAMPLES.map((ex) => (
          <button
            key={ex.formula}
            type="button"
            className={`${styles.presetBtn} ${
              formula.trim() === ex.formula ? styles.presetBtnActive : ''
            }`}
            onClick={() => setFormula(ex.formula)}
          >
            {ex.label}
          </button>
        ))}
      </div>

      <div id="formula-feedback">
        {!report.parseResult.ok ? (
          <div className={styles.errorBox} role="alert">
            <strong>Syntax error at character {report.parseResult.position + 1}:</strong>{' '}
            {report.parseResult.message}
          </div>
        ) : (
          <>
            {!report.calculable ? (
              <div className={styles.noteBox} role="status">
                <strong>Standard molar mass unavailable:</strong>{' '}
                {report.missingWeightElements.map((e) => `${e.name} (${e.symbol})`).join(', ')}{' '}
                {report.missingWeightElements.length === 1 ? 'has' : 'have'} no CIAAW standard
                atomic weight. OpenLab does not silently substitute a representative isotope mass
                number. Elemental atom counts are still shown below.
              </div>
            ) : (
              <>
                <div className={styles.molarSummaryGrid}>
                  <div className={styles.molarStatCard}>
                    <span className={styles.sectionLabel}>CIAAW 2024 Abridged Molar Mass</span>
                    <div className={styles.molarBigValue}>
                      {formatNumber(report.abridgedTotal!, 4)} <small>g/mol</small>
                    </div>
                    <span className={styles.aliasLine}>
                      ± {formatNumber(report.abridgedUncertainty!, 4)} g/mol (5-sig-fig abridged
                      basis)
                    </span>
                  </div>

                  <div className={styles.molarStatCard}>
                    <span className={styles.sectionLabel}>
                      {report.hasIntervalElements
                        ? 'CIAAW 2024 Full Interval Bounds'
                        : 'CIAAW 2024 Uncertainty Bounds'}
                    </span>
                    <div className={styles.molarBigValue} style={{ fontSize: 20 }}>
                      [{formatNumber(report.intervalLow!, 4)},{' '}
                      {formatNumber(report.intervalHigh!, 4)}] <small>g/mol</small>
                    </div>
                    <span className={styles.aliasLine}>
                      {report.hasIntervalElements
                        ? 'Reflects natural terrestrial isotopic variation in normal materials'
                        : 'Propagated from CIAAW standard uncertainties'}
                    </span>
                  </div>
                </div>

                {/* Stacked mass-percent composition visual */}
                {report.rows.length > 0 && (
                  <div className={styles.compositionStrip}>
                    <span className={styles.sectionLabel}>Mass composition by element</span>
                    <div className={styles.compositionBar} aria-hidden="true">
                      {report.rows.map((row) => (
                        <div
                          key={row.element.symbol}
                          className={`${styles.compositionSeg} ${styles[`fam-${row.element.familyId}`]}`}
                          style={{ width: `${row.massPercent ?? 0}%` }}
                          title={`${row.element.name}: ${formatNumber(row.massPercent ?? 0, 2)}%`}
                        />
                      ))}
                    </div>
                    <div className={styles.compositionLegend}>
                      {report.rows.map((row) => (
                        <span
                          key={row.element.symbol}
                          className={`${styles.compositionLegendItem} ${styles[`fam-${row.element.familyId}`]}`}
                        >
                          <span className={styles.swatch} aria-hidden="true" />
                          <strong>{row.element.symbol}</strong>
                          <span className={styles.tabular}>
                            {formatNumber(row.massPercent ?? 0, 1)}%
                          </span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            <div className={styles.listWrap} style={{ marginTop: 14 }}>
              <table className={styles.listTable} aria-label="Formula elemental breakdown">
                <thead>
                  <tr>
                    <th scope="col">Element</th>
                    <th scope="col">Atom count</th>
                    <th scope="col">CIAAW 2024 Weight</th>
                    <th scope="col">Mass contribution (g/mol)</th>
                    <th scope="col">Mass %</th>
                  </tr>
                </thead>
                <tbody>
                  {report.rows.map((row) => (
                    <tr
                      key={row.element.symbol}
                      className={`${styles.listRow} ${styles[`fam-${row.element.familyId}`]}`}
                    >
                      <td>
                        <button
                          type="button"
                          className={styles.listSelectBtn}
                          onClick={() => onInspectElement(row.element.atomicNumber)}
                        >
                          <span
                            className={`${styles.symbolPill} ${styles[`fam-${row.element.familyId}`]}`}
                          >
                            {row.element.symbol}
                          </span>
                          <span>{row.element.name}</span>
                        </button>
                      </td>
                      <td className={styles.tabular}>{row.count}</td>
                      <td className={styles.tabular}>
                        {row.element.properties.atomicWeight.kind === 'none'
                          ? 'No standard weight'
                          : row.element.properties.atomicWeight.raw}
                      </td>
                      <td className={styles.tabular}>
                        {row.abridgedContribution !== null
                          ? formatNumber(row.abridgedContribution, 4)
                          : 'Unavailable'}
                      </td>
                      <td className={styles.tabular} style={{ minWidth: 130 }}>
                        {row.massPercent !== null ? (
                          <div>
                            <span>{formatNumber(row.massPercent, 2)}%</span>
                            <div className={styles.barTrack} aria-hidden="true">
                              <div
                                className={styles.barFill}
                                style={{ width: `${Math.max(2, row.massPercent)}%` }}
                              />
                            </div>
                          </div>
                        ) : (
                          '—'
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className={styles.aliasLine} style={{ marginTop: 10 }}>
              Syntactic validity does not imply that a formula represents an isolated, stable, or
              safe chemical compound.
            </p>
          </>
        )}
      </div>
    </section>
  )
}
