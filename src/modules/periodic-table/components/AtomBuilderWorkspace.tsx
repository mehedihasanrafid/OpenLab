import { useEffect, useState } from 'react'
import { Minus, Plus, RotateCcw } from 'lucide-react'
import { FULL_ELEMENTS_BY_Z } from '../data/elements'
import { FAMILY_MAP } from '../data/sources'
import { computeShellPopulations, formatNobleGasShorthand } from '../domain/configurations'
import styles from '../styles/PeriodicTable.module.css'
import { ShellDiagram } from './ShellDiagram'

interface AtomPreset {
  label: string
  z: number
  n: number
  e: number
  note: string
}

const ATOM_PRESETS: readonly AtomPreset[] = [
  { label: 'H-1 (Protium)', z: 1, n: 0, e: 1, note: 'Neutral hydrogen-1 atom' },
  { label: 'H-2 (Deuterium)', z: 1, n: 1, e: 1, note: 'Neutral deuterium isotope' },
  { label: 'C-12', z: 6, n: 6, e: 6, note: 'Neutral carbon-12 reference atom' },
  { label: 'C-14', z: 6, n: 8, e: 6, note: 'Carbon-14 (8 neutrons)' },
  { label: 'O-16', z: 8, n: 8, e: 8, note: 'Neutral oxygen-16 atom' },
  { label: 'Na⁺ ion', z: 11, n: 12, e: 10, note: 'Sodium cation (charge +1)' },
  { label: 'Cl⁻ ion', z: 17, n: 18, e: 18, note: 'Chloride anion (charge −1)' },
  { label: 'Fe-56', z: 26, n: 30, e: 26, note: 'Neutral iron-56 atom' },
]

function clampInt(val: number, min: number, max: number): number {
  if (!Number.isFinite(val)) return min
  return Math.max(min, Math.min(max, Math.round(val)))
}

function formatCharge(q: number): string {
  if (q === 0) return '0 (Neutral atom)'
  if (q === 1) return '+1 (Cation, +)'
  if (q === -1) return '−1 (Anion, −)'
  return q > 0 ? `+${q} (Cation, ${q}+)` : `−${Math.abs(q)} (Anion, ${Math.abs(q)}−)`
}

function chargeSuperscript(q: number): string {
  if (q === 0) return ''
  if (q === 1) return '+'
  if (q === -1) return '−'
  return q > 0 ? `${q}+` : `${Math.abs(q)}−`
}

interface AtomBuilderWorkspaceProps {
  initialZ?: number | null
  onInspectElement: (z: number) => void
}

