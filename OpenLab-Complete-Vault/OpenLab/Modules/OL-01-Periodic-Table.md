---
title: OL-01 — Interactive Periodic Table — Complete implementation prompt
module: OL-01
status: Proposed detailed specification; implementation not started
updated: 2026-11-27
---
# OpenLab OL-01 — Interactive Periodic Table

> Copy this entire document into the coding agent. It is both the product specification and implementation contract. Read the OpenLab foundation first when available. Proposed values may be revised by the owner; do not silently change shared contracts.

## 01. Role and mission
- Act as a senior frontend engineer, scientific software developer, UI/UX engineer and test engineer.
- Build a real, browser-executed chemistry reference and exploration laboratory, not a visual mockup.
- Target students, teachers, curious adults and engineering learners; explain advanced ideas without sacrificing precision.
- Deliver a complete working feature at each stage before moving to the next stage.
- Make the application visually distinctive through meaningful scientific interaction rather than ornamental animation.
- Treat scientific truth, accessibility, local-first operation and maintainability as release requirements.
- The module identity is `OL-01`; the stable slug is `periodic-table`.
- Related notes: [[../OpenLab]], [[../Architecture/Platform-Architecture]], [[../Architecture/Shared-UI-UX-Design-System]], [[../Architecture/Platform-Implementation-Handoff]].
- If the existing repository differs from this proposal, inventory the conflicts and preserve existing platform conventions unless explicitly authorized to change them.
- Do not invent dataset values, licences, package versions, asset credits, benchmark results or completed tests.
- Do not implement any backend, account system, payment, telemetry, AI API or secret-bearing client request.

## 02. Delivery scope and release stages
- P0 foundation: dataset provenance, validation, identity records, registry integration and static deployment.
- P1 essential release: 118-element grid, search, filter, list, details, favorites and accessible shell diagrams.
- P2 exploration release: property overlays, charts, compare, export and reference condition explanations.
- P3 atomic laboratory: electron configurations, orbital diagrams, isotope explorer, atom builder and educational exercises.
- P4 advanced optional release: hydrogenic orbital visualization, spectra reference, formula/molar-mass tool and historical discovery timeline.
- All P0–P2 features are required for the first complete public release unless explicitly removed by the owner.
- P3–P4 are fully specified backlog; implement in separate increments after data and model review.
- Do not represent planned routes as released; render planned labels and a genuine explanation.
- Do not substitute simulated data for authoritative element records; clearly marked fixtures may be used only in tests/dev previews.
- No universal chemistry reaction predictor, real-world hazardous-material handling advisor or medical recommendation engine.
- No autonomous isotope synthesis or nuclear engineering calculations; the isotope view is an educational reference.

## 03. User journeys
- J01: Open explorer → type `oxygen` → open O → inspect properties → compare with nitrogen.
- J02: Choose electronegativity overlay → see missing values and legend → select a group → open trend chart.
- J03: Tap an element on a phone → inspect overview → switch to atom tab → return to the same table position.
- J04: Switch to list view → filter gas state → sort by atomic number → export filtered records.
- J05: Select carbon → inspect C-12 and C-13 → compare mass numbers and abundance provenance.
- J06: Open atom builder → select oxygen → set neutron count → adjust electron count → read charge and nuclide availability.
- J07: Open practice → start symbol quiz → receive feedback → finish → review errors → retry.
- J08: Choose comparison preset → replace one element → change property group → copy a source-aware summary.
- J09: Load shared URL → restore supported selections → fall back safely for invalid query values.
- J10: Navigate using only a keyboard → find elements → inspect details → close dialog → regain focus.
- J11: Open a field source → read version, reference conditions, uncertainty and measurement status.
- J12: Disable network after supported assets are cached → use supported offline tools → see explicit unavailable-resource messages.

## 04. Technical foundation
- Use React, TypeScript strict mode, Vite and the existing React Router configuration.
- Use CSS Modules and semantic CSS custom properties from the OpenLab design system.
- Use semantic HTML first; use SVG for small atom and chart diagrams; use Canvas/WebGL only where justified.
- Use React state for isolated controls, reducer for complex workspace state, and shared preference context only for platform preferences.
- Avoid global stores unless a concrete cross-route requirement is documented.
- Keep scientific calculations pure and independent of React and browser APIs.
- Make the normalized static dataset the canonical runtime source; do not fetch a live API for ordinary table use.
- Use dynamic imports for charts, quiz content, optional WebGL and isotope partitions.
- Do not add charting or 3D packages before reviewing bundle size, licence, compatibility and existing dependencies.
- Prefer native SVG for simple plots and diagrams; consider D3 for scale/axis helpers, not necessarily full chart rendering.
- Use `Intl.NumberFormat` for localized display; parse canonical numbers without locale ambiguity.
- Reuse platform theme, error boundary, buttons, dialogs, tooltips, form fields, tabs and workspace primitives.
- Use Web Workers for expensive orbital sampling or large imports; support cancel and stale-result rejection.
- Ensure static host base-path compatibility; never hardcode root-relative asset paths that break subpath hosting.

## 05. Route registry and navigation
| Route | Purpose | Stage |
|---|---|---|
| `/labs/periodic-table` | Overview and tool discovery | P1 |
| `/labs/periodic-table/explorer` | Main table, list and inspector | P1 |
| `/labs/periodic-table/element/:symbol` | Deep-linked detail page | P1 |
| `/labs/periodic-table/compare` | Compare up to four elements | P2 |
| `/labs/periodic-table/trends` | Property charts and trend overlays | P2 |
| `/labs/periodic-table/atom` | Atom builder and configuration view | P3 |
| `/labs/periodic-table/isotopes` | Nuclide reference | P3 |
| `/labs/periodic-table/practice` | Quizzes and learning exercises | P3 |
| `/labs/periodic-table/orbitals` | Hydrogenic model explorer | P4 |
| `/labs/periodic-table/spectra` | Reference line spectra | P4 |
| `/labs/periodic-table/formula` | Formula parser and molar mass | P4 |
| `/labs/periodic-table/history` | Discovery timeline | P4 |
| `/labs/periodic-table/sources` | Data provenance and methodology | P1 |
- Register route readiness in the existing platform registry.
- Use a single registry entry for OL-01; individual tools appear under it.
- Provide breadcrumbs and module navigation on each route.
- Canonical symbol URLs use official symbol case; resolve valid case-insensitive links and normalize them.
- Unknown element routes show a scoped not-found view with a search action.
- Direct links and browser back/forward must work under the chosen static-host routing strategy.
- Do not add a duplicate global header or isolated standalone app shell inside OpenLab.

