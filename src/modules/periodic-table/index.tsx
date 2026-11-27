import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  Atom,
  BookOpen,
  Calculator,
  ChevronUp,
  Download,
  GitCompareArrows,
  GraduationCap,
  Grid2x2,
  List,
  Maximize2,
  Minimize2,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Star,
  TrendingUp,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import { AtomBuilderWorkspace } from './components/AtomBuilderWorkspace'
import { CompareWorkspace } from './components/CompareWorkspace'
import { ElementDetails } from './components/ElementDetails'
import { ElementList } from './components/ElementList'
import { FormulaWorkspace } from './components/FormulaWorkspace'
import { PeriodicGrid } from './components/PeriodicGrid'
import { PracticeWorkspace } from './components/PracticeWorkspace'
import { SourcesAndRoadmap } from './components/SourcesAndRoadmap'
import { TrendsWorkspace } from './components/TrendsWorkspace'
import {
  DEFAULT_SELECTED_Z,
  ELEMENTS,
  ELEMENTS_BY_SYMBOL,
  FULL_ELEMENTS,
  FULL_ELEMENTS_BY_Z,
} from './data/elements'
import { DATASET_META, FAMILIES, FAMILY_MAP } from './data/sources'
import {
  buildElementsCsv,
  computeScaleDomain,
  formatNumber,
  NUMERIC_PROPERTIES,
  NUMERIC_PROPERTY_MAP,
} from './domain/quantities'
import { countByFamily, filterAndRankElements, sortElements } from './domain/search'
import type {
  Block,
  ElementFamilyId,
  InspectorTab,
  OverlayMode,
  PhysicalState,
  SortDirection,
  SortField,
  UnitPreferences,
  ViewMode,
  WorkspaceTab,
} from './domain/types'
import { validateElementDataset } from './domain/validation'
import { loadPreferences, savePreferences } from './state/preferences'
import styles from './styles/PeriodicTable.module.css'

const DATASET_VALIDATION = validateElementDataset(ELEMENTS)
const FAMILY_COUNTS = countByFamily(ELEMENTS)
const BLOCK_COUNTS: Record<Block, number> = {
  s: FULL_ELEMENTS.filter((e) => e.block === 's').length,
  p: FULL_ELEMENTS.filter((e) => e.block === 'p').length,
  d: FULL_ELEMENTS.filter((e) => e.block === 'd').length,
  f: FULL_ELEMENTS.filter((e) => e.block === 'f').length,
}
const STATE_COUNTS: Record<PhysicalState, number> = {
  solid: FULL_ELEMENTS.filter((e) => e.properties.standardState?.value === 'solid').length,
  liquid: FULL_ELEMENTS.filter((e) => e.properties.standardState?.value === 'liquid').length,
  gas: FULL_ELEMENTS.filter((e) => e.properties.standardState?.value === 'gas').length,
}

const VALID_TABS: ReadonlySet<WorkspaceTab> = new Set([
  'explorer',
  'compare',
  'trends',
  'atom',
  'formula',
  'practice',
  'sources',
])

function resolveInitialTab(params: URLSearchParams): WorkspaceTab {
  const raw = params.get('tab') as WorkspaceTab | null
  return raw && VALID_TABS.has(raw) ? raw : 'explorer'
}

function resolveInitialSelectedZ(params: URLSearchParams): number {
  const zParam = params.get('z')
  if (zParam && /^\d+$/.test(zParam)) {
    const parsed = Number.parseInt(zParam, 10)
    if (FULL_ELEMENTS_BY_Z.has(parsed)) return parsed
  }

  const symbolParam = params.get('el')?.trim().toLowerCase()
  if (symbolParam) {
    const bySym = ELEMENTS_BY_SYMBOL.get(symbolParam)
    if (bySym) return bySym.atomicNumber
  }

  return DEFAULT_SELECTED_Z
}

function resolveInitialCompare(params: URLSearchParams): number[] {
  const raw = params.get('elements')
  if (!raw) return [6, 7, 8]
  const parsed = raw
    .split(',')
    .map((s) => Number.parseInt(s.trim(), 10))
    .filter((z) => Number.isInteger(z) && FULL_ELEMENTS_BY_Z.has(z))
  const unique = Array.from(new Set(parsed)).slice(0, 4)
  return unique.length > 0 ? unique : [6, 7, 8]
}

