import { useRef, useState } from 'react'
import {
  Atom,
  Box,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Droplets,
  ExternalLink,
  GitCompareArrows,
  Star,
  Wind,
} from 'lucide-react'
import { FAMILY_MAP, SOURCE_MAP } from '../data/sources'
import {
  computeShellPopulations,
  formatFullConfiguration,
  formatNobleGasShorthand,
  SUBSHELL_CAPACITY,
} from '../domain/configurations'
import {
  convertDensity,
  convertEnergy,
  convertTemperature,
  densityUnitLabel,
  energyUnitLabel,
  formatNumber,
  temperatureUnitLabel,
} from '../domain/quantities'
import type {
  DensityUnit,
  ElementRecord,
  EnergyUnit,
  InspectorTab,
  TemperatureUnit,
  UnitPreferences,
} from '../domain/types'
import styles from '../styles/PeriodicTable.module.css'
import { ShellDiagram } from './ShellDiagram'

const FOOTNOTE_LABELS: Record<'g' | 'm' | 'r', string> = {
  g: 'g: Geological/biological specimens may fall outside standard uncertainty.',
  m: 'm: Commercial materials may have modified isotopic compositions.',
  r: 'r: Natural terrestrial variation limits tighter precision.',
}

const INSPECTOR_TABS: readonly { id: InspectorTab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'atom', label: 'Atom' },
  { id: 'properties', label: 'Properties' },
  { id: 'sources', label: 'Sources' },
]

interface ElementDetailsProps {
  element: ElementRecord
  isFilteredOut: boolean
  isFavorite: boolean
  isCompared: boolean
  compareFull: boolean
  activeTab: InspectorTab
  unitPrefs: UnitPreferences
  onTabChange: (tab: InspectorTab) => void
  onSelect: (z: number) => void
  onToggleFavorite: (z: number) => void
  onToggleCompare: (z: number) => void
  onOpenCompare: () => void
  onBuildAtom?: (z: number) => void
  onUnitChange: (next: UnitPreferences) => void
  onResetFilters: () => void
}