## 06. Scientific source acquisition
- Identity and periodic-table convention reference: [IUPAC periodic table](https://iupac.org/what-we-do/periodic-table-of-elements/).
- Standard atomic weight authority: [CIAAW standard atomic weights](https://ciaaw.org/atomic-weights.htm).
- Display precision reference: [CIAAW abridged standard atomic weights](https://ciaaw.org/abridged-atomic-weights.htm).
- Candidate machine-readable source: [PubChem periodic table](https://pubchem.ncbi.nlm.nih.gov/ptable/).
- Read [PubChem downloads](https://pubchem.ncbi.nlm.nih.gov/docs/downloads) and [contributor sources](https://pubchem.ncbi.nlm.nih.gov/sources) before reuse.
- Ground states and ionization energies: [NIST ASD](https://www.nist.gov/pml/atomic-spectra-database).
- NIST field definitions: [ASD ionization energy help](https://pml.nist.gov/PhysRefData/ASD/Html/iehelp.html).
- Candidate isotope reference: [IAEA Nuclear Data Services](https://www-nds.iaea.org/); verify exact dataset, access and terms before adopting.
- These are source candidates, not a blanket grant to redistribute data or assets. PubChem contributor terms vary, including restricted contributions.
- Verify the reuse terms for each selected field and source; if incompatible, find a permitted alternative or omit the field.
- Never scrape and redistribute third-party editorial descriptions or element photographs without appropriate rights.
- Prefer original illustrations and original concise explanatory text, with references to factual claims.
- Record exact source URL, dataset release, access date, source record identifier and field mapping.
- Pin input snapshots or hashes where permitted; preserve an auditable normalization script.
- For conflicting sources, retain both in a review log and select the field authority explicitly; do not average conflicting values.
- Do not equate missing experimental data with a theoretical estimate.
- Publish coverage statistics per property computed from the validated data, including unknown and predicted counts.
- Never require the runtime to access a third-party API key or remote reference page to render core records.
- Gate advanced datasets separately; unavailable isotope/spectra assets must not block core explorer release.

## 07. Scientific representation rules
- Atomic number Z is the number of protons and the stable element identifier.
- Neutral atom electron count equals Z; ionic electron count depends on charge.
- Mass number A is an integer proton-plus-neutron count for a specified nuclide.
- Isotopic atomic mass is distinct from mass number and standard atomic weight.
- Standard atomic weight is dimensionless and may be an interval, a value with uncertainty, or unavailable.
- For elements with no standard atomic weight, show an authoritative representative isotope mass number in brackets only when available; label it correctly.
- Do not call bracketed mass numbers average atomic masses or use them silently for molar mass calculations.
- Use explicit reference temperature and pressure for phase, density and related data; preferred display condition is 298.15 K and 100 kPa if source supports it.
- Do not relabel 293.15 K or 101.325 kPa observations as measurements at a different condition.
- Distinguish melting, boiling, sublimation and decomposition; do not invent a normal boiling point for a substance that decomposes.
- Electronegativity values must identify the scale, initially Pauling where available.
- Radius values must identify definition: covalent, van der Waals, metallic or calculated atomic radius.
- Ionization energy comparisons must use the same charge stage and unit; first ionization energy is default.
- Electron affinity must state sign convention and source; never mix energy released and energy-change conventions.
- Density must identify phase, conditions and allotrope where relevant.
- Conductivity, hardness and crystal structure must identify phase/allotrope and conditions when available.
- Oxidation states are contextual; distinguish common/observed states from hypothetical states.
- Electron configurations are sourced ground-state configurations; do not assume simple Aufbau ordering is universally valid.
- Shell populations are derived from validated subshell occupancies, not from group number shortcuts.
- Shell diagrams are pedagogical schematics, not literal trajectories or scale drawings.
- Orbital isosurfaces represent probability-related models, not solid shells or electron paths.
- Element families and metalloid boundaries are documented classification conventions, not universally unique assignments.
- Use detached f-block rows 57–71 and 89–103 with non-element range placeholders; group-3 convention must be explained.
- Helium occupies group 18 in the displayed table while its electron configuration belongs to the s block under the stated convention.
- Do not infer macroscopic phase or appearance for superheavy elements from periodic position alone.
- For ancient discoveries, use a date range or `known since antiquity`, not fabricated year zero.
- Do not label all radioactive elements as equally dangerous; avoid handling instructions and unsupported hazard rankings.

## 08. Data schema — core types
```ts
export type EvidenceStatus = 'measured' | 'evaluated' | 'predicted' | 'unknown' | 'not-applicable';
export interface SourceRef {
  id: string;
  title: string;
  url: string;
  release: string | null;
  accessedOn: string;
  licence: string | null;
  recordLocator?: string;
}
export interface Conditions {
  temperatureK?: number;
  pressurePa?: number;
  phase?: 'solid' | 'liquid' | 'gas';
  allotrope?: string;
  notes?: string;
}
export interface Quantity {
  value: number | null;
  unit: string;
  status: EvidenceStatus;
  sourceIds: string[];
  uncertainty?: number;
  conditions?: Conditions;
  method?: string;
  notes?: string;
}
export type AtomicWeight =
  | { kind: 'scalar'; value: number; uncertainty?: number; sourceIds: string[] }
  | { kind: 'interval'; low: number; high: number; sourceIds: string[] }
  | { kind: 'none'; representativeMassNumber?: number; sourceIds: string[] };
export interface Subshell {
  n: number;
  orbital: 's' | 'p' | 'd' | 'f';
  electrons: number;
}
export interface ElementRecord {
  atomicNumber: number;
  symbol: string;
  name: string;
  aliases: string[];
  period: number;
  group: number | null;
  block: 's' | 'p' | 'd' | 'f' | 'unknown';
  familyId: string;
  layout: { row: number; column: number };
  atomicWeight: AtomicWeight;
  electronConfiguration: Subshell[] | null;
  properties: Record<string, Quantity>;
  oxidationStates: number[] | null;
  sourceIds: string[];
  discoveryId?: string;
  isotopePartitionId?: string;
}
```
- These interfaces are a starting contract; add field-level provenance for categorical/configuration fields as a separate typed map.
- Make a finite typed property registry rather than accepting arbitrary property names in production records.
- Use separate records for isotopes, historical metadata and media; join using stable IDs.
- Store raw source precision and separate display precision; do not overwrite raw data with rounded strings.
- Use `null` for unknown numeric values and evidence status to explain why.
- Validate finite numbers; reject NaN, Infinity, duplicate identities, invalid URLs and references to nonexistent sources.
- Define provenance for layout, aliases and editorial classification independently from numeric data.

## 09. Property registry
| Field | Canonical unit/representation | Notes |
|---|---|---|
| atomic number | integer | Required |
| standard atomic weight | dimensionless | Interval/scalar/none |
| representative mass number | integer | Separate from weight |
| electron configuration | subshell occupancy | Ground state, sourced |
| family, group, period, block | enumerated | Convention documented |
| physical state | category | Conditions and evidence |
| melting point | K | Transition type |
| boiling point | K | Pressure required where known |
| density | kg/m³ | Phase/conditions/allotrope |
| electronegativity | Pauling scale | Unknown allowed |
| first ionization energy | eV/atom | Convert only at display |
| electron affinity | eV/atom | Sign convention required |
| covalent radius | pm | Definition recorded |
| van der Waals radius | pm | Separate property |
| metallic radius | pm | Separate property |
| atomic radius | pm | Method recorded |
| thermal conductivity | W/(m·K) | Conditions |
| electrical conductivity | S/m | Conditions |
| specific heat capacity | J/(kg·K) | Conditions |
| oxidation states | integer set | Context and source |
| discovery date | structured date | Uncertain ranges allowed |
| crystal structure | text/enum | Allotrope/phase |
- Each registry entry defines label, description, formatter, domain bounds where defensible, allowed units, comparison compatibility and overlay availability.
- Optional fields are not release blockers if unavailable; present coverage and reason honestly.
- Temperature conversions: C = K − 273.15; F = C × 9/5 + 32.
- Density conversion: 1 g/cm³ = 1000 kg/m³; 1 g/L = 1 kg/m³.
- Energy conversion: 1 eV per particle ≈ 96.485 kJ/mol using the defined conversion constants.
- Do not apply logarithmic scales to signed or zero values without a suitable explicitly documented transform.

## 10. Static data pipeline
- `scripts/chemistry/import-elements.ts` reads approved source snapshots and emits normalized records.
- `scripts/chemistry/validate-elements.ts` validates schema, identity, provenance, ranges and occupancy totals.
- `scripts/chemistry/report-coverage.ts` produces property coverage and source conflict summaries.
- Input snapshots belong in `data/raw/` only if redistribution is allowed; otherwise record retrieval instructions and hashes.
- Output `elements.core.json` holds the minimal records required for the initial table.
- Output `elements.properties.json` or per-element partitions holds expanded physical data.
- Output `sources.json` is the shared source manifest.
- Output `classifications.json` documents layout and family conventions.
- Output `isotopes/index.json` maps atomic numbers to approved partitions.
- Output `release.json` holds schema version, dataset version, publication date and hashes.
- Keep fixture data under tests and clearly separate from runtime assets.
- Verify 118 unique atomic numbers covering every integer 1 through 118, 118 unique symbols and names.
- Validate element symbols and alias collisions; avoid duplicate render keys.
- Validate period 1–7 and display column 1–18; no overlapping element positions.
- Reject a release build when core identity checks fail; optional property gaps produce reviewed warnings.
- Produce reproducible build output from pinned inputs and record data changes in changelog.

## 11. Visual identity and tokens
- Follow shared light/dark/system themes; do not create an incompatible local theme switch.
- Use the existing semantic surfaces, text, border and blue accent tokens.
- Proposed light canvas #F4F6FA, surface #FFFFFF, text #182235; dark canvas #0C111B, surface #141C29, text #EAF0F9.
- Use category tones as restrained surface fills and prominent small borders, not saturated rainbow blocks with unreadable text.
- Define module tokens such as `--pt-family-alkali-bg`, `--pt-family-alkali-fg`, `--pt-family-alkali-border`.
- Suggested family accent identities: alkali coral, alkaline earth amber, transition blue, post-transition teal, metalloid violet, nonmetal green, halogen cyan, noble gas lavender, lanthanoid rose, actinoid ochre, unknown neutral gray.
- These are proposed category hues, not fixed colors; select separate light/dark pairs and calculate contrast before approval.
- Use icon/text/pattern alternatives; do not rely on color as the sole signal.
- Use 4–6 px control radii, 8 px panel radii, 4 px element tile radii, 1 px borders.
- Typography: system sans-serif; tabular numeric alignment and monospace for configurations where useful.
- Desktop H1 24–28 px; section heading 16–20 px; body 14–16 px; dense cell labels 10–12 px when space permits.
- Do not shrink critical interactive text to fit; switch to compact tile or list at narrow widths.
- Focus ring: 2 px minimum, visible on every category, with sufficient contrast and offset.
- Use 120–180 ms hover/focus transitions; reduce or eliminate motion for reduced-motion users.
- No glassmorphism, excessive shadows, fake 3D chrome, giant blank hero or background animations in the main explorer.
- Use meaningful visuals: atom shells, periodic position, measured trends, color scales and scientific diagrams.

## 12. Desktop explorer geometry
- At 1440 px viewport use the platform 64 px header and 32 px horizontal page padding.
- Title row contains breadcrumb, heading, short subtitle, help and optional favorite action.
- Global module navigation follows: Explorer, Compare, Trends, Atom, Isotopes, Practice; hide/label unreleased tools according to registry.
- The table controls occupy a wrapping row: search, view switch, overlay selector, filter button, reset.
- Main layout uses one flexible visualization column and a 320 px inspector; gap 16 px.
- Available table column width at 1440 is 1040 px, allowing approximately 54 px tracks with 4 px gaps and a small row header gutter.
- At 1920 expand table tracks rather than stretching controls; cap tile height at about 88 px.
- At 1024–1199 default inspector below or overlay drawer if table cannot keep readable tracks.
- At 768–1023 use full-width table with local horizontal scrolling and separate details.
- At phone widths default to grid overview or list based on usability; allow intentional horizontal scrolling only inside the table viewport.
- Desktop tile target 52–76 px width and 58–76 px height; compact mode may hide secondary label/weight visually.
- Row and column labels are separate from element cards, including group numbers 1–18 and period numbers 1–7.
- Use CSS Grid for the standard table, with explicitly mapped coordinates, not array wrap or arbitrary absolute positions.
- Detached f-block uses two labeled rows, consistent columns and a separation of approximately 16 px.
- Main group-3 range placeholders are navigation aids, not clickable fake elements with invented atomic numbers.
- Provide a full-width expand button that hides the inspector temporarily; return preserves selection and scroll.
- Below table: category legend, data coverage strip, short methodology and related tools.

## 13. Explorer mobile and responsive behavior
- At 390 px viewport use 56 px header, 16 px gutters and a 358 px content region.
- Keep search visible and move secondary controls into a labelled filter sheet.
- Show Table/List segmented switch; do not require horizontal scrolling to reach the switch.
- Table overview may offer zoom presets Fit, Readable and Expanded; use local scroll and accessible labels.
- Do not pretend a fully fitted 18-column table has touch-sized individual cells; offer list view as equivalent selection mechanism.
- A readable grid uses at least 44 px tile targets on touch devices; group and period context remain visible where practical.
- Open detail in a full-width sheet or dedicated route; use a true dialog only if background is inert.
- Sheet header has selected element, close/back, compare and favorite actions.
- Preserve grid scroll, selected overlay and filter state when the detail sheet closes.
- Use safe-area insets and avoid sticky controls covering the focused field.
- At 320 px ensure no body overflow; long names and source links wrap.
- At 200% zoom reorganize panels; at 400% verify equivalent content reflow apart from essential 2D scientific diagrams.
- Never require a pinch gesture, hover or double tap to reveal essential data.

## 14. Element tile and grid specification
- Tile top-left: atomic number; top-right: optional evidence/selection indicator with accessible label.
- Tile center: official chemical symbol, large and bold.
- Tile bottom: name and standard atomic weight or bracketed representative mass number where available.
- Compact mode shows number and symbol; details remain in accessible name and inspector.
- Optional overlay mode replaces bottom metric with selected property, formatted with unit in legend and inspector.
- Distinguish selection, keyboard focus, comparison pin and favorite; these can coexist without conflicting borders.
- Hover reveals optional summary only; selection is by click, tap, Enter or Space.
- Do not display interactive controls nested inside the tile button; use separate inspector actions.
- Use visual dimming for nonmatches while keeping structural gaps and selected-element context.
- In dimmed mode maintain readable essential text and clear an active filter with one action.
- In hide-nonmatches mode preserve grid coordinates; never collapse periods into arbitrary positions.
- Placeholder `57–71` and `89–103` scroll/focus to series; accessible name explains they are not elements.
- Number of rendered real element cells is exactly 118 in unfiltered grid.
- Provide an equivalent table/list with columns for all currently visible properties.
- Keep DOM reading order coherent; implement keyboard navigation based on the displayed layout, not raw array index.
- Arrow keys move to nearest valid position in direction, Home/End to row boundary; document f-block transitions.
- Use a roving tabindex pattern only with appropriate semantic grid roles and tested screen-reader behavior; otherwise use ordinary buttons and list alternative.

## 15. Search and filtering
- Search accepts official name, symbol, atomic number and documented aliases (aluminium/aluminum, caesium/cesium, sulfur/sulphur).
- Trim whitespace, case-fold names, normalize Unicode without corrupting official symbol display.
- Rank exact atomic number or exact symbol first, exact names next, then prefix and substring matches.
- Query `C` should prefer carbon; `Co` should prefer cobalt rather than carbon and oxygen concatenation.
- Do not interpret an arbitrary query as an executable expression or HTML.
- Empty query restores full results; unknown query shows helpful empty state and clear button.
- Filter dimensions: family, group, period, block, reference phase, data availability, evidence status.
- Use OR inside a dimension and AND across dimensions; document this rule visibly.
- Preserve all matching elements when multiple family checkboxes are selected.
- Provide filter counts derived from actual records; never hardcode approximate counts.
- Filters can be changed independently of active selection; if selected item is filtered out, display a notice and clear-selection action.
- Reset filters clears search, filter groups and sort; reset all separately restores default workspace preferences.
- List sort options: atomic number, name, symbol and selected comparable scalar property.
- Unknown sort values appear last in both ascending and descending order.
- Use stable atomic-number tie-breaking; intervals require explicit lower/upper selection or are omitted from numeric sort.
- Search input responds immediately for 118 records; no external service is required.

## 16. Element inspector and detail page
- Default selection: carbon (Z=6), unless restored valid URL selection or explicit user preference.
- Inspector header contains atomic number, large symbol, name, family, group/period/block and favorite/compare actions.
- Desktop inspector width 320 px; avoid forcing every section into a narrow scroll trap.
- Inspector tabs: Overview, Atom, Physical, Chemical, Isotopes, History, Sources; unreleased tabs either omitted or labelled unavailable.
- Overview shows standard atomic weight, phase with condition, electron configuration and primary reference properties.
- Show a concise original description with citations; no generated fact presented as authoritative without review.
- Atom tab: shell schematic, shell counts, full configuration and subshell occupancy diagram.
- Physical tab: phase, density, transition temperatures, radius definitions, thermal/electrical properties and conditions.
- Chemical tab: electronegativity scale, ionization energy, electron affinity convention and oxidation states.
- Isotopes tab: summary of available nuclide dataset and link to detailed explorer when released.
- History tab: discovery date or range, discoverer attribution, name origin and selected uses with sources.
- Sources tab: property-by-property provenance, release metadata, uncertainty and original reference link.
- Every numeric row contains label, formatted value, unit and data status when not an ordinary evaluated value.
- Unknown values show `Not available` with reason where known; never use `0`, `—` without accessible explanation, or fabricated range.
- Predicted values receive an explicit text label and visual distinction.
- Deep detail page uses wider columns for full information; inspector and page share components and formatter logic.
- Previous/next element navigation uses atomic number, not filter order, unless labelled otherwise.
- Preserve selected detail tab when switching elements if the tab is supported; otherwise fall back to Overview.

## 17. Shell and electron configuration visualization
- Build an SVG shell schematic with center nucleus label and concentric rings only for occupied shells.
- Compute populations by grouping validated subshell occupancies by principal quantum number n.
- For the neutral atom, show Z protons and Z electrons; neutron count is unknown unless an isotope is selected.
- Do not fill the nucleus with a fabricated count of neutrons from rounded atomic weight.
- Place schematic electron markers evenly around each ring using deterministic angles.
- Use different visual markers for positive nucleus and electron dots; include labels and legend.
- Do not imply actual electron orbits; always display `Schematic shell model · not to scale`.
- Default animation off or very subtle explanatory motion; reduced-motion mode disables nonessential motion.
- Show numerical shell populations alongside the visualization (e.g., 2, 4 for carbon).
- Provide full configuration string and noble-gas shorthand derived only from validated configuration.
- Shorthand must expand to the same occupancy map as the full string; handle configuration exceptions.
- Subshell capacity s=2, p=6, d=10, f=14; orbital box counts are 1, 3, 5, 7 respectively.
- If showing occupancy arrows, distinguish simplified Hund-rule teaching diagram from source-measured state.
- Use actual source ordering or explicitly label chosen display ordering; do not rewrite data to fit a naive filling sequence.
- Unknown configurations show a meaningful unavailable state, not an empty atom that implies no electrons.
- SVG must have a text alternative; provide accessible occupancy table and copy action.

## 18. Property overlay engine
- Overlay modes: Families (default), Block, Reference state, Atomic weight (scalar only), Electronegativity, First ionization energy, Covalent radius, Density, Melting point and Boiling point.
- A property overlay is a visual mapping, not a new filter unless explicitly chosen.
- Build scale from comparable finite records in current domain; default domain is all eligible elements to preserve comparison stability.
- Optional `Scale to filtered results` changes domain only when user explicitly activates it.
- Use perceptually ordered sequential color scales for unsigned quantities and distinct categorical palettes for categories.
- Use a diverging scale only where a meaningful center exists, e.g., signed electron affinity convention.
- Unknown/unavailable values use neutral hatched tiles; predicted values use separate marker and optional inclusion toggle.
- Show minimum, maximum, units, scale type, coverage, excluded count and selected scope in legend.
- Default linear normalization t = (x − min) / (max − min), clamped to [0,1].
- Constant domain maps to t = 0.5 with a constant-value legend; no division by zero.
- Positive-only log normalization uses log(x) and excludes nonpositive inputs with explicit reason.
- Do not plot interval weights as point estimates silently; exclude or support explicitly chosen bound/interval rendering.
- Keep scale and legend stable when clicking a tile; do not recalculate because selection changes.
- Provide a clear color-blind-friendly option and an equivalent numeric list.
- Add optional property unit switch only for valid conversions; update legend, values and tooltips together.
- No arbitrary synthetic values to make color coverage look complete.

## 19. Comparison workspace
- Select 2–4 unique elements; allow one-element state with instruction to add another.
- Add by search, grid pin action or preset; duplicate selection focuses existing column rather than creating another.
- Preserve selected order; support move left/right and remove by accessible buttons.
- Suggested presets: Li/Na/K (group 1), F/Cl/Br/I (halogens), C/N/O/F (period 2), Fe/Cu/Al (materials).
- Show fixed left row labels and element columns in responsive locally scrolling comparison table.
- Sections: identity, classification, atomic structure, physical properties, chemical properties and provenance.
- Show units once in row labels where uniform; otherwise show units per cell.
- Compare only like definitions, scales, states and reference conditions; flag mismatches rather than rank them.
- Highlight min/max only for comparable finite values; ties share marking, with text and non-color indicators.
- For intervals, show full ranges and overlap explanation; avoid misleading rankings based on midpoint.
- Optional individual property bar chart uses zero baseline for ordinary nonnegative quantities.
- Do not aggregate heterogeneous values into a score or misleading radar chart by default.
- Show difference between two scalar values when comparable; ratio only with nonzero denominator and sensible ratio scale.
- Show sources for each compared field; expose predicted values and mismatched conditions.
- Export current comparison as CSV/JSON with dataset version, units and evidence status.
- On mobile use two visible columns with horizontal scroll and persistent row labels where feasible.

## 20. Periodic trends workspace
- Chart x-axis defaults to atomic number; y-axis is one selected property with unit.
- Allow scope All elements, period, group, family or current selection.
- For group mode, sort by period; for period mode, sort by atomic number/group according to documented layout.
- Default scatter plot; optional connected lines only within a clearly meaningful ordered series.
- Do not interpolate through missing points or imply continuous values for fractional atomic numbers.
- Use plot points with tooltips and linked element selection, keyboard data table alternative and textual chart summary.
- Hover on chart and hover on table may highlight same element without changing persistent selection.
- Click a plotted point to open element inspector or detail page.
- Controls: property, scope, scale, unit, predicted inclusion, reset chart and download data.
- Keep y-axis labels readable; avoid unsupported truncated-axis comparisons.
- Display actual data coverage and sample size for the selected series.
- Provide source-aware explanations for general trends and exceptions; do not state trends as universal laws.
- Example explanation: across a period, atomic radius often decreases, but definition and exceptions matter.
- Export chart SVG/PNG only if implementation actually works; always allow CSV of plotted values.
- Show meaningful empty state if no comparable points are available.

## 21. Atom builder (P3)
- Teach composition of atoms and ions with element selector, proton, neutron and electron counts.
- Z is always integer 1–118; changing proton count changes element identity.
- A = Z + N; charge in elementary charge units q = Z − E.
- Neutron count is nonnegative integer; electronic count is nonnegative integer.
- Use proposed teaching input caps N ≤ 200, E ≤ 128; these are UI bounds, not physical stability rules.
- Default neutral carbon-12 only if isotope source supports C-12; otherwise specify a labelled educational preset.
- Provide controls with number input, increment/decrement and optional slider; keyboard support required.
- When protons change, preserve N/E only in free-build mode; in neutral mode set E = Z explicitly.
- Neutral mode toggle updates E to Z; ion mode allows independent electron count.
- For exact matching nuclide, show source-backed identity; otherwise show `Not found in loaded nuclide dataset`.
- Never infer nuclear stability or existence merely from valid integer inputs.
- Only show electron configuration of ions if sourced or from a clearly scoped validated model; do not blindly remove electrons from neutral shorthand.
- Draw schematic nucleons only if meaningful at manageable counts; otherwise use summary counts and symbolic nucleus.
- Offer presets H-1, H-2, C-12, C-14, O-16, Na+ and Cl− with source/teaching labels as appropriate.
- Make reset return to preset and clear input errors; keep platform theme unchanged.
- Provide step-by-step explanation of proton count, mass number, electron count and charge.

## 22. Isotope explorer (P3)
- Dataset is a separate verified partition per element; do not ship invented full isotope coverage.
- Stable identity: atomic number Z, mass number A and isomer state where included.
- Store isotope atomic mass in u separately from A; natural isotopic abundance separately from stability status.
- Record abundance uncertainty, sample context and source; do not assume global uniform abundance.
- Represent half-life with explicit value, unit, uncertainty/bounds and stable/unknown status.
- Do not use zero or Infinity to represent stable in serialized data.
- Display nuclide labels such as carbon-12 and superscript mass number notation with accessible text.
- Table columns: nuclide, neutron count, atomic mass, abundance, half-life, evidence and source.
- Filter available data by stable, radioactive, unknown or source-supported categories; do not equate unknown with radioactive.
- Sort by A or known half-life with missing last; use safe unit normalization for extreme time values.
- Show abundance chart only for comparable abundance dataset; explain incomplete totals rather than renormalizing silently.
- Optional isotope band plots neutron number vs mass number; use readable legend and accessible list.
- For educational half-life visualization, use normalized fraction f(t)=2^(−t/T½), t≥0, T½>0; no physical quantities or handling advice.
- Display half-life plot as abstract expected fraction, not a prediction of individual atom decay.
- Link to original isotope data source; record dataset coverage and version.

## 23. Orbital visualization (P4)
- Default 2D orbital shape illustrations plus optional interactive 3D view.
- Hydrogenic model only for one-electron states with clearly documented assumptions; not actual multi-electron orbitals for all 118 elements.
- Supported initial states: 1s, 2s, 2p, 3s, 3p and 3d if model implementation is validated.
- Show n, l, m quantum numbers where applicable; distinguish real orbital basis shapes from complex eigenstate choices.
- Probability density is proportional to |ψ|²; phase color is not positive/negative probability.
- If using sample points, use a documented deterministic seeded sampling approach and verify symmetry/nodal behavior.
- Label spatial units/model normalization and isovalue threshold; do not present arbitrary scale as real measured size.
- Controls: orbital selector, rotate, zoom, reset camera, axes, phase colors, density/isosurface mode when implemented.
- Provide keyboard controls and reset; no gesture-only navigation.
- Use lazy-load WebGL implementation; dispose geometries, materials, textures and event listeners on unmount.
- Detect WebGL unavailable/context loss and show static SVG/2D diagram fallback.
- Do not auto-run expensive rendering in background or hidden tab; pause when offscreen.
- Document mathematical source, test model fixtures and provide limitations before release.

## 24. Formula and molar-mass tool (P4)
- Scope: parse conventional neutral formulas with element symbols, positive integer subscripts, nested parentheses and hydrate dot notation.
- Examples: H2O, CO2, Ca(OH)2, Al2(SO4)3 and CuSO4·5H2O.
- Treat element symbol case as chemically meaningful; `Co` is cobalt, `CO` is carbon plus oxygen.
- Reject unknown symbols, zero/negative subscripts, unmatched delimiters and unsupported charge notation with exact error position.
- Initial grammar: Formula = Segment (dot Segment)*; Segment = optional positive multiplier followed by one or more Terms; Term = Element or parenthesized Terms followed by optional positive count.
- Distinguish hydrate segment coefficient from isotope notation; isotope-specific formulas are deferred.
- Support Unicode subscript digits only via controlled normalization with preserved original error positions.
- Proposed caps: 256 input characters, nesting depth 12, maximum per-element count 1,000,000; reject overflow.
- Do not use eval, Function or HTML injection to parse chemical formulas.
- Output element counts, mass contribution, total approximate molar mass in g/mol and percentage contribution.
- For scalar weights use sourced values; for intervals report interval bounds or explicitly selected documented abridged values.
- If using conventional abridged weights, label the approximation and version; do not claim exact mass for all natural samples.
- Elements without standard weight require explicit sourced isotope selection or show calculation unavailable; never silently use representative mass number.
- Percentage contributions require a nonzero total and an unambiguous selected weight basis.
- Do not infer whether formula is a real compound, safe to handle or chemically stable from syntactic validity.

## 25. Learning and practice (P3)
- Practice modes: symbol→name, name→symbol, atomic number→element, family classification, group/period and shell counts.
- Difficulty presets: first 20 elements, selected period/group, all 118 and custom set.
- Use only validated question records; exclude missing properties from property questions.
- Generate distractors from same question type; avoid ambiguous aliases and duplicate options.
- Accept case-insensitive typed names; chemical symbol answers use clear case policy and feedback.
- Show immediate correct/incorrect feedback with explanation and element detail link.
- Do not auto-advance before feedback can be read; provide Next button and accessible announcement.
- Track correct, incorrect and skipped counts separately; accuracy denominator is attempted questions.
- Show summary with missed items, retry missed and restart controls.
- Persist optional local progress only with clear reset and export options.
- No account, leaderboard, fabricated popularity statistics or third-party tracking.
- Use seeded shuffle for test repeatability; allow fresh random seed for normal sessions.
- Optional timer off by default; no penalty for accessible slower interaction.

## 26. History, applications and spectra (P4)
- Timeline records may have exact year, range, antiquity or unknown date.
- Distinguish discovery, isolation, naming and official recognition where relevant.
- Attribute multiple contributors and disputes with neutral sourced descriptions.
- Use a chronological list alternative to graphical timeline.
- Element use cards contain concise original explanations, no hazardous handling instructions.
- Photos are optional; asset manifest must contain creator, URL, licence, required attribution and transformation rights.
- Spectra route shows sourced line wavelengths for specified atom/ion and conditions when available.
- Use visible-spectrum colors only for appropriate wavelength range; nonvisible lines require labelled markers.
- Do not imply line intensity is comparable across incompatible source units or experimental conditions.
- Show line list with wavelength units, ionization stage, transition metadata and source.
- Missing spectra produce an unavailable state; not a decorative fabricated spectrum.

## 27. State, URL and persistence contracts
- Workspace state includes selectedZ, view, overlay, filters, sort, compareZs, unitPrefs and activeDetailTab.
- Default explorer state: table, family overlay, no filters, atomic-number ascending, selected carbon, empty comparison.
- Shareable query examples: `?z=6&view=table&overlay=family` and compare `?elements=6,7,8`.
- Validate all query keys against finite allowlists and known Z values; ignore unsupported keys safely.
- Reject malformed or oversized parameter lists; compare selection is unique and capped at four.
- Use replace for transient search/filter changes when appropriate; push for meaningful navigation.
- Never write unbounded URL state, entire datasets or private imported content into query parameters.
- Store versioned local settings under module namespace, e.g. `openlab.ol01.preferences.v1`.
- Store favorites using atomic numbers; do not store duplicate element records.
- Restore from valid URL first, then intentional preferences, then defaults; document precedence.
- Gracefully handle unavailable storage, corrupt JSON, quota and migration failures.
- Provide reset module workspace, clear module data and platform-wide reset as distinct actions.
- Export user preferences only on request; do not automatically upload or synchronize.

## 28. Import, export and sharing
- Core element data is read-only to ordinary users; user files cannot overwrite trusted reference records.
- Support exporting filtered list, comparison and trend dataset as UTF-8 CSV and versioned JSON.
- CSV escapes quotes, commas, newlines and spreadsheet-formula injection risks in text fields.
- Export includes units, conditions where known, evidence, source IDs and dataset version; include attribution metadata in JSON.
- Do not export a simple point estimate in place of an interval without explicit choice.
- File names include tool and safe dataset version, not user-provided raw paths.
- Use Blob/object URL and revoke URL after use; provide copy text fallback when download blocked.
- Optional image export uses real rendered SVG/Canvas and includes model label and attribution when necessary.
- Validate imported workspace JSON size (proposed ≤ 1 MiB), schema version, known element IDs and field allowlists.
- Imported content treated as untrusted; reject scripts/HTML and prototype-pollution keys.
- Sharing copies canonical URL; report actual copy success/failure with accessible feedback.
- Never claim an exported file contains data that was excluded or unavailable.

## 29. Proposed code organization
```text
apps/web/src/modules/periodic-table/
├── module.ts
├── routes.tsx
├── pages/
│   ├── PeriodicTableOverviewPage.tsx
│   ├── ExplorerPage.tsx
│   ├── ElementDetailPage.tsx
│   ├── ComparePage.tsx
│   ├── TrendsPage.tsx
│   ├── AtomBuilderPage.tsx
│   ├── IsotopesPage.tsx
│   ├── PracticePage.tsx
│   ├── OrbitalsPage.tsx
│   ├── FormulaPage.tsx
│   ├── SpectraPage.tsx
│   ├── HistoryPage.tsx
│   └── SourcesPage.tsx
├── components/
│   ├── explorer/
│   │   ├── PeriodicGrid.tsx
│   │   ├── ElementTile.tsx
│   │   ├── SeriesPlaceholder.tsx
│   │   ├── ElementList.tsx
│   │   ├── ExplorerToolbar.tsx
│   │   ├── ElementSearch.tsx
│   │   ├── FilterPanel.tsx
│   │   └── OverlayLegend.tsx
│   ├── details/
│   │   ├── ElementInspector.tsx
│   │   ├── ElementIdentity.tsx
│   │   ├── PropertyTable.tsx
│   │   ├── QuantityValue.tsx
│   │   └── ProvenancePanel.tsx
│   ├── atomic/
│   │   ├── ShellDiagram.tsx
│   │   ├── ConfigurationText.tsx
│   │   ├── OccupancyDiagram.tsx
│   │   └── AtomControls.tsx
│   ├── compare/
│   │   ├── ComparePicker.tsx
│   │   ├── CompareTable.tsx
│   │   └── ComparisonChart.tsx
│   ├── trends/
│   │   ├── TrendControls.tsx
│   │   └── TrendPlot.tsx
│   ├── isotopes/
│   │   ├── NuclideTable.tsx
│   │   └── AbundanceChart.tsx
│   └── practice/
│       ├── QuestionCard.tsx
│       └── PracticeSummary.tsx
├── domain/
│   ├── types.ts
│   ├── propertyRegistry.ts
│   ├── layout.ts
│   ├── search.ts
│   ├── filters.ts
│   ├── scales.ts
│   ├── quantities.ts
│   ├── configurations.ts
│   ├── atoms.ts
│   ├── comparison.ts
│   ├── nuclides.ts
│   ├── formulaParser.ts
│   └── quiz.ts
├── data/
│   ├── loader.ts
│   ├── elements.core.json
│   ├── sources.json
│   ├── classifications.json
│   └── release.json
├── state/
│   ├── explorerReducer.ts
│   ├── urlState.ts
│   └── preferences.ts
├── hooks/
│   ├── useExplorerState.ts
│   └── useElementData.ts
├── workers/
│   └── orbital.worker.ts
├── styles/
│   └── periodicTokens.css
└── tests/
    ├── fixtures/
    ├── dataset.test.ts
    ├── search.test.ts
    ├── quantities.test.ts
    ├── configurations.test.ts
    ├── scales.test.ts
    ├── formulaParser.test.ts
    └── explorer.test.tsx
```
- Create only files needed for implemented stages; do not create empty stubs to simulate completeness.
- Colocate `Component.module.css` beside each styled component.
- Pages orchestrate; domain modules contain logic; data loaders handle loading/validation; components render and dispatch events.
- Shared UI imports flow from module to platform shared; shared must not import OL-01 internals.
- Avoid barrel imports that accidentally pull optional WebGL and isotope modules into core chunk.
- Keep dependencies acyclic and interfaces documented; test pure functions independently.

## 30. Accessibility and interaction states
- Every control has visible label or accessible name, discernible focus and correct native semantics.
- Use logical landmark structure, skip link and proper heading order.
- Provide visual and accessible names for each tile including symbol, name, atomic number and current metric if present.
- Tab controls follow tested keyboard pattern; panel content labelled by tab; no inaccessible custom ARIA imitation.
- Dialogs trap focus only while open, close on Escape unless legitimate blocking operation, and restore focus to opener.
- Tooltips never contain essential information unavailable elsewhere; work on keyboard and touch alternatives.
- Filter changes announce result count politely without announcing all 118 tiles every keystroke.
- Errors are linked to input descriptions; do not rely solely on red borders.
- Chart alternatives include data table and descriptive summary; SVG labels distinguish colors and patterns.
- WCAG 2.2 AA target: normal text contrast ≥4.5:1, large text ≥3:1, meaningful nontext controls ≥3:1 where applicable.
- Verify category tile text and focus rings in both themes, every overlay scale and selected/dimmed state.
- Support reduced motion, keyboard navigation, zoom/reflow and 44 px touch controls where feasible.
- Initial loading shows reserved layout, meaningful status and no fake metrics.
- Data error shows retry, source/version details when available, and return to lab.
- Partial dataset error preserves available identity data and marks missing sections unavailable.
- Empty search state offers clear filters; no blank panel without explanation.
- Button disabled state explains why when relevant; avoid disabled controls for unreleased tools that look functional.

## 31. Performance, security and offline behavior
- Proposed core route JS budget: ≤200 KiB gzip incremental over shared shell; measure production build and justify exceptions.
- Proposed core dataset budget: ≤150 KiB gzip; split optional content instead of dropping provenance.
- Target interaction update under 100 ms on representative low-power device for search, filter and tile select; report hardware and measurement method.
- Avoid per-tile network calls, oversized photos, animated backgrounds and unnecessary rerenders.
- Memoize derived datasets only where useful; measure before optimization.
- Lazy-load advanced charting, WebGL, quizzes and isotope content; show useful loading states.
- Cap expensive computations, worker messages and import size; cancel obsolete operations.
- Use text rendering for dataset/editorial content; avoid dangerouslySetInnerHTML and untrusted URL schemes.
- No runtime secrets, external analytics or default remote requests; external source links are user-initiated.
- Validate data in build pipeline and boundary loaders; never trust imported object prototypes.
- Core tools work without a backend after assets load; offline reload requires an explicitly implemented and tested cache strategy.
- PWA/service worker only with platform approval; cache versioned assets and provide update/recovery behavior.
- If optional assets not cached, show scoped offline unavailable state instead of failing the entire lab.

## 32. Scientific and functional test fixtures
| ID | Scenario | Expected |
|---|---|---|
| D01 | Core identities | 118 unique Z values, contiguous 1–118 |
| D02 | Boundary identities | H=1, He=2, Og=118 |
| D03 | Key identities | C=6, O=8, Fe=26, Au=79 |
| D04 | Coordinates | No overlapping real tiles; correct series counts |
| D05 | Group convention | He group 18 and s-block convention documented |
| D06 | Duplicate record | Validation fails |
| D07 | Missing source ID | Validation fails for required provenance |
| D08 | Unknown property | Null and unknown label, never zero |
| D09 | Predicted value | Explicit evidence marking |
| D10 | Weight interval | Both bounds preserved, no hidden midpoint |
| D11 | No standard weight | Representative isotope mass number separate |
| S01 | Search `He` | Helium first |
| S02 | Search `8` | Oxygen first |
| S03 | Search ` aluminum ` | Aluminium alias resolves |
| S04 | Search `Co` | Cobalt first |
| S05 | Unknown query | Empty state, clear action |
| F01 | Family OR + period AND | Correct intersection/union |
| F02 | Clear filters | Restores full table |
| F03 | Missing numeric sort | Last in both directions |
| Q01 | 273.15 K | 0 °C, 32 °F |
| Q02 | 1 g/cm³ | 1000 kg/m³ |
| Q03 | 1 eV/particle | Approx 96.485 kJ/mol within 0.001 |
| Q04 | Incompatible radius types | Comparison blocked/flagged |
| Q05 | Different phase conditions | Comparison flagged |
| H01 | Scale min/max | Normalizes endpoints 0 and 1 |
| H02 | Constant scale | All mapped to 0.5, no NaN |
| H03 | Null and predicted | Excluded/marked according to controls |
| H04 | Log with zero | Reject/exclude explicitly |
| A01 | Neutral carbon | 6 protons, 6 electrons, shells 2/4 |
| A02 | Neutral oxygen | 8 electrons, shells 2/6 |
| A03 | Sodium neutral | 11 electrons, shells 2/8/1 |
| A04 | Chromium source fixture | [Ar] 3d5 4s1 occupancy, not naive filling |
| A05 | Copper source fixture | [Ar] 3d10 4s1 occupancy |
| A06 | C-12 composition | Z=6, N=6, A=12 |
| A07 | Na+ count | Z=11, E=10, q=+1 |
| A08 | Cl− count | Z=17, E=18, q=−1 |
| A09 | Unverified nuclide | Not found; no invented stability |
| I01 | Abstract half-life at t=0 | Fraction 1 |
| I02 | t=T½ | Fraction 0.5 |
| I03 | t=2T½ | Fraction 0.25 |
| I04 | Half-life ≤0 | Validation error |
| C01 | Compare duplicate | No duplicate column |
| C02 | Add fifth element | Clear cap explanation |
| C03 | Remove element | Remaining order preserved |
| C04 | Zero denominator | Ratio unavailable |
| M01 | H2O count | H=2, O=1 |
| M02 | Ca(OH)2 count | Ca=1, O=2, H=2 |
| M03 | Al2(SO4)3 count | Al=2, S=3, O=12 |
| M04 | CuSO4·5H2O | Cu=1, S=1, O=9, H=10 |
| M05 | Co versus CO | Distinct valid compositions |
| M06 | H0, Xx2, unmatched bracket | Reject with error position |
| M07 | Deep nesting/huge count | Reject before overflow |
| M08 | No-weight element | Require sourced isotope or unavailable |
| U01 | Invalid query Z=999 | Safe default, no crash |
| U02 | Corrupt local settings | Defaults, optional recovery message |
| U03 | Storage denied | Core still works |
| U04 | Copy/export | Actual data and provenance included |
| U05 | CSV malicious text | Formula injection mitigated |
| E01 | Direct deep link | Correct page after reload on static host |
| E02 | Back from detail | Prior grid position restored |
| E03 | Theme switch | State preserved |
| E04 | Keyboard only | All P1–P2 workflows usable |
| E05 | 320/390/768/1440/1920 | No unintended body overflow |
| E06 | 200/400% zoom | Required reflow and readable alternative |
| E07 | Reduced motion | Nonessential animations disabled |
| E08 | WebGL absent | Fallback view, no crash (P4) |
| E09 | Offline cached route | Works only if supported cache tested |
| E10 | Missing optional data | Scoped unavailable state |
- All expected numbers above are teaching fixtures; verify production source records independently.
- Use tolerances for floating-point conversions; compare integer compositions exactly.
- Run Vitest pure unit tests, React Testing Library component tests and Playwright end-to-end tests.
- Record automated accessibility findings and manual keyboard/screen-reader testing separately.
- Do not report tests as passed until executed; distinguish failed, skipped and not tested.

## 33. Execution handoff — staged implementation
- Step 1: inspect repository, shared architecture, design tokens, existing dependencies and route registry.
- Step 2: produce a brief implementation plan with file ownership, stage boundaries, unresolved sources and dependency changes.
- Step 3: verify authoritative dataset rights; obtain permitted snapshots; implement normalization and identity/provenance validation.
- Step 4: integrate module registration, overview and explorer route; use real data and meaningful loading/error states.
- Step 5: implement grid, responsive list, search/filter and keyboard navigation; verify 118 positions.
- Step 6: implement inspector/detail routes, properties, shell diagram, source panel and persistence.
- Step 7: implement overlays, legend, comparison, trends and exports; run P2 scientific and interaction tests.
- Step 8: verify static-host deployment, responsive layouts, performance, contrast, accessibility and documentation.
- Step 9: implement P3 modules independently after their data/logic gate passes; P4 only after explicit scope approval.
- Step 10: update registry readiness, changelog, source manifest, release notes and remaining known gaps.
- If using two coding agents, agent A owns `domain/`, `data/`, `scripts/` and domain tests; agent B owns `pages/`, `components/`, `styles/` and UI tests.
- Agree TypeScript interfaces first; only a designated integration owner edits module registration, routes and shared configuration.
- Do not run two agents against the same files; use separate branches/worktrees and review changes before merge.
- Keep each change reviewable and avoid unrelated refactors or silent platform dependency installation.
- If source rights cannot be verified, report blocker and ship only the permitted subset with honest coverage, never fabricated facts.

## 34. Final deliverables and release gate
- Deliver runnable source code integrated into existing `apps/web`; no separate backend or hidden hosted dependency.
- Deliver dataset import/validation scripts, source manifest, coverage report and attribution notices.
- Deliver concise README with install, run, build, test, deployment and data update commands.
- Deliver implemented tool list, routes, examples, state contracts and known limitations.
- Deliver actual test results, build output metrics, responsive screenshots and accessibility review.
- Deliver module-specific changelog, deferred backlog and open scientific questions.
- P1 gate: verified identities, correct grid, search/list/detail, shell diagrams, source transparency and accessible mobile workflow.
- P2 gate: validated overlay scales, comparable properties, comparisons, charts, exports and scientific test fixtures.
- P3 gate: sourced isotope/configuration data or explicitly unavailable views, validated builder and practice rules.
- P4 gate: reviewed model equations, asset/data licensing, performance and fallback behavior.
- Report `PASS`, `FAIL` or `NOT TESTED` separately for data accuracy, functional tests, accessibility, responsive UI, performance and offline claims.
- No fake placeholder UI, dead buttons, invented results, mock charts or claims of deployment in final release.
- In final coding-agent response summarize what was changed, actual tests run, source decisions, unresolved issues and next implementation step.

## 35. Owner decisions and current status
- This is an expanded proposal replacing the previous draft OL-01 note, not a claim that application code exists.
- P0–P2 is proposed initial release scope; P3–P4 are staged expansion, not mandatory first build.
- Dimensions, category hues, default carbon selection, caps and performance budgets are proposed defaults.
- Source landing pages were checked on 2026-11-27; no complete dataset was downloaded, validated or licensed for redistribution in this specification task.
- Exact library versions, group-3 presentation convention details, isotope dataset and optional orbital method require implementation-time review.
- Visual references are illustrative only; all scientific labels and values in generated images must be checked against the verified data, never copied as a dataset.
- The owner can approve, remove or postpone any feature while preserving existing module ID and shared platform contracts.
- Next practical implementation: P0 data pipeline and P1 explorer, followed by a testable P2 release.
