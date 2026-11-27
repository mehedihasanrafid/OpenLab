import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  ChevronDown,
  Download,
  Menu,
  Monitor,
  Moon,
  RotateCcw,
  Shuffle,
  SlidersHorizontal,
  Star,
  Sun,
  X,
} from 'lucide-react'
import type { SortOrder } from './engine/types'
import { generateSeededArray, MAX_SORT_INPUT_LENGTH, parseNumberArrayInput } from './engine/prng'
import {
  generateMergeSortTrace,
  MERGE_SORT_DEFAULT_VALUES,
  MERGE_SORT_PRESETS,
  reconstructMergeSortState,
} from './families/sorting/mergeSort'
import {
  ALGORITHM_CATALOG,
  CATALOG_GROUPS,
  LIVE_TOOL_COUNT,
  PLANNED_FAMILIES,
  type CatalogEntry,
} from './registry/catalog'
import { getBeginnerGuide } from './registry/beginnerGuides'
import { buildMarkdownLessonReport, downloadTextFile } from './exports/exportUtils'
import MergeSortStage from './components/MergeSortStage'
import MergeSortInspector from './components/MergeSortInspector'
import PlaybackTransport from './components/PlaybackTransport'
import styles from './styles/AlgorithmStudio.module.css'

const ArraySortWorkspace = lazy(() => import('./components/ArraySortWorkspace'))
const CompareSortWorkspace = lazy(() => import('./components/CompareSortWorkspace'))
const SearchWorkspace = lazy(() => import('./components/SearchWorkspace'))
const DataStructuresWorkspace = lazy(() => import('./components/DataStructuresWorkspace'))
const GraphWorkspace = lazy(() => import('./components/GraphWorkspace'))
const DpWorkspace = lazy(() => import('./components/DpWorkspace'))
const ComplexityWorkspace = lazy(() => import('./components/ComplexityWorkspace'))

type Theme = 'light' | 'dark' | 'system'

const BASE_STEP_MS = 650

function initialTheme(): Theme {
  try {
    const saved = localStorage.getItem('openlab-theme')
    return saved === 'light' || saved === 'dark' ? saved : 'system'
  } catch {
    return 'system'
  }
}

function loadFavorites(): string[] {
  try {
    const raw = localStorage.getItem('openlab-ol06-favorites')
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : []
  } catch {
    return []
  }
}