export default function PeriodicTableLab() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialStored = useMemo(() => loadPreferences(), [])

  const [activeTab, setActiveTab] = useState<WorkspaceTab>(() => resolveInitialTab(searchParams))
  const [selectedZ, setSelectedZ] = useState<number>(() => resolveInitialSelectedZ(searchParams))
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('overview')
  const [view, setView] = useState<ViewMode>(() =>
    searchParams.get('view') === 'list' ? 'list' : 'table',
  )
  const [overlay, setOverlay] = useState<OverlayMode>('family')
  const [scaleToFiltered, setScaleToFiltered] = useState(false)
  const [query, setQuery] = useState('')
  const [selectedFamilies, setSelectedFamilies] = useState<ReadonlySet<ElementFamilyId>>(
    () => new Set(),
  )
  const [selectedBlock, setSelectedBlock] = useState<Block | 'all'>('all')
  const [selectedState, setSelectedState] = useState<PhysicalState | 'all'>('all')
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const [favoriteZs, setFavoriteZs] = useState<ReadonlySet<number>>(
    () => new Set(initialStored.prefs.favorites),
  )
  const [unitPrefs, setUnitPrefs] = useState<UnitPreferences>(() => initialStored.prefs.units)
  const [compareZs, setCompareZs] = useState<number[]>(() => resolveInitialCompare(searchParams))
  const [sortField, setSortField] = useState<SortField>('atomicNumber')
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc')
  const [expandedTable, setExpandedTable] = useState(false)
  const [comfortableZoom, setComfortableZoom] = useState(false)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false)
  const [atomBuilderZ, setAtomBuilderZ] = useState<number | null>(null)

  const mobileSheetTriggerRef = useRef<HTMLButtonElement | null>(null)
  const mobileSheetCloseRef = useRef<HTMLButtonElement | null>(null)

  // Persist favorites and unit preferences locally
  useEffect(() => {
    savePreferences({
      schemaVersion: 1,
      favorites: Array.from(favoriteZs).sort((a, b) => a - b),
      units: unitPrefs,
    })
  }, [favoriteZs, unitPrefs])

  // Sync key URL parameters safely for shareable links
  useEffect(() => {
    const next = new URLSearchParams(searchParams)
    if (activeTab === 'explorer') next.delete('tab')
    else next.set('tab', activeTab)

    next.set('z', String(selectedZ))
    next.delete('el')

    if (view === 'list') next.set('view', 'list')
    else next.delete('view')

    if (activeTab === 'compare' && compareZs.length > 0) {
      next.set('elements', compareZs.join(','))
    } else {
      next.delete('elements')
    }

    if (next.toString() !== searchParams.toString()) {
      setSearchParams(next, { replace: true })
    }
  }, [activeTab, selectedZ, view, compareZs, searchParams, setSearchParams])

  // Keyboard Escape and focus management for mobile detail sheet
  useEffect(() => {
    if (!mobileSheetOpen) return
    mobileSheetCloseRef.current?.focus()
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileSheetOpen(false)
        mobileSheetTriggerRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileSheetOpen])

  const closeMobileSheet = () => {
    setMobileSheetOpen(false)
    window.requestAnimationFrame(() => {
      mobileSheetTriggerRef.current?.focus()
    })
  }

  const activeFilterCount =
    (selectedFamilies.size > 0 ? 1 : 0) +
    (selectedBlock !== 'all' ? 1 : 0) +
    (selectedState !== 'all' ? 1 : 0) +
    (favoritesOnly ? 1 : 0)

  const hasActiveFilter = query.trim().length > 0 || activeFilterCount > 0

  const rankedMatches = useMemo(
    () =>
      filterAndRankElements(FULL_ELEMENTS, {
        query,
        families: selectedFamilies,
        block: selectedBlock,
        state: selectedState,
        favoritesOnly,
        favoriteZs,
      }),
    [query, selectedFamilies, selectedBlock, selectedState, favoritesOnly, favoriteZs],
  )

  const matchedZSet = useMemo(
    () => new Set(rankedMatches.map((item) => item.element.atomicNumber)),
    [rankedMatches],
  )

  const listElements = useMemo(() => {
    const matchedElements = rankedMatches.map((item) => item.element)
    if (query.trim().length > 0 && sortField === 'atomicNumber' && sortDirection === 'asc') {
      return matchedElements
    }
    return sortElements(matchedElements, sortField, sortDirection)
  }, [rankedMatches, query, sortField, sortDirection])

  const activeNumericOverlay =
    overlay !== 'family' && overlay !== 'block' && overlay !== 'state'
      ? NUMERIC_PROPERTY_MAP.get(overlay) ?? null
      : null

  const scaleDomain = useMemo(() => {
    if (!activeNumericOverlay) return null
    const scopeElements =
      scaleToFiltered && hasActiveFilter
        ? rankedMatches.map((m) => m.element)
        : FULL_ELEMENTS
    return computeScaleDomain(scopeElements, activeNumericOverlay, unitPrefs, false)
  }, [activeNumericOverlay, scaleToFiltered, hasActiveFilter, rankedMatches, unitPrefs])

  const selectedElement =
    FULL_ELEMENTS_BY_Z.get(selectedZ) ?? FULL_ELEMENTS_BY_Z.get(DEFAULT_SELECTED_Z)!
  const selectedFamily = FAMILY_MAP.get(selectedElement.familyId)
  const isSelectedFilteredOut = hasActiveFilter && !matchedZSet.has(selectedElement.atomicNumber)

  const toggleFamily = (familyId: ElementFamilyId) => {
    setSelectedFamilies((prev) => {
      const next = new Set(prev)
      if (next.has(familyId)) next.delete(familyId)
      else next.add(familyId)
      return next
    })
  }

  const toggleFavorite = (z: number) => {
    setFavoriteZs((prev) => {
      const next = new Set(prev)
      if (next.has(z)) next.delete(z)
      else next.add(z)
      return next
    })
  }

  const toggleCompare = (z: number) => {
    setCompareZs((prev) => {
      if (prev.includes(z)) return prev.filter((item) => item !== z)
      if (prev.length >= 4) return prev
      return [...prev, z]
    })
  }

  const handleToggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
  }

  const resetFilters = () => {
    setQuery('')
    setSelectedFamilies(new Set())
    setSelectedBlock('all')
    setSelectedState('all')
    setFavoritesOnly(false)
    setSortField('atomicNumber')
    setSortDirection('asc')
  }

  const inspectInExplorer = (z: number) => {
    setSelectedZ(z)
    setActiveTab('explorer')
  }

  const buildAtomFromElement = (z: number) => {
    setAtomBuilderZ(z)
    setMobileSheetOpen(false)
    setActiveTab('atom')
  }

  const exportFilteredCsv = () => {
    const elementsToExport = rankedMatches.map((m) => m.element)
    const csv = buildElementsCsv(elementsToExport, unitPrefs)
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `openlab-ol01-elements-${DATASET_META.datasetVersion}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const detailsNode = (
    <ElementDetails
      element={selectedElement}
      isFilteredOut={isSelectedFilteredOut}
      isFavorite={favoriteZs.has(selectedElement.atomicNumber)}
      isCompared={compareZs.includes(selectedElement.atomicNumber)}
      compareFull={compareZs.length >= 4}
      activeTab={inspectorTab}
      unitPrefs={unitPrefs}
      onTabChange={setInspectorTab}
      onSelect={setSelectedZ}
      onToggleFavorite={toggleFavorite}
      onToggleCompare={toggleCompare}
      onOpenCompare={() => {
        setMobileSheetOpen(false)
        setActiveTab('compare')
      }}
      onBuildAtom={buildAtomFromElement}
      onUnitChange={setUnitPrefs}
      onResetFilters={resetFilters}
    />
  )

  return (
    <div className={styles.page}>
      <a href="#pt-main" className={styles.skipLink}>
        Skip to Periodic Table workspace
      </a>

      <div className={styles.shell}>
        <header className={styles.topBar}>
          <div className={styles.topBarLeft}>
            <Link className={styles.backLink} to="/">
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Back to OpenLab</span>
            </Link>

            <div className={styles.brandMark}>
              <div className={styles.brandEmblem} aria-hidden="true">
                <span className={styles.brandEmblemNum}>6</span>
                <span className={styles.brandEmblemSym}>C</span>
              </div>
              <div className={styles.titleGroup}>
                <div className={styles.titleRow}>
                  <h1 className={styles.moduleTitle}>Periodic Table</h1>
                  <span className={styles.moduleCode}>OL-01</span>
                </div>
                <p className={styles.titleSub}>
                  118 verified IUPAC elements · atomic shells, periodic trends, comparisons &amp;
                  molar mass
                </p>
              </div>
            </div>
          </div>

          <div className={styles.statusRow}>
            <span className={styles.stageBadge}>
              <span className={styles.stageDot} aria-hidden="true" />
              v{DATASET_META.datasetVersion} · IUPAC · CIAAW 2024 · NIST ASD
            </span>
          </div>
        </header>

        <div className={styles.moduleTabsWrap}>
          <nav className={styles.moduleTabs} aria-label="Periodic Table laboratory tools">
            {(
              [
                ['explorer', 'Explorer', Grid2x2],
                ['compare', 'Compare', GitCompareArrows],
                ['trends', 'Trends', TrendingUp],
                ['atom', 'Atom Builder', Atom],
                ['formula', 'Molar Mass', Calculator],
                ['practice', 'Practice', GraduationCap],
                ['sources', 'Sources', BookOpen],
              ] as const
            ).map(([tabId, label, Icon]) => (
              <button
                key={tabId}
                type="button"
                className={`${styles.moduleTabBtn} ${
                  activeTab === tabId ? styles.moduleTabActive : ''
                }`}
                aria-current={activeTab === tabId ? 'page' : undefined}
                onClick={() => setActiveTab(tabId)}
              >
                <Icon size={15} aria-hidden="true" />
                <span>{label}</span>
                {tabId === 'compare' && compareZs.length > 0 && (
                  <span className={styles.tabBadge}>{compareZs.length}</span>
                )}
              </button>
            ))}
          </nav>
        </div>

        <main id="pt-main">
          {activeTab === 'explorer' && (
            <>
              <section className={styles.toolbar} aria-label="Periodic table controls">
                <div className={styles.toolbarPrimary}>
                  <div className={styles.searchWrap}>
                    <Search size={16} className={styles.searchIcon} aria-hidden="true" />
                    <label htmlFor="pt-search" className={styles.srOnly}>
                      Search elements by name, symbol, atomic number, or alias
                    </label>
                    <input
                      id="pt-search"
                      type="search"
                      className={styles.searchInput}
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && rankedMatches.length > 0) {
                          setSelectedZ(rankedMatches[0].element.atomicNumber)
                        }
                      }}
                      placeholder="Search name, symbol, Z, or alias (O, 6, Aluminum)…"
                      autoComplete="off"
                      spellCheck={false}
                    />
                    {query && (
                      <button
                        type="button"
                        className={styles.clearBtn}
                        aria-label="Clear search query"
                        onClick={() => setQuery('')}
                      >
                        <X size={15} />
                      </button>
                    )}
                  </div>

                  <div className={styles.segmented} role="group" aria-label="Display mode">
                    <button
                      type="button"
                      className={`${styles.segmentedBtn} ${
                        view === 'table' ? styles.segmentedBtnActive : ''
                      }`}
                      aria-pressed={view === 'table'}
                      onClick={() => setView('table')}
                    >
                      <Grid2x2 size={14} aria-hidden="true" />
                      <span>Table</span>
                    </button>
                    <button
                      type="button"
                      className={`${styles.segmentedBtn} ${
                        view === 'list' ? styles.segmentedBtnActive : ''
                      }`}
                      aria-pressed={view === 'list'}
                      onClick={() => setView('list')}
                    >
                      <List size={14} aria-hidden="true" />
                      <span>List</span>
                    </button>
                  </div>

                  {view === 'table' && (
                    <label className={styles.selectLabel} htmlFor="pt-overlay">
                      <span>Color by</span>
                      <select
                        id="pt-overlay"
                        className={styles.select}
                        value={overlay}
                        onChange={(e) => setOverlay(e.target.value as OverlayMode)}
                      >
                        <option value="family">Chemical family</option>
                        <option value="block">Electron block (s/p/d/f)</option>
                        <option value="state">State at 298 K</option>
                        <optgroup label="Numeric overlays">
                          {NUMERIC_PROPERTIES.map((prop) => (
                            <option key={prop.id} value={prop.id}>
                              {prop.shortLabel}
                            </option>
                          ))}
                        </optgroup>
                      </select>
                    </label>
                  )}

                  <button
                    type="button"
                    className={`${styles.actionBtn} ${styles.mobileFilterToggle} ${
                      mobileFiltersOpen || activeFilterCount > 0 ? styles.actionBtnActive : ''
                    }`}
                    aria-expanded={mobileFiltersOpen}
                    aria-controls="pt-extra-filters"
                    onClick={() => setMobileFiltersOpen((prev) => !prev)}
                  >
                    <SlidersHorizontal size={14} aria-hidden="true" />
                    <span>
                      Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
                    </span>
                  </button>

                  <div
                    id="pt-extra-filters"
                    className={`${styles.desktopFilterRow} ${
                      mobileFiltersOpen ? styles.desktopFilterRowOpen : ''
                    }`}
                  >
                    <label className={styles.selectLabel} htmlFor="pt-block-filter">
                      <span>Block</span>
                      <select
                        id="pt-block-filter"
                        className={styles.select}
                        value={selectedBlock}
                        onChange={(e) => setSelectedBlock(e.target.value as Block | 'all')}
                      >
                        <option value="all">All</option>
                        <option value="s">s</option>
                        <option value="p">p</option>
                        <option value="d">d</option>
                        <option value="f">f</option>
                      </select>
                    </label>

                    <label className={styles.selectLabel} htmlFor="pt-state-filter">
                      <span>State</span>
                      <select
                        id="pt-state-filter"
                        className={styles.select}
                        value={selectedState}
                        onChange={(e) => setSelectedState(e.target.value as PhysicalState | 'all')}
                      >
                        <option value="all">All</option>
                        <option value="solid">Solid</option>
                        <option value="liquid">Liquid</option>
                        <option value="gas">Gas</option>
                      </select>
                    </label>

                    <button
                      type="button"
                      className={`${styles.actionBtn} ${
                        favoritesOnly ? styles.actionBtnActive : ''
                      }`}
                      aria-pressed={favoritesOnly}
                      onClick={() => setFavoritesOnly((prev) => !prev)}
                    >
                      <Star
                        size={14}
                        fill={favoritesOnly ? 'currentColor' : 'none'}
                        aria-hidden="true"
                      />
                      <span>Saved ({favoriteZs.size})</span>
                    </button>

                    {view === 'table' && (
                      <button
                        type="button"
                        className={`${styles.actionBtn} ${
                          comfortableZoom ? styles.actionBtnActive : ''
                        }`}
                        aria-pressed={comfortableZoom}
                        onClick={() => setComfortableZoom((prev) => !prev)}
                        title="Toggle larger tiles for touch or close reading"
                      >
                        {comfortableZoom ? (
                          <>
                            <ZoomOut size={14} aria-hidden="true" />
                            <span>Compact</span>
                          </>
                        ) : (
                          <>
                            <ZoomIn size={14} aria-hidden="true" />
                            <span>Roomy</span>
                          </>
                        )}
                      </button>
                    )}

                    {view === 'table' && (
                      <button
                        type="button"
                        className={`${styles.actionBtn} ${styles.expandBtn}`}
                        aria-pressed={expandedTable}
                        onClick={() => setExpandedTable((prev) => !prev)}
                      >
                        {expandedTable ? (
                          <>
                            <Minimize2 size={14} aria-hidden="true" />
                            <span>Side panel</span>
                          </>
                        ) : (
                          <>
                            <Maximize2 size={14} aria-hidden="true" />
                            <span>Wide table</span>
                          </>
                        )}
                      </button>
                    )}

                    <button
                      type="button"
                      className={styles.actionBtn}
                      disabled={rankedMatches.length === 0}
                      onClick={exportFilteredCsv}
                      title="Export currently matched elements as CSV"
                    >
                      <Download size={14} aria-hidden="true" />
                      <span>CSV</span>
                    </button>

                    <button
                      type="button"
                      className={styles.actionBtn}
                      disabled={!hasActiveFilter}
                      onClick={resetFilters}
                    >
                      <RotateCcw size={14} aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  </div>
                </div>
              </section>

              <div className={styles.metaStrip}>
                <span className={styles.matchCount} aria-live="polite" aria-atomic="true">
                  Showing <strong>{rankedMatches.length}</strong> of{' '}
                  <strong>{FULL_ELEMENTS.length}</strong> elements
                  {selectedFamilies.size > 0
                    ? ` · ${selectedFamilies.size} ${selectedFamilies.size === 1 ? 'family' : 'families'} (OR)`
                    : ''}
                  {selectedBlock !== 'all' ? ` · ${selectedBlock}-block` : ''}
                  {selectedState !== 'all' ? ` · ${selectedState}` : ''}
                </span>
                <span>
                  Click or press Enter on any tile · Arrow keys move across the periodic table
                </span>
              </div>

              {/* Context-aware interactive legend matching the active overlay */}
              {view === 'table' && activeNumericOverlay && scaleDomain ? (
                <div className={styles.overlayLegend} role="region" aria-label="Overlay legend">
                  <div>
                    <strong>{activeNumericOverlay.label}</strong> (
                    {activeNumericOverlay.getUnit(unitPrefs)}) ·{' '}
                    <strong>{scaleDomain.availableCount}</strong> available,{' '}
                    <strong>{scaleDomain.missingCount}</strong> unavailable (hatched)
                  </div>
                  <div className={styles.rampWrap}>
                    <span className={styles.tabular}>
                      {scaleDomain.availableCount > 0
                        ? activeNumericOverlay.formatShort(scaleDomain.min, unitPrefs)
                        : '—'}
                    </span>
                    <div className={styles.rampBar} aria-hidden="true" />
                    <span className={styles.tabular}>
                      {scaleDomain.availableCount > 0
                        ? activeNumericOverlay.formatShort(scaleDomain.max, unitPrefs)
                        : '—'}
                    </span>
                  </div>
                  {hasActiveFilter && (
                    <label className={styles.checkboxLabel} style={{ minHeight: 24 }}>
                      <input
                        type="checkbox"
                        checked={scaleToFiltered}
                        onChange={(e) => setScaleToFiltered(e.target.checked)}
                      />
                      <span>Scale to filtered</span>
                    </label>
                  )}
                </div>
              ) : view === 'table' && overlay === 'block' ? (
                <div className={styles.legendBar} role="group" aria-label="Filter by electron block">
                  {(['s', 'p', 'd', 'f'] as const).map((blk) => {
                    const active = selectedBlock === blk
                    return (
                      <button
                        key={blk}
                        type="button"
                        className={`${styles.familyChip} ${styles[`blk-${blk}`]} ${
                          active ? styles.familyChipActive : ''
                        }`}
                        aria-pressed={active}
                        onClick={() => setSelectedBlock((prev) => (prev === blk ? 'all' : blk))}
                      >
                        <span className={styles.swatch} aria-hidden="true" />
                        <span>{blk}-block</span>
                        <span className={styles.chipCount}>{BLOCK_COUNTS[blk]}</span>
                      </button>
                    )
                  })}
                  <span className={styles.aliasLine} style={{ margin: '0 0 0 6px' }}>
                    Electron block shows the highest-energy subshell type being filled.
                  </span>
                </div>
              ) : view === 'table' && overlay === 'state' ? (
                <div
                  className={styles.legendBar}
                  role="group"
                  aria-label="Filter by standard state at 298 K"
                >
                  {(['solid', 'liquid', 'gas'] as const).map((st) => {
                    const active = selectedState === st
                    return (
                      <button
                        key={st}
                        type="button"
                        className={`${styles.familyChip} ${styles[`state-${st}`]} ${
                          active ? styles.familyChipActive : ''
                        }`}
                        aria-pressed={active}
                        onClick={() => setSelectedState((prev) => (prev === st ? 'all' : st))}
                      >
                        <span className={styles.swatch} aria-hidden="true" />
                        <span style={{ textTransform: 'capitalize' }}>{st}</span>
                        <span className={styles.chipCount}>{STATE_COUNTS[st]}</span>
                      </button>
                    )
                  })}
                  <span className={styles.aliasLine} style={{ margin: '0 0 0 6px' }}>
                    Standard state near 298 K (room temperature). * = predicted for superheavy
                    elements.
                  </span>
                </div>
              ) : (
                <div
                  className={styles.legendBar}
                  role="group"
                  aria-label="Filter by chemical family"
                >
                  {FAMILIES.map((family) => {
                    const active = selectedFamilies.has(family.id)
                    const famClass = styles[`fam-${family.id}`]
                    const count = FAMILY_COUNTS.get(family.id) ?? 0

                    return (
                      <button
                        key={family.id}
                        type="button"
                        className={`${styles.familyChip} ${famClass} ${
                          active ? styles.familyChipActive : ''
                        }`}
                        aria-pressed={active}
                        onClick={() => toggleFamily(family.id)}
                      >
                        <span className={styles.swatch} aria-hidden="true" />
                        <span>{family.shortLabel}</span>
                        <span className={styles.chipCount}>{count}</span>
                      </button>
                    )
                  })}
                </div>
              )}

              <div
                className={`${styles.workspace} ${expandedTable ? styles.workspaceExpanded : ''}`}
              >
                <div className={styles.visualPane}>
                  {view === 'table' ? (
                    <>
                      <div className={`${styles.tableTopBar} ${styles.scrollHintMobile}`}>
                        <span className={styles.scrollHint}>
                          Swipe across the table or switch to <strong>List</strong> view for
                          one-column browsing.
                        </span>
                      </div>
                      <PeriodicGrid
                        elements={FULL_ELEMENTS}
                        matchedZSet={matchedZSet}
                        hasActiveFilter={hasActiveFilter}
                        selectedZ={selectedElement.atomicNumber}
                        favoriteZs={favoriteZs}
                        compareZs={compareZs}
                        overlay={overlay}
                        scaleDomain={scaleDomain}
                        unitPrefs={unitPrefs}
                        comfortableZoom={comfortableZoom}
                        onSelect={setSelectedZ}
                      />
                      {rankedMatches.length === 0 && (
                        <div className={styles.emptyNotice} role="status">
                          <p>
                            No elements matched <strong>“{query.trim() || 'your filters'}”</strong>.
                            All 118 tiles remain dimmed in place.
                          </p>
                          <button type="button" className={styles.actionBtn} onClick={resetFilters}>
                            Clear filters
                          </button>
                        </div>
                      )}
                    </>
                  ) : rankedMatches.length > 0 ? (
                    <ElementList
                      elements={listElements}
                      selectedZ={selectedElement.atomicNumber}
                      favoriteZs={favoriteZs}
                      sortField={sortField}
                      sortDirection={sortDirection}
                      unitPrefs={unitPrefs}
                      onToggleSort={handleToggleSort}
                      onSelect={setSelectedZ}
                      onToggleFavorite={toggleFavorite}
                    />
                  ) : (
                    <div className={styles.emptyNotice} role="status">
                      <p>
                        No elements matched <strong>“{query.trim() || 'your filters'}”</strong>. Try
                        a symbol (e.g. Fe), atomic number (e.g. 8), or clear your filters.
                      </p>
                      <button type="button" className={styles.actionBtn} onClick={resetFilters}>
                        Clear filters
                      </button>
                    </div>
                  )}
                </div>

                {!mobileSheetOpen && detailsNode}
              </div>

              {activeNumericOverlay && scaleDomain && scaleDomain.availableCount > 0 && (
                <p className={styles.aliasLine} style={{ marginTop: 8 }}>
                  Overlay source: {activeNumericOverlay.description} Range{' '}
                  {formatNumber(scaleDomain.min, 3)}–{formatNumber(scaleDomain.max, 3)}{' '}
                  {activeNumericOverlay.getUnit(unitPrefs)}.
                </p>
              )}

              {/* Practical sticky selected-element dock for phones & tablets (< 1120px) */}
              <div
                className={`${styles.mobileDock} ${styles[`fam-${selectedElement.familyId}`]}`}
                role="region"
                aria-label="Selected element quick summary"
              >
                <div className={styles.mobileDockLeft}>
                  <div className={styles.mobileDockTile} aria-hidden="true">
                    <span className={styles.mobileDockZ}>{selectedElement.atomicNumber}</span>
                    <span className={styles.mobileDockSym}>{selectedElement.symbol}</span>
                  </div>
                  <div className={styles.mobileDockText}>
                    <div className={styles.mobileDockName}>{selectedElement.name}</div>
                    <div className={styles.mobileDockSub}>
                      {selectedFamily?.shortLabel ?? selectedElement.familyId} ·{' '}
                      {selectedElement.properties.abridgedWeight
                        ? `Wt ${selectedElement.properties.abridgedWeight.raw}`
                        : `P${selectedElement.period}`}
                    </div>
                  </div>
                </div>
                <div className={styles.mobileDockActions}>
                  <button
                    type="button"
                    className={styles.iconBtn}
                    aria-pressed={favoriteZs.has(selectedElement.atomicNumber)}
                    aria-label={
                      favoriteZs.has(selectedElement.atomicNumber)
                        ? `Remove ${selectedElement.name} from saved`
                        : `Save ${selectedElement.name}`
                    }
                    onClick={() => toggleFavorite(selectedElement.atomicNumber)}
                  >
                    <Star
                      size={15}
                      fill={favoriteZs.has(selectedElement.atomicNumber) ? 'currentColor' : 'none'}
                    />
                  </button>
                  <button
                    ref={mobileSheetTriggerRef}
                    type="button"
                    className={styles.primarySmallBtn}
                    style={{ minHeight: 34, padding: '0 11px', fontSize: 12.5 }}
                    onClick={() => setMobileSheetOpen(true)}
                  >
                    <ChevronUp size={14} aria-hidden="true" />
                    <span>Details</span>
                  </button>
                </div>
              </div>

              {mobileSheetOpen && (
                <div
                  className={styles.mobileSheetBackdrop}
                  role="dialog"
                  aria-modal="true"
                  aria-label={`Details for ${selectedElement.name}`}
                  onClick={(e) => {
                    if (e.target === e.currentTarget) closeMobileSheet()
                  }}
                >
                  <div className={styles.mobileSheet}>
                    <div className={styles.mobileSheetTop}>
                      <span className={styles.mobileSheetTitle}>Element Inspector</span>
                      <button
                        ref={mobileSheetCloseRef}
                        type="button"
                        className={styles.smallActionBtn}
                        onClick={closeMobileSheet}
                      >
                        <X size={14} aria-hidden="true" />
                        <span>Close</span>
                      </button>
                    </div>
                    {detailsNode}
                  </div>
                </div>
              )}
            </>
          )}

          {activeTab === 'compare' && (
            <CompareWorkspace
              compareZs={compareZs}
              unitPrefs={unitPrefs}
              onChangeCompareZs={setCompareZs}
              onInspectElement={inspectInExplorer}
              onUnitChange={setUnitPrefs}
            />
          )}

          {activeTab === 'trends' && (
            <TrendsWorkspace
              unitPrefs={unitPrefs}
              selectedZ={selectedElement.atomicNumber}
              onInspectElement={inspectInExplorer}
              onUnitChange={setUnitPrefs}
            />
          )}

          {activeTab === 'atom' && (
            <AtomBuilderWorkspace
              initialZ={atomBuilderZ}
              onInspectElement={inspectInExplorer}
            />
          )}

          {activeTab === 'formula' && <FormulaWorkspace onInspectElement={inspectInExplorer} />}

          {activeTab === 'practice' && <PracticeWorkspace onInspectElement={inspectInExplorer} />}

          {activeTab === 'sources' && <SourcesAndRoadmap validation={DATASET_VALIDATION} />}
        </main>
      </div>
    </div>
  )
}