export function ElementDetails({
  element,
  isFilteredOut,
  isFavorite,
  isCompared,
  compareFull,
  activeTab,
  unitPrefs,
  onTabChange,
  onSelect,
  onToggleFavorite,
  onToggleCompare,
  onOpenCompare,
  onBuildAtom,
  onUnitChange,
  onResetFilters,
}: ElementDetailsProps) {
  const [copiedConfig, setCopiedConfig] = useState(false)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const family = FAMILY_MAP.get(element.familyId)
  const famClass = styles[`fam-${element.familyId}`]
  const p = element.properties

  const groupDisplay =
    element.group !== null
      ? `Group ${element.group}`
      : element.familyId === 'lanthanoid'
        ? 'Detached f-block (57–71)'
        : 'Detached f-block (89–103)'

  const shells = p.electronConfig ? computeShellPopulations(p.electronConfig.subshells) : null
  const outerElectrons = shells && shells.length > 0 ? shells[shells.length - 1] : null
  const shorthandConfig = p.electronConfig
    ? formatNobleGasShorthand(element.atomicNumber, p.electronConfig.subshells)
    : null
  const fullConfig = p.electronConfig ? formatFullConfiguration(p.electronConfig.subshells) : null

  const copyConfig = async () => {
    if (!shorthandConfig || !fullConfig) return
    try {
      await navigator.clipboard.writeText(
        `${element.name} (${element.symbol}): ${shorthandConfig} | ${fullConfig}`,
      )
      setCopiedConfig(true)
      window.setTimeout(() => setCopiedConfig(false), 1800)
    } catch {
      // clipboard unavailable
    }
  }

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, currentIdx: number) => {
    let nextIdx: number | null = null
    if (event.key === 'ArrowRight') nextIdx = (currentIdx + 1) % INSPECTOR_TABS.length
    else if (event.key === 'ArrowLeft')
      nextIdx = (currentIdx - 1 + INSPECTOR_TABS.length) % INSPECTOR_TABS.length
    else if (event.key === 'Home') nextIdx = 0
    else if (event.key === 'End') nextIdx = INSPECTOR_TABS.length - 1

    if (nextIdx !== null) {
      event.preventDefault()
      onTabChange(INSPECTOR_TABS[nextIdx].id)
      tabRefs.current[nextIdx]?.focus()
    }
  }

  const allSources = [
    ...element.sourceIds,
    'ciaaw-atomic-weights-2024',
    ...(p.electronConfig || p.ionizationEnergyEv ? ['nist-asd'] : []),
    'pubchem-ptable',
  ]
    .filter((id, i, arr) => arr.indexOf(id) === i)
    .map((id) => SOURCE_MAP.get(id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s))

  const tempUnit = temperatureUnitLabel(unitPrefs.temperature)
  const densUnit = densityUnitLabel(unitPrefs.density)
  const enerUnit = energyUnitLabel(unitPrefs.energy)

  const StateIcon =
    p.standardState?.value === 'gas'
      ? Wind
      : p.standardState?.value === 'liquid'
        ? Droplets
        : Box

  return (
    <aside
      className={`${styles.detailsPanel} ${famClass}`}
      aria-label={`Element details for ${element.name}`}
    >
      <div className={styles.detailsHeader}>
        <div className={styles.identityHero}>
          <div className={styles.heroTile} aria-hidden="true">
            <span className={styles.heroZ}>{element.atomicNumber}</span>
            <span className={styles.heroSymbol}>{element.symbol}</span>
          </div>
          <div className={styles.heroTitle}>
            <h2>{element.name}</h2>
            <div className={styles.heroBadgeRow}>
              <span className={styles.familyBadge}>{family?.label ?? element.familyId}</span>
            </div>
            {element.aliases.length > 0 && (
              <p className={styles.aliasLine}>Also spelled: {element.aliases.join(', ')}</p>
            )}
          </div>
        </div>

        <div className={styles.stepControls} aria-label="Adjacent elements">
          <button
            type="button"
            className={styles.iconBtn}
            disabled={element.atomicNumber <= 1}
            aria-label={`Previous element (atomic number ${element.atomicNumber - 1})`}
            onClick={() => onSelect(element.atomicNumber - 1)}
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            className={styles.iconBtn}
            disabled={element.atomicNumber >= 118}
            aria-label={`Next element (atomic number ${element.atomicNumber + 1})`}
            onClick={() => onSelect(element.atomicNumber + 1)}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Clear position & state summary pills for first-year students */}
      <div className={styles.positionPills}>
        <span className={styles.posPill}>
          Period <strong>{element.period}</strong>
        </span>
        <span className={styles.posPill}>
          {element.group !== null ? (
            <>
              Group <strong>{element.group}</strong>
            </>
          ) : (
            <strong>f-block series</strong>
          )}
        </span>
        <span className={styles.posPill}>
          <strong>{element.block}</strong>-block
        </span>
        {p.standardState && (
          <span className={styles.posPill} style={{ textTransform: 'capitalize' }}>
            <StateIcon size={12} aria-hidden="true" />
            <strong>{p.standardState.value}</strong>
            {p.standardState.status === 'predicted' ? '*' : ''}
          </span>
        )}
      </div>

      {/* Quick actions: Favorite, Pin to Compare, Build Atom */}
      <div className={styles.inspectorActions}>
        <button
          type="button"
          className={`${styles.smallActionBtn} ${isFavorite ? styles.smallActionBtnActive : ''}`}
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(element.atomicNumber)}
        >
          <Star size={13} fill={isFavorite ? 'currentColor' : 'none'} aria-hidden="true" />
          <span>{isFavorite ? 'Saved' : 'Save'}</span>
        </button>

        <button
          type="button"
          className={`${styles.smallActionBtn} ${isCompared ? styles.smallActionBtnActive : ''}`}
          aria-pressed={isCompared}
          disabled={!isCompared && compareFull}
          title={!isCompared && compareFull ? 'Comparison limit is 4 elements' : undefined}
          onClick={() => onToggleCompare(element.atomicNumber)}
        >
          <GitCompareArrows size={13} aria-hidden="true" />
          <span>{isCompared ? 'In Compare' : compareFull ? 'Compare 4/4' : 'Compare'}</span>
        </button>

        {onBuildAtom && (
          <button
            type="button"
            className={styles.smallActionBtn}
            onClick={() => onBuildAtom(element.atomicNumber)}
            title={`Open ${element.name} in the Atom Builder`}
          >
            <Atom size={13} aria-hidden="true" />
            <span>Build Atom</span>
          </button>
        )}

        {isCompared && (
          <button type="button" className={styles.inlineLinkBtn} onClick={onOpenCompare}>
            View Compare →
          </button>
        )}
      </div>

      {isFilteredOut && (
        <div className={styles.filteredOutNotice} role="status">
          <span>{element.name} is outside your active filter.</span>
          <button type="button" className={styles.inlineLinkBtn} onClick={onResetFilters}>
            Clear filter
          </button>
        </div>
      )}

      {/* Inspector Tabs with full keyboard arrow navigation */}
      <div className={styles.inspectorTabs} role="tablist" aria-label="Element detail sections">
        {INSPECTOR_TABS.map((tab, idx) => (
          <button
            key={tab.id}
            ref={(el) => {
              tabRefs.current[idx] = el
            }}
            id={`pt-tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`pt-panel-${tab.id}`}
            tabIndex={activeTab === tab.id ? 0 : -1}
            className={`${styles.inspectorTabBtn} ${
              activeTab === tab.id ? styles.inspectorTabActive : ''
            }`}
            onClick={() => onTabChange(tab.id)}
            onKeyDown={(e) => handleTabKeyDown(e, idx)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB: OVERVIEW */}
      {activeTab === 'overview' && (
        <div
          id="pt-panel-overview"
          role="tabpanel"
          aria-labelledby="pt-tab-overview"
          className={styles.detailsSection}
        >
          {/* At-a-glance student summary cards */}
          <div className={styles.quickStatsGrid}>
            <div className={styles.quickStatCard}>
              <span className={styles.quickStatLabel}>Atomic Weight</span>
              <span className={styles.quickStatValue}>
                {p.abridgedWeight
                  ? p.abridgedWeight.raw
                  : p.atomicWeight.kind === 'none'
                    ? 'No std. weight'
                    : p.atomicWeight.raw}
              </span>
              <span className={styles.quickStatHint}>CIAAW 2024 basis</span>
            </div>

            <div className={styles.quickStatCard}>
              <span className={styles.quickStatLabel}>Neutral Electrons</span>
              <span className={styles.quickStatValue}>{element.atomicNumber} e⁻</span>
              <span className={styles.quickStatHint}>
                {shells
                  ? `${shells.length} ${shells.length === 1 ? 'shell' : 'shells'} · ${outerElectrons} outer`
                  : 'Shells unavailable'}
              </span>
            </div>

            <div className={styles.quickStatCard}>
              <span className={styles.quickStatLabel}>Electronegativity</span>
              <span className={styles.quickStatValue}>
                {p.electronegativityPauling !== null
                  ? `${formatNumber(p.electronegativityPauling, 2)} Pauling`
                  : 'Not available'}
              </span>
              <span className={styles.quickStatHint}>Pull on bonding e⁻</span>
            </div>

            <div className={styles.quickStatCard}>
              <span className={styles.quickStatLabel}>1st Ionization</span>
              <span className={styles.quickStatValue}>
                {p.ionizationEnergyEv
                  ? `${formatNumber(
                      convertEnergy(p.ionizationEnergyEv.value, unitPrefs.energy),
                      unitPrefs.energy === 'eV' ? 2 : 0,
                    )} ${enerUnit}`
                  : 'Not available'}
              </span>
              <span className={styles.quickStatHint}>Energy to remove 1 e⁻</span>
            </div>
          </div>

          <dl className={styles.factList}>
            <div className={styles.factRow}>
              <dt>
                <span>Atomic number (Z)</span>
                <span className={styles.factSubHint}>Protons in the nucleus</span>
              </dt>
              <dd>{element.atomicNumber}</dd>
            </div>
            <div className={styles.factRow}>
              <dt>
                <span>Standard atomic weight</span>
                <span className={styles.factSubHint}>Natural isotopic range/value</span>
              </dt>
              <dd>
                {p.atomicWeight.kind === 'none' ? 'No standard weight' : p.atomicWeight.raw}
              </dd>
            </div>
            <div className={styles.factRow}>
              <dt>
                <span>Electron config (NIST)</span>
                <span className={styles.factSubHint}>Ground-state shorthand</span>
              </dt>
              <dd className={styles.mono}>{shorthandConfig ?? 'Not available'}</dd>
            </div>
            <div className={styles.factRow}>
              <dt>
                <span>Standard state (298 K)</span>
                <span className={styles.factSubHint}>Phase near room temp</span>
              </dt>
              <dd>
                {p.standardState ? (
                  <>
                    <span style={{ textTransform: 'capitalize' }}>{p.standardState.value}</span>
                    {p.standardState.status === 'predicted' && (
                      <span className={styles.statusTag}>Predicted</span>
                    )}
                  </>
                ) : (
                  'Not available'
                )}
              </dd>
            </div>
            <div className={styles.factRow}>
              <dt>Discovery</dt>
              <dd>{p.discovery?.label ?? 'Not available'}</dd>
            </div>
          </dl>

          {p.atomicWeight.footnotes.length > 0 && (
            <div className={styles.noteBox}>
              <strong>CIAAW notes:</strong>{' '}
              {p.atomicWeight.footnotes.map((fn) => FOOTNOTE_LABELS[fn]).join(' ')}
            </div>
          )}

          {(element.conventionNote || family?.description) && (
            <div className={styles.noteBox}>
              <strong>Family note:</strong> {element.conventionNote ?? family?.description}
            </div>
          )}
        </div>
      )}

      {/* TAB: ATOM */}
      {activeTab === 'atom' && (
        <div
          id="pt-panel-atom"
          role="tabpanel"
          aria-labelledby="pt-tab-atom"
          className={styles.detailsSection}
        >
          {p.electronConfig && shells ? (
            <>
              <ShellDiagram
                symbol={element.symbol}
                atomicNumber={element.atomicNumber}
                shells={shells}
                familyClassName={famClass}
              />

              <div className={styles.configBox}>
                <div className={styles.configHeader}>
                  <span className={styles.sectionLabel} style={{ margin: 0 }}>
                    NIST ASD ground state
                  </span>
                  <button type="button" className={styles.inlineLinkBtn} onClick={copyConfig}>
                    {copiedConfig ? (
                      <>
                        <Check size={12} style={{ verticalAlign: 'middle' }} /> Copied
                      </>
                    ) : (
                      <>
                        <Copy size={12} style={{ verticalAlign: 'middle' }} /> Copy
                      </>
                    )}
                  </button>
                </div>
                <p className={styles.mono} style={{ margin: '6px 0 4px', fontSize: 14 }}>
                  <strong>{shorthandConfig}</strong>
                </p>
                <p className={styles.monoMuted}>{fullConfig}</p>
                <p className={styles.aliasLine}>
                  Ground term: <span className={styles.mono}>{p.electronConfig.groundLevel}</span> ·
                  Neutral electrons: {element.atomicNumber}
                </p>
              </div>

              <h3 className={styles.sectionLabel} style={{ marginTop: 12 }}>
                Subshell occupancy (source order)
              </h3>
              <div className={styles.subshellGrid}>
                {p.electronConfig.subshells.map(([n, orb, count], idx) => {
                  const cap = SUBSHELL_CAPACITY[orb]
                  const pct = Math.round((count / cap) * 100)
                  const isFull = count >= cap
                  return (
                    <div key={`${n}${orb}-${idx}`} className={styles.subshellPill}>
                      <div className={styles.subshellTop}>
                        <span className={styles.mono}>
                          <strong>
                            {n}
                            {orb}
                          </strong>
                        </span>
                        <span className={styles.tabular}>
                          {count}/{cap}
                        </span>
                      </div>
                      <div className={styles.subshellBar} aria-hidden="true">
                        <div
                          className={`${styles.subshellBarFill} ${
                            isFull ? styles.subshellBarFull : ''
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </>
          ) : (
            <div className={styles.unavailableCard}>
              <h3 className={styles.sectionLabel}>Ground-state configuration unavailable</h3>
              <p>
                NIST ASD does not publish an evaluated neutral ground-state configuration for{' '}
                {element.name} (Z = {element.atomicNumber}). An empty or guessed shell schematic is
                intentionally not shown.
              </p>
            </div>
          )}
        </div>
      )}

      {/* TAB: PROPERTIES */}
      {activeTab === 'properties' && (
        <div
          id="pt-panel-properties"
          role="tabpanel"
          aria-labelledby="pt-tab-properties"
          className={styles.detailsSection}
        >
          <div className={styles.unitBar} aria-label="Property display units">
            <label>
              <span>Temp</span>
              <select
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
            <label>
              <span>Density</span>
              <select
                value={unitPrefs.density}
                onChange={(e) =>
                  onUnitChange({ ...unitPrefs, density: e.target.value as DensityUnit })
                }
              >
                <option value="g/cm3">g/cm³</option>
                <option value="kg/m3">kg/m³</option>
              </select>
            </label>
            <label>
              <span>Energy</span>
              <select
                value={unitPrefs.energy}
                onChange={(e) =>
                  onUnitChange({ ...unitPrefs, energy: e.target.value as EnergyUnit })
                }
              >
                <option value="eV">eV</option>
                <option value="kJ/mol">kJ/mol</option>
              </select>
            </label>
          </div>

          <h3 className={styles.sectionLabel}>Bonding &amp; Energetics</h3>
          <dl className={styles.factList}>
            <div className={styles.factRow}>
              <dt>
                <span>Electronegativity (Pauling)</span>
                <span className={styles.factSubHint}>Tendency to attract bonding e⁻</span>
              </dt>
              <dd>
                {p.electronegativityPauling !== null
                  ? formatNumber(p.electronegativityPauling, 2)
                  : 'Not available'}
              </dd>
            </div>
            <div className={styles.factRow}>
              <dt>
                <span>1st ionization energy</span>
                <span className={styles.factSubHint}>To remove 1 outer electron</span>
              </dt>
              <dd>
                {p.ionizationEnergyEv ? (
                  <>
                    {formatNumber(
                      convertEnergy(p.ionizationEnergyEv.value, unitPrefs.energy),
                      unitPrefs.energy === 'eV' ? 4 : 1,
                    )}{' '}
                    {enerUnit}
                    {p.ionizationEnergyEv.status === 'predicted' && (
                      <span className={styles.statusTag}>Predicted</span>
                    )}
                  </>
                ) : (
                  'Not available'
                )}
              </dd>
            </div>
            <div className={styles.factRow}>
              <dt>
                <span>Electron affinity</span>
                <span className={styles.factSubHint}>Positive = energy released</span>
              </dt>
              <dd>
                {p.electronAffinityEv !== null
                  ? `${formatNumber(
                      convertEnergy(p.electronAffinityEv, unitPrefs.energy),
                      unitPrefs.energy === 'eV' ? 3 : 1,
                    )} ${enerUnit}`
                  : 'Not available'}
              </dd>
            </div>
            <div className={styles.factRow}>
              <dt>Common oxidation states</dt>
              <dd>
                {p.oxidationStates && p.oxidationStates.length > 0 ? (
                  <div className={styles.oxChips}>
                    {p.oxidationStates.map((n) => (
                      <span
                        key={n}
                        className={
                          n > 0 ? styles.oxChipPos : n < 0 ? styles.oxChipNeg : styles.oxChipZero
                        }
                      >
                        {n > 0 ? `+${n}` : String(n)}
                      </span>
                    ))}
                  </div>
                ) : (
                  'Not available'
                )}
              </dd>
            </div>
          </dl>

          <h3 className={styles.sectionLabel} style={{ marginTop: 12 }}>
            Physical &amp; Thermal
          </h3>
          <dl className={styles.factList}>
            <div className={styles.factRow}>
              <dt>Van der Waals radius</dt>
              <dd>
                {p.vanDerWaalsRadiusPm !== null ? `${p.vanDerWaalsRadiusPm} pm` : 'Not available'}
              </dd>
            </div>
            <div className={styles.factRow}>
              <dt>Melting point</dt>
              <dd>
                {p.meltingPointK !== null
                  ? `${formatNumber(convertTemperature(p.meltingPointK, unitPrefs.temperature), 2)} ${tempUnit}`
                  : 'Not available'}
              </dd>
            </div>
            <div className={styles.factRow}>
              <dt>Boiling point</dt>
              <dd>
                {p.boilingPointK !== null
                  ? `${formatNumber(convertTemperature(p.boilingPointK, unitPrefs.temperature), 2)} ${tempUnit}`
                  : 'Not available'}
              </dd>
            </div>
            <div className={styles.factRow}>
              <dt>Density</dt>
              <dd>
                {p.densityKgM3 !== null
                  ? `${formatNumber(
                      convertDensity(p.densityKgM3, unitPrefs.density),
                      unitPrefs.density === 'g/cm3' ? 4 : 2,
                    )} ${densUnit}`
                  : 'Not available'}
              </dd>
            </div>
            <div className={styles.factRow}>
              <dt>Group convention</dt>
              <dd>{groupDisplay}</dd>
            </div>
          </dl>

          {element.atomicNumber === 2 && (
            <div className={styles.noteBox}>
              Helium does not solidify at standard atmospheric pressure; the listed melting point
              (0.95 K) requires approximately 2.5 MPa of pressure.
            </div>
          )}
          {element.atomicNumber === 6 && (
            <div className={styles.noteBox}>
              Carbon sublimes rather than melting at standard atmospheric pressure; the listed
              transition temperature reflects high-temperature/sublimation reference conditions.
            </div>
          )}
        </div>
      )}

      {/* TAB: SOURCES */}
      {activeTab === 'sources' && (
        <div
          id="pt-panel-sources"
          role="tabpanel"
          aria-labelledby="pt-tab-sources"
          className={styles.detailsSection}
        >
          <ul className={styles.sourceLinks}>
            {allSources.map((source) => (
              <li key={source.id} className={styles.sourceItem}>
                <a
                  className={styles.sourceTitle}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{source.title}</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
                <p className={styles.sourceMeta}>
                  {source.release} · {source.licence}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  )
}