export function AtomBuilderWorkspace({
  initialZ = null,
  onInspectElement,
}: AtomBuilderWorkspaceProps) {
  const [protons, setProtons] = useState(6)
  const [neutrons, setNeutrons] = useState(6)
  const [electrons, setElectrons] = useState(6)
  const [neutralLock, setNeutralLock] = useState(false)

  useEffect(() => {
    if (initialZ !== null && FULL_ELEMENTS_BY_Z.has(initialZ)) {
      const preset = ATOM_PRESETS.find((p) => p.z === initialZ && p.z === p.e)
      setProtons(initialZ)
      setElectrons(initialZ)
      setNeutrons(preset ? preset.n : initialZ === 1 ? 0 : initialZ)
      setNeutralLock(true)
    }
  }, [initialZ])

  const element = FULL_ELEMENTS_BY_Z.get(protons)!
  const family = FAMILY_MAP.get(element.familyId)
  const famClass = styles[`fam-${element.familyId}`]
  const massNumber = protons + neutrons
  const netCharge = protons - electrons
  const isNeutral = netCharge === 0

  const handleSetProtons = (nextZ: number) => {
    const clamped = clampInt(nextZ, 1, 118)
    setProtons(clamped)
    if (neutralLock) setElectrons(clamped)
  }

  const handleToggleNeutralLock = (locked: boolean) => {
    setNeutralLock(locked)
    if (locked) setElectrons(protons)
  }

  const applyPreset = (preset: AtomPreset) => {
    setProtons(preset.z)
    setNeutrons(preset.n)
    setElectrons(preset.e)
    setNeutralLock(preset.z === preset.e)
  }

  // Only draw electron shells from verified NIST ground-state data when neutral (never guess ionic subshell ordering)
  const neutralShells =
    isNeutral && element.properties.electronConfig
      ? computeShellPopulations(element.properties.electronConfig.subshells)
      : null

  return (
    <section className={styles.workspaceCard} aria-label="Interactive atom and ion builder">
      <div className={styles.workspaceCardHeader}>
        <div>
          <h2>Atom &amp; Ion Composition Builder</h2>
          <p className={styles.subtitle}>
            Adjust protons (Z), neutrons (N), and electrons (E) to see how protons define the
            element, neutrons shift mass number (A = Z + N), and electrons create ions (q = Z − E).
          </p>
        </div>
        <button
          type="button"
          className={styles.actionBtn}
          onClick={() => applyPreset(ATOM_PRESETS[2])}
        >
          <RotateCcw size={14} aria-hidden="true" />
          <span>Reset to C-12</span>
        </button>
      </div>

      <div
        className={styles.presetRow}
        role="group"
        aria-label="Educational atom presets"
        style={{ marginBottom: 14 }}
      >
        {ATOM_PRESETS.map((preset) => {
          const isActive =
            protons === preset.z && neutrons === preset.n && electrons === preset.e
          return (
            <button
              key={preset.label}
              type="button"
              className={`${styles.presetBtn} ${isActive ? styles.presetBtnActive : ''}`}
              onClick={() => applyPreset(preset)}
            >
              {preset.label}
            </button>
          )
        })}
      </div>

      <div className={styles.twoColLab}>
        <div className={styles.builderControls}>
          <label className={styles.checkboxLabel} style={{ marginBottom: 10 }}>
            <input
              type="checkbox"
              checked={neutralLock}
              onChange={(e) => handleToggleNeutralLock(e.target.checked)}
            />
            <span>Keep atom neutral (auto-match E = Z)</span>
          </label>

          {/* Protons */}
          <div className={`${styles.particleCard} ${styles.particleProton}`}>
            <div className={styles.sliderHead}>
              <label htmlFor="ab-protons">
                <strong>Protons (Z)</strong> · sets element identity
              </label>
              <div className={styles.stepperGroup}>
                <button
                  type="button"
                  className={styles.miniIconBtn}
                  disabled={protons <= 1}
                  aria-label="Decrease protons by 1"
                  onClick={() => handleSetProtons(protons - 1)}
                >
                  <Minus size={12} />
                </button>
                <input
                  id="ab-protons-num"
                  type="number"
                  min={1}
                  max={118}
                  aria-label="Proton count"
                  className={styles.numInput}
                  value={protons}
                  onChange={(e) => handleSetProtons(Number(e.target.value))}
                />
                <button
                  type="button"
                  className={styles.miniIconBtn}
                  disabled={protons >= 118}
                  aria-label="Increase protons by 1"
                  onClick={() => handleSetProtons(protons + 1)}
                >
                  <Plus size={12} />
                </button>
              </div>
            </div>
            <input
              id="ab-protons"
              type="range"
              min={1}
              max={118}
              value={protons}
              onChange={(e) => handleSetProtons(Number(e.target.value))}
            />
          </div>

          {/* Neutrons */}
          <div className={`${styles.particleCard} ${styles.particleNeutron}`}>
            <div className={styles.sliderHead}>
              <label htmlFor="ab-neutrons">
                <strong>Neutrons (N)</strong> · teaching range 0–200
              </label>
              <div className={styles.stepperGroup}>
                <button
                  type="button"
                  className={styles.miniIconBtn}
                  disabled={neutrons <= 0}
                  aria-label="Decrease neutrons by 1"
                  onClick={() => setNeutrons(clampInt(neutrons - 1, 0, 200))}
                >
                  <Minus size={12} />
                </button>
                <input
                  id="ab-neutrons-num"
                  type="number"
                  min={0}
                  max={200}
                  aria-label="Neutron count"
                  className={styles.numInput}
                  value={neutrons}
                  onChange={(e) => setNeutrons(clampInt(Number(e.target.value), 0, 200))}
                />
                <button
                  type="button"
                  className={styles.miniIconBtn}
                  disabled={neutrons >= 200}
                  aria-label="Increase neutrons by 1"
                  onClick={() => setNeutrons(clampInt(neutrons + 1, 0, 200))}
                >
                  <Plus size={12} />
                </button>
              </div>
            </div>
            <input
              id="ab-neutrons"
              type="range"
              min={0}
              max={200}
              value={neutrons}
              onChange={(e) => setNeutrons(clampInt(Number(e.target.value), 0, 200))}
            />
          </div>

          {/* Electrons */}
          <div className={`${styles.particleCard} ${styles.particleElectron}`}>
            <div className={styles.sliderHead}>
              <label htmlFor="ab-electrons">
                <strong>Electrons (E)</strong> · teaching range 0–128
              </label>
              <div className={styles.stepperGroup}>
                <button
                  type="button"
                  className={styles.miniIconBtn}
                  disabled={neutralLock || electrons <= 0}
                  aria-label="Decrease electrons by 1"
                  onClick={() => setElectrons(clampInt(electrons - 1, 0, 128))}
                >
                  <Minus size={12} />
                </button>
                <input
                  id="ab-electrons-num"
                  type="number"
                  min={0}
                  max={128}
                  disabled={neutralLock}
                  aria-label="Electron count"
                  className={styles.numInput}
                  value={electrons}
                  onChange={(e) => setElectrons(clampInt(Number(e.target.value), 0, 128))}
                />
                <button
                  type="button"
                  className={styles.miniIconBtn}
                  disabled={neutralLock || electrons >= 128}
                  aria-label="Increase electrons by 1"
                  onClick={() => setElectrons(clampInt(electrons + 1, 0, 128))}
                >
                  <Plus size={12} />
                </button>
              </div>
            </div>
            <input
              id="ab-electrons"
              type="range"
              min={0}
              max={128}
              disabled={neutralLock}
              value={electrons}
              onChange={(e) => setElectrons(clampInt(Number(e.target.value), 0, 128))}
            />
          </div>

          {/* Live step-by-step chemistry equations */}
          <div className={styles.equationRow}>
            <div className={styles.equationCard}>
              <div className={styles.quickStatLabel}>Mass Number (A = Z + N)</div>
              <div className={styles.equationFormula}>
                {massNumber} = {protons} + {neutrons}
              </div>
            </div>
            <div className={styles.equationCard}>
              <div className={styles.quickStatLabel}>Net Charge (q = Z − E)</div>
              <div className={styles.equationFormula}>
                {netCharge > 0 ? `+${netCharge}` : netCharge} = {protons} − {electrons}
              </div>
            </div>
          </div>

          <div className={styles.noteBox}>
            <strong>Honest model boundaries:</strong> Input caps (N ≤ 200, E ≤ 128) are educational
            UI bounds, not nuclear stability rules. Whether a particular (Z, N) nuclide exists or is
            radioactive is not inferred from integer arithmetic; a verified IAEA nuclide dataset is
            planned for a future release.
          </div>
        </div>

        <div className={styles.builderOutput}>
          <div className={`${styles.nuclideBanner} ${famClass}`}>
            <div
              className={styles.nuclideNotation}
              aria-label={`${element.name}-${massNumber} with charge ${netCharge}`}
            >
              <span className={styles.nuclideStack}>
                <span>{massNumber}</span>
                <span>{protons}</span>
              </span>
              <span className={styles.nuclideSym}>{element.symbol}</span>
              {netCharge !== 0 && (
                <span className={styles.nuclideCharge}>{chargeSuperscript(netCharge)}</span>
              )}
            </div>
            <div>
              <h3 style={{ margin: '0 0 4px', fontSize: 18 }}>
                {element.name}-{massNumber} {netCharge === 0 ? '(Neutral)' : 'Ion'}
              </h3>
              <p className={styles.aliasLine} style={{ margin: 0 }}>
                {family?.label} ·{' '}
                <button
                  type="button"
                  className={styles.inlineLinkBtn}
                  onClick={() => onInspectElement(protons)}
                >
                  Open {element.symbol} in Explorer →
                </button>
              </p>
            </div>
          </div>

          <dl className={styles.factList} style={{ marginTop: 12 }}>
            <div className={styles.factRow}>
              <dt>Mass number (A = Z + N)</dt>
              <dd>{massNumber}</dd>
            </div>
            <div className={styles.factRow}>
              <dt>Net charge (q = Z − E)</dt>
              <dd>{formatCharge(netCharge)}</dd>
            </div>
            <div className={styles.factRow}>
              <dt>Composition</dt>
              <dd>
                {protons} p⁺ · {neutrons} n⁰ · {electrons} e⁻
              </dd>
            </div>
            <div className={styles.factRow}>
              <dt>Ground-state config</dt>
              <dd className={styles.mono}>
                {isNeutral
                  ? element.properties.electronConfig
                    ? formatNobleGasShorthand(protons, element.properties.electronConfig.subshells)
                    : 'Not available in NIST ASD'
                  : 'Ionic configuration not inferred automatically'}
              </dd>
            </div>
          </dl>

          <div style={{ marginTop: 12 }}>
            {neutralShells ? (
              <ShellDiagram
                symbol={element.symbol}
                atomicNumber={protons}
                neutrons={neutrons}
                shells={neutralShells}
                familyClassName={famClass}
                size={230}
              />
            ) : (
              <ShellDiagram
                symbol={element.symbol}
                atomicNumber={protons}
                neutrons={neutrons}
                shells={[]}
                electronCountOverride={electrons}
                familyClassName={famClass}
                size={190}
              />
            )}
            {!neutralShells && (
              <p className={styles.aliasLine} style={{ textAlign: 'center', marginTop: 4 }}>
                {isNeutral
                  ? 'Verified neutral shell occupancy unavailable for Z > 108.'
                  : `Showing symbolic nucleus (${protons} p⁺, ${neutrons} n⁰) for ${electrons} e⁻ ion without fabricating ionic subshell ordering.`}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