export default function AlgorithmStudioPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [theme, setTheme] = useState<Theme>(initialTheme)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [catalogQuery, setCatalogQuery] = useState('')
  const [favorites, setFavorites] = useState<string[]>(loadFavorites)
  const drawerBtnRef = useRef<HTMLButtonElement | null>(null)
  const closeDrawerBtnRef = useRef<HTMLButtonElement | null>(null)

  const paramAlgo = searchParams.get('algo')
  const [selectedCatalogId, setSelectedCatalogId] = useState<string>(() =>
    paramAlgo && ALGORITHM_CATALOG.some((e) => e.id === paramAlgo) ? paramAlgo : 'merge-sort',
  )

  // Merge Sort dedicated state
  const [committedValues, setCommittedValues] = useState<ReadonlyArray<number>>(MERGE_SORT_DEFAULT_VALUES)
  const [rawInput, setRawInput] = useState<string>(MERGE_SORT_DEFAULT_VALUES.join(', '))
  const [inputError, setInputError] = useState<string | null>(null)
  const [order, setOrder] = useState<SortOrder>('asc')
  const [seed, setSeed] = useState<number>(42)
  const [randomSize, setRandomSize] = useState<number>(10)
  const [cursor, setCursor] = useState<number>(0)
  const [isPlaying, setIsPlaying] = useState<boolean>(false)
  const [speed, setSpeed] = useState<number>(1)

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      document.documentElement.dataset.theme = theme === 'system' ? (media.matches ? 'dark' : 'light') : theme
    }
    apply()
    media.addEventListener('change', apply)
    try {
      localStorage.setItem('openlab-theme', theme)
    } catch {
      /* preferences are optional */
    }
    return () => media.removeEventListener('change', apply)
  }, [theme])

  // Escape closes mobile drawer and restores focus cleanly
  useEffect(() => {
    if (!drawerOpen) return
    closeDrawerBtnRef.current?.focus()
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false)
        drawerBtnRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [drawerOpen])

  const selectAlgorithm = useCallback(
    (id: string) => {
      setSelectedCatalogId(id)
      setIsPlaying(false)
      setDrawerOpen(false)
      setSearchParams({ algo: id }, { replace: true })
    },
    [setSearchParams],
  )

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      try {
        localStorage.setItem('openlab-ol06-favorites', JSON.stringify(next))
      } catch {
        /* ignore storage quota */
      }
      return next
    })
  }, [])

  const trace = useMemo(
    () => generateMergeSortTrace({ values: committedValues, order }),
    [committedValues, order],
  )

  const totalEvents = trace.events.length
  const safeCursor = Math.max(0, Math.min(totalEvents, cursor))
  const currentState = useMemo(() => reconstructMergeSortState(trace, safeCursor), [trace, safeCursor])

  const committedString = useMemo(() => committedValues.join(', '), [committedValues])
  const hasPendingEdit = rawInput.trim() !== committedString.trim()

  const selectedEntry: CatalogEntry | undefined = useMemo(
    () => ALGORITHM_CATALOG.find((item) => item.id === selectedCatalogId),
    [selectedCatalogId],
  )

  const mergeGuide = getBeginnerGuide('merge-sort')

  const isSearchingCatalog = catalogQuery.trim().length > 0

  const filteredCatalog = useMemo(() => {
    const q = catalogQuery.trim().toLowerCase()
    if (!q) return ALGORITHM_CATALOG
    return ALGORITHM_CATALOG.filter((e) =>
      `${e.title} ${e.family} ${e.summary} ${e.id}`.toLowerCase().includes(q),
    )
  }, [catalogQuery])

  const plannedCatalogEntries = useMemo(
    () => ALGORITHM_CATALOG.filter((e) => e.readiness === 'planned'),
    [],
  )

  // Merge sort playback timer
  useEffect(() => {
    if (selectedCatalogId !== 'merge-sort' || !isPlaying) return
    if (safeCursor >= totalEvents) {
      setIsPlaying(false)
      return
    }
    const intervalMs = Math.max(40, Math.round(BASE_STEP_MS / speed))
    const timerId = window.setTimeout(() => {
      setCursor((prev) => {
        const next = Math.min(totalEvents, prev + 1)
        if (next >= totalEvents) setIsPlaying(false)
        return next
      })
    }, intervalMs)
    return () => window.clearTimeout(timerId)
  }, [selectedCatalogId, isPlaying, safeCursor, totalEvents, speed])

  useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') setIsPlaying(false)
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  const applyNewDataset = useCallback((values: ReadonlyArray<number>) => {
    setIsPlaying(false)
    setCommittedValues(values)
    setRawInput(values.join(', '))
    setInputError(null)
    setCursor(0)
  }, [])

  const handleApplyInput = useCallback(
    (e?: React.FormEvent) => {
      e?.preventDefault()
      const parsed = parseNumberArrayInput(rawInput, MAX_SORT_INPUT_LENGTH)
      if (!parsed.ok) {
        setInputError(parsed.error)
        setIsPlaying(false)
        return
      }
      applyNewDataset(parsed.value)
    },
    [rawInput, applyNewDataset],
  )

  const handleTogglePlay = useCallback(() => {
    if (hasPendingEdit) {
      const parsed = parseNumberArrayInput(rawInput, MAX_SORT_INPUT_LENGTH)
      if (!parsed.ok) {
        setInputError(parsed.error)
        setIsPlaying(false)
        return
      }
      setCommittedValues(parsed.value)
      setRawInput(parsed.value.join(', '))
      setInputError(null)
      setCursor(0)
      setIsPlaying(true)
      return
    }
    if (isPlaying) {
      setIsPlaying(false)
      return
    }
    if (safeCursor >= totalEvents) setCursor(0)
    setIsPlaying(true)
  }, [hasPendingEdit, rawInput, isPlaying, safeCursor, totalEvents])

  const handleExportMergeSort = (format: 'md' | 'json') => {
    const payload = {
      moduleId: 'OL-06' as const,
      engineVersion: '1.0.0' as const,
      algorithmId: 'merge-sort',
      algorithmTitle: 'Merge Sort (Top-Down)',
      exportedAt: new Date().toISOString(),
      inputSummary: `[${committedValues.join(', ')}] (${order})`,
      metrics: {
        Comparisons: currentState.counters.comparisons,
        'Logical Reads': currentState.counters.reads,
        'Main Writes': currentState.counters.writes,
        'Aux Writes': currentState.counters.auxWrites,
        'Max Stack Depth': currentState.counters.maxCallDepth,
        'Peak Aux Cells': currentState.counters.auxPeakCells,
        'Step Cursor': `${safeCursor} / ${totalEvents}`,
      },
      invariant: currentState.invariant ?? 'Stable left-first merge preserves equal-key original index order.',
    }
    if (format === 'json') {
      downloadTextFile('openlab-merge-sort-preset.json', JSON.stringify(payload, null, 2), 'application/json')
    } else {
      downloadTextFile('openlab-merge-sort-report.md', buildMarkdownLessonReport(payload), 'text/markdown;charset=utf-8')
    }
  }

  const renderMainWorkspace = () => {
    switch (selectedCatalogId) {
      case 'merge-sort':
        return (
          <div className={styles.splitGrid}>
            <div className={styles.mainColumn}>
              <section className={`${styles.panel} ${styles.stageHeader}`} aria-label="Merge Sort overview and input">
                <div className={styles.stageHeaderTop}>
                  <div>
                    <h2>Merge Sort (Top-Down)</h2>
                    <p className={styles.stageSubtitle}>
                      {mergeGuide?.plainSummary ??
                        'Splits the list in half until each piece has 1 item, then zips sorted halves back together.'}
                    </p>
                  </div>
                  <div className={styles.badgeRow}>
                    {mergeGuide && <span className={styles.levelPill}>{mergeGuide.level}</span>}
                    <span className={styles.metaTag}>Θ(n log n)</span>
                    <span className={styles.metaTag}>O(n) aux</span>
                    <span className={styles.metaTag}>Stable</span>
                    <button type="button" className={styles.btnGhost} onClick={() => handleExportMergeSort('md')}>
                      <Download size={13} aria-hidden="true" /> MD
                    </button>
                    <button type="button" className={styles.btnGhost} onClick={() => handleExportMergeSort('json')}>
                      <Download size={13} aria-hidden="true" /> JSON
                    </button>
                  </div>
                </div>

                {mergeGuide && (
                  <div className={styles.watchTip}>
                    <span className={styles.watchTipLabel}>Watch for</span>
                    <span>{mergeGuide.watchFor}</span>
                  </div>
                )}

                <form className={styles.inputForm} onSubmit={handleApplyInput} noValidate>
                  <div className={styles.inputRow}>
                    <div className={styles.field}>
                      <label htmlFor="merge-input">
                        Numbers to sort (comma-separated, up to {MAX_SORT_INPUT_LENGTH} items)
                      </label>
                      <input
                        id="merge-input"
                        className={styles.textInput}
                        value={rawInput}
                        onChange={(e) => {
                          setRawInput(e.target.value)
                          setInputError(null)
                          if (isPlaying) setIsPlaying(false)
                        }}
                        placeholder="e.g. 38, 27, 43, 3, 9, 82, 10"
                        aria-invalid={inputError ? 'true' : 'false'}
                      />
                    </div>
                    <div className={styles.fieldCompact}>
                      <label htmlFor="merge-order">Order</label>
                      <select
                        id="merge-order"
                        className={styles.selectInput}
                        value={order}
                        onChange={(e) => {
                          setIsPlaying(false)
                          setOrder(e.target.value as SortOrder)
                          setCursor(0)
                        }}
                      >
                        <option value="asc">Ascending</option>
                        <option value="desc">Descending</option>
                      </select>
                    </div>
                    <button type="submit" className={styles.btnPrimary}>
                      Apply
                    </button>
                    <button
                      type="button"
                      className={styles.btnSecondary}
                      onClick={() => applyNewDataset(MERGE_SORT_DEFAULT_VALUES)}
                    >
                      <RotateCcw size={14} aria-hidden="true" /> Default
                    </button>
                  </div>

                  {inputError && (
                    <div className={styles.errorNotice} role="alert">
                      {inputError}
                    </div>
                  )}
                  {!inputError && hasPendingEdit && (
                    <div className={styles.pendingNotice} role="status">
                      Input modified — playback paused. Press <strong>Apply</strong> (or <strong>Play</strong>) to
                      generate a new trace.
                    </div>
                  )}

                  <div className={styles.presetRow}>
                    <span className={styles.presetLabel}>Try:</span>
                    {MERGE_SORT_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        className={styles.btnGhost}
                        title={preset.description}
                        onClick={() => applyNewDataset(preset.values)}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>

                  <details className={styles.compactDetails}>
                    <summary className={styles.compactDetailsSummary}>
                      <SlidersHorizontal size={13} aria-hidden="true" /> Seeded random generator (seed {seed}, length{' '}
                      {randomSize})
                    </summary>
                    <div className={styles.randomStrip}>
                      <div className={styles.fieldCompact}>
                        <label htmlFor="merge-seed">Seed</label>
                        <input
                          id="merge-seed"
                          type="number"
                          className={styles.seedInput}
                          value={seed}
                          onChange={(e) => setSeed(Number(e.target.value))}
                        />
                      </div>
                      <div className={styles.fieldCompact}>
                        <label htmlFor="merge-size">Length</label>
                        <select
                          id="merge-size"
                          className={styles.selectInput}
                          value={randomSize}
                          onChange={(e) => setRandomSize(Number(e.target.value))}
                        >
                          <option value={6}>6</option>
                          <option value={10}>10</option>
                          <option value={16}>16</option>
                          <option value={24}>24</option>
                        </select>
                      </div>
                      <button
                        type="button"
                        className={styles.btnSecondary}
                        onClick={() =>
                          applyNewDataset(generateSeededArray(Number.isFinite(seed) ? Math.floor(seed) : 1, randomSize))
                        }
                      >
                        <Shuffle size={14} aria-hidden="true" /> Generate
                      </button>
                    </div>
                  </details>
                </form>
              </section>

              <MergeSortStage
                state={currentState}
                cursor={safeCursor}
                totalSteps={totalEvents}
                isPlaying={isPlaying}
              />

              <PlaybackTransport
                cursor={safeCursor}
                totalSteps={totalEvents}
                isPlaying={isPlaying}
                speed={speed}
                onSpeedChange={setSpeed}
                onCursorChange={(c) => {
                  setIsPlaying(false)
                  setCursor(c)
                }}
                onTogglePlay={handleTogglePlay}
                onStepBack={() => {
                  setIsPlaying(false)
                  setCursor((prev) => Math.max(0, prev - 1))
                }}
                onStepForward={() => {
                  setIsPlaying(false)
                  setCursor((prev) => Math.min(totalEvents, prev + 1))
                }}
                onReset={() => {
                  setIsPlaying(false)
                  setCursor(0)
                }}
                onJumpEnd={() => {
                  setIsPlaying(false)
                  setCursor(totalEvents)
                }}
                hasPendingEdit={hasPendingEdit}
              />
            </div>

            <MergeSortInspector state={currentState} order={order} />
          </div>
        )

      case 'bubble-sort':
      case 'insertion-sort':
      case 'selection-sort':
      case 'quick-sort':
        return <ArraySortWorkspace algorithmId={selectedCatalogId} />

      case 'compare-sort':
        return <CompareSortWorkspace />

      case 'linear-search':
      case 'binary-search':
      case 'lower-bound':
        return <SearchWorkspace algorithmId={selectedCatalogId} />

      case 'stack':
      case 'circular-queue':
      case 'binary-search-tree':
        return <DataStructuresWorkspace toolId={selectedCatalogId} />

      case 'bfs':
      case 'dfs':
      case 'dijkstra':
        return <GraphWorkspace algorithmId={selectedCatalogId} />

      case 'fibonacci-dp':
      case 'knapsack-01':
        return <DpWorkspace toolId={selectedCatalogId} />

      case 'complexity':
        return <ComplexityWorkspace />

      default:
        return (
          <section className={`${styles.panel} ${styles.plannedDetail}`}>
            <div className={styles.badgeRow}>
              <span className={styles.statusPillPlanned}>Planned · {selectedEntry?.stage ?? 'Future'}</span>
              {selectedEntry && <span className={styles.metaTag}>{selectedEntry.timeComplexity}</span>}
              {selectedEntry && <span className={styles.metaTag}>{selectedEntry.spaceComplexity}</span>}
            </div>
            <h2>{selectedEntry?.title ?? 'Planned Visualizer'}</h2>
            <p>
              {selectedEntry?.summary ?? 'This visualizer is part of the OL-06 roadmap.'} It is not implemented yet, so
              no fake Run button is shown.
            </p>
            <div>
              <button type="button" className={styles.btnPrimary} onClick={() => selectAlgorithm('merge-sort')}>
                Return to Merge Sort
              </button>
            </div>
          </section>
        )
    }
  }

  return (
    <div className={styles.studio}>
      <a className={styles.skipLink} href="#algo-main-workspace">
        Skip to active algorithm workspace
      </a>

      <header className={styles.topBar}>
        <div className={styles.topLeft}>
          <button
            ref={drawerBtnRef}
            type="button"
            className={styles.drawerToggle}
            onClick={() => setDrawerOpen(true)}
            aria-label="Open algorithm catalog"
            aria-expanded={drawerOpen}
          >
            <Menu size={16} aria-hidden="true" /> Catalog
          </button>
          <Link className={styles.homeLink} to="/">
            <ArrowLeft size={15} aria-hidden="true" /> Back to OpenLab
          </Link>
          <div className={styles.titleGroup}>
            <span className={styles.moduleId}>OL-06</span>
            <h1 className={styles.moduleTitle}>Algorithm Studio</h1>
            {selectedEntry && (
              <span className={styles.activeCrumb} title={`Active visualizer: ${selectedEntry.title}`}>
                ● {selectedEntry.title}
              </span>
            )}
          </div>
        </div>

        <div className={styles.topRight}>
          <span className={styles.previewBadge}>{LIVE_TOOL_COUNT} Live Tools</span>
          {selectedEntry && selectedEntry.readiness === 'live' && (
            <button
              type="button"
              className={styles.btnGhost}
              onClick={() => toggleFavorite(selectedEntry.id)}
              aria-pressed={favorites.includes(selectedEntry.id)}
              title="Bookmark this visualizer locally"
            >
              <Star size={14} aria-hidden="true" fill={favorites.includes(selectedEntry.id) ? 'currentColor' : 'none'} />
              {favorites.includes(selectedEntry.id) ? 'Saved' : 'Save'}
            </button>
          )}
          <div className={styles.themeSelectWrap}>
            <label className="sr-only" htmlFor="algo-theme">
              Color theme
            </label>
            {theme === 'dark' ? (
              <Moon size={15} aria-hidden="true" />
            ) : theme === 'light' ? (
              <Sun size={15} aria-hidden="true" />
            ) : (
              <Monitor size={15} aria-hidden="true" />
            )}
            <select id="algo-theme" value={theme} onChange={(e) => setTheme(e.target.value as Theme)}>
              <option value="system">System</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </div>
        </div>
      </header>

      {drawerOpen && <div className={styles.backdrop} onClick={() => setDrawerOpen(false)} aria-hidden="true" />}

      <div className={styles.workspace}>
        <aside
          className={`${styles.panel} ${styles.sidebar} ${drawerOpen ? styles.sidebarOpen : ''}`}
          aria-label="Algorithm catalog"
        >
          <div className={styles.sidebarHeader}>
            <h2>Algorithms ({LIVE_TOOL_COUNT} Live)</h2>
            <button
              ref={closeDrawerBtnRef}
              type="button"
              className={styles.closeDrawerBtn}
              onClick={() => {
                setDrawerOpen(false)
                drawerBtnRef.current?.focus()
              }}
              aria-label="Close catalog"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          <input
            type="search"
            className={styles.catalogSearch}
            placeholder="Find an algorithm..."
            value={catalogQuery}
            onChange={(e) => setCatalogQuery(e.target.value)}
            aria-label="Filter algorithm catalog"
          />

          <div className={styles.coverageBox}>
            Pick any tool below, edit the numbers, and press <strong>Play</strong> or <strong>Next</strong> to watch
            every step.
          </div>

          {favorites.length > 0 && !isSearchingCatalog && (
            <div className={styles.catalogGroup}>
              <span className={styles.catalogGroupTitle}>Saved Favorites</span>
              {favorites.map((favId) => {
                const entry = ALGORITHM_CATALOG.find((e) => e.id === favId)
                if (!entry) return null
                const isSelected = selectedCatalogId === entry.id
                return (
                  <button
                    key={`fav-${entry.id}`}
                    type="button"
                    className={`${styles.catalogItem} ${isSelected ? styles.catalogItemActive : ''}`}
                    aria-current={isSelected ? 'page' : undefined}
                    onClick={() => selectAlgorithm(entry.id)}
                  >
                    <span>★ {entry.title}</span>
                    <span className={styles.statusPillLive}>Live</span>
                  </button>
                )
              })}
            </div>
          )}

          {CATALOG_GROUPS.map((group) => {
            const entries = filteredCatalog.filter(
              (e) => e.family === group && (isSearchingCatalog || e.readiness === 'live'),
            )
            if (entries.length === 0) return null
            return (
              <div key={group} className={styles.catalogGroup}>
                <span className={styles.catalogGroupTitle}>{group}</span>
                {entries.map((entry) => {
                  const isSelected = selectedCatalogId === entry.id
                  const isLive = entry.readiness === 'live'
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      className={`${styles.catalogItem} ${isSelected ? styles.catalogItemActive : ''} ${!isLive ? styles.catalogItemPlanned : ''}`}
                      aria-current={isSelected ? 'page' : undefined}
                      onClick={() => selectAlgorithm(entry.id)}
                    >
                      <span>{entry.title}</span>
                      {isLive ? (
                        isSelected && <span className={styles.statusPillLive}>Active</span>
                      ) : (
                        <span className={styles.statusPillPlanned}>Planned</span>
                      )}
                    </button>
                  )
                })}
              </div>
            )
          })}

          {!isSearchingCatalog && (
            <details className={styles.roadmapDetails}>
              <summary className={styles.roadmapSummary}>
                <span>Planned Roadmap ({plannedCatalogEntries.length} + {PLANNED_FAMILIES.length} families)</span>
                <ChevronDown size={14} aria-hidden="true" />
              </summary>
              <div className={styles.roadmapBody}>
                {plannedCatalogEntries.map((entry) => {
                  const isSelected = selectedCatalogId === entry.id
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      className={`${styles.catalogItem} ${styles.catalogItemPlanned} ${isSelected ? styles.catalogItemActive : ''}`}
                      aria-current={isSelected ? 'page' : undefined}
                      onClick={() => selectAlgorithm(entry.id)}
                    >
                      <span>{entry.title}</span>
                      <span className={styles.statusPillPlanned}>{entry.stage}</span>
                    </button>
                  )
                })}
                <div className={styles.familyList}>
                  {PLANNED_FAMILIES.map((family) => (
                    <div key={family.id} className={styles.familyRow}>
                      <div className={styles.familyRowTop}>
                        <span>{family.title}</span>
                        <span className={styles.statusPillPlanned}>0/{family.plannedCount}</span>
                      </div>
                      <span className={styles.familyRowNote}>{family.note}</span>
                    </div>
                  ))}
                </div>
              </div>
            </details>
          )}
        </aside>

        <main id="algo-main-workspace" tabIndex={-1} style={{ minWidth: 0 }}>
          <Suspense fallback={<div className={`${styles.panel} ${styles.emptyStage}`}>Loading algorithm workspace…</div>}>
            {renderMainWorkspace()}
          </Suspense>
        </main>
      </div>
    </div>
  )
}
