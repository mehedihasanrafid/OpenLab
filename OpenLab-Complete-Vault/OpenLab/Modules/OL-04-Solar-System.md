# OL-04 — 3D Solar System & Astronomy Explorer

**Status:** Detailed proposed implementation prompt; not implemented or scientifically validated.
**Parent:** [[../OpenLab]] · [[../Architecture/Platform-Architecture]] · [[../Architecture/Shared-UI-UX-Design-System]]
**Route:** `/labs/solar-system`
**Baseline:** 2026-11-27

## 01 — Role and execution contract

You are the lead frontend engineer, scientific visualization engineer and UX designer for OpenLab OL-04. Implement an educational astronomy laboratory, not a decorative landing page. Read the platform architecture and UI design system before editing. Work in stages, preserve existing modules and use the following specification as the proposed scope. Where a library, dataset, licence, assumption or scientific model is unverified, document the blocker rather than fabricate a result.

- Use React, TypeScript and Vite within `apps/web`.
- Keep route coordinators thin and use feature-first named components.
- Default to CSS Modules and shared CSS variables; no silent token overrides.
- Use native HTML for controls, SVG for 2D and Three.js or React Three Fiber for optional 3D.
- Choose one 3D integration strategy after inspecting the repository and compatibility.
- Do not add backend services, accounts, payment systems or runtime AI dependencies.
- All core numeric operations must work with bundled data and no external calls.
- Use the platform's module registry, tool discovery, error boundaries and preferences.
- Distinguish static caching from actual offline availability; test offline claims.
- Do not imply real-time observational accuracy from educational models.
- Do not generate fictional values for real celestial objects.
- Record tested, not tested and blocked separately in the final handoff.
- Keep the module useful without GPU acceleration.

## 02 — Product goals and non-goals

- Provide a beautiful interactive environment to learn astronomy.
- Support casual exploration, classroom demonstration and numerical experimentation.
- Teach relationships among orbital period, radius, gravity, mass and motion.
- Offer accessible comparisons rather than requiring users to interpret a 3D scene.
- Let users save reproducible scenarios and generate educational prompts for AI.
- Provide concise explanations and optional deeper mathematical derivations.
- Expose units and model limitations near each result, not only in an about page.
- Non-goal: certified navigation, flight planning, precise eclipse prediction or telescope pointing.
- Non-goal: full relativistic, N-body or atmospheric spacecraft simulation in the initial release.
- Non-goal: unbounded rendering of millions of actual catalog objects.
- Non-goal: live telemetry, live NASA feeds or automatic external uploads.
- Non-goal: the separate full universe/star/galaxy module unless approved later.

## 03 — Users and journeys

- Visitor: open explorer, select Saturn, inspect rings, read facts, return to system view.
- Student: compare Earth and Mars, adjust mass and compute model surface weight.
- Teacher: select an orbit preset, pause, step through equal-area intervals, export a lesson.
- Curious user: change date, see the approximate configuration and understand uncertainty.
- Mobile visitor: explore accessible 2D map and body cards without loading WebGL.
- Maker: build an imaginary planetary system with custom parameters and export its assumptions.
- Accessibility user: navigate body list, select object, inspect equivalent textual output.
- Returning visitor: restore saved preferences without silently restarting a running simulation.
- Developer: add a new body by validating data and assets rather than modifying core components.

## 04 — Scope, release gates and routes

Base route `/labs/solar-system`; children use the platform routing conventions.

| ID | Route suffix | Workspace | Stage |
|---|---|---|---|
| SS-00 | index | Overview and tools | P0 |
| SS-01 | explorer | 3D/2D Solar System Explorer | P1 |
| SS-02 | bodies/:bodyId | Body encyclopedia | P1 |
| SS-03 | compare | Planet Comparison | P1 |
| SS-04 | scale | Scale Explorer | P1 |
| SS-05 | time-machine | Approximate position explorer | P2 |
| SS-06 | orbital-mechanics | Kepler and orbit sandbox | P2 |
| SS-07 | moons | Moon Explorer | P3 |
| SS-08 | eclipses | Eclipse Laboratory | P3 |
| SS-09 | gravity | Gravity Laboratory | P2 |
| SS-10 | transfers | Space Travel Planner | P4 |
| SS-11 | missions | Mission encyclopedia | P4 |
| SS-12 | studio | Astronomy Studio | P3 |
| SS-13 | sources | Data, models, credits | P0 |

P0 = data and architecture; P1 = first release; P2 = validated numerical extension; P3 = richer simulations and local projects; P4 = educational advanced backlog. Do not show P2–P4 as working if not implemented. P1 must be fully usable without optional advanced tools.

## 05 — Celestial body coverage

| Body | Classification | Stage | Primary content |
|---|---|---|---|
| Sun | Star | P1 | Solar radius, mass, luminosity, photosphere |
| Mercury | Terrestrial planet | P1 | Craters, eccentricity, rotation and orbital period |
| Venus | Terrestrial planet | P1 | Dense atmosphere, retrograde rotation |
| Earth | Terrestrial planet | P1 | Oceans, atmosphere, axial tilt, Moon link |
| Mars | Terrestrial planet | P1 | Surface, atmosphere, seasons |
| Jupiter | Gas giant | P1 | Atmosphere, cloud bands, giant storms |
| Saturn | Gas giant | P1 | Ring system, atmosphere |
| Uranus | Ice giant | P1 | Extreme axial tilt, rings |
| Neptune | Ice giant | P1 | Atmosphere, outer planet orbit |
| Moon | Natural satellite | P3 | Phases, synchronous rotation, orbit |
| Phobos, Deimos | Natural satellites | P3 | Mars local view |
| Io, Europa, Ganymede, Callisto | Natural satellites | P3 | Jupiter local view |
| Titan, Enceladus, Rhea, Iapetus | Natural satellites | P3 | Saturn local view |
| Miranda, Ariel, Umbriel, Titania, Oberon | Natural satellites | P3 | Uranus local view |
| Triton | Natural satellite | P3 | Neptune local view, retrograde orbit |
| Ceres, Pluto, Haumea, Makemake, Eris | Dwarf planets | P3/P4 | Separate documented classifications and sources |
| Charon | Natural satellite | P4 | Pluto system; barycenter distinction |
| Asteroid belt | Population | P4 | Procedural illustration, not observed object positions |
| Kuiper belt | Population | P4 | Illustrative density and range |
| Selected comets | Small bodies | P4 | Source-specific orbit and validity |

Do not describe the listed satellites as an exhaustive census. Do not add unsourced moon counts; counts change with discoveries and classification. The Sun is not a planet. Distinguish planet radius definitions and avoid mixing equatorial with mean radii without labels. Dwarf planets must not be presented as members of the eight major planets.

## 06 — Scientific source and asset policy

Reference sources reviewed for relevance, not yet downloaded as a dataset:

- JPL approximate planetary positions: https://ssd.jpl.nasa.gov/planets/approx_pos.html
- JPL planetary orbits and ephemerides: https://ssd.jpl.nasa.gov/planets/orbits.html
- JPL Horizons manual: https://ssd.jpl.nasa.gov/horizons/manual.html
- JPL orbits and satellite element references: https://ssd.jpl.nasa.gov/orbits.html
- NASA solar system overview: https://science.nasa.gov/solar-system/ (candidate property reference; verify exact page and field).
- NASA media usage guidance: https://www.nasa.gov/nasa-brand-center/images-and-media/
- Candidate planet property tables: locate the NASA/NSSDC planetary fact sheets and verify current availability before use.
- Candidate mission data: mission-specific NASA/ESA official pages; verify dates and media rights per record.
- Use the IAU definitions where classification or naming needs an authoritative basis; locate and record the exact resolution or reference.
- Verify the right to redistribute textures, illustrations, fonts, icons and numerical datasets.
- Never treat a NASA logo, JPL partner image or third-party texture as automatically reusable.
- Record per-asset source URL, creator, attribution, licence, retrieval date and modifications.
- Prefer original procedural textures when asset rights are uncertain; label them illustrative.
- Keep scientific provenance visible in inspector and export, with a source details route.
- Keep dataset version, import script, raw input checksum and normalized output checksum in a manifest.
- Scientific facts may need different sources and conditions; retain per-property references.
- For missing data, use null plus reason; never encode missing as zero.
- Do not fetch data from arbitrary URLs supplied by an imported file.
- Bundle a minimal verified dataset for P1; load optional textures and advanced records lazily.

## 07 — Data contracts and units

Define `BodyId`, `SourceId`, `AssetId`, `ModelId`, `FrameId` as validated stable strings.

```ts
interface SourceRecord {
  id: string;
  title: string;
  organization: string;
  url: string;
  retrievedAt: string;
  datasetVersion?: string;
  licenceStatus: 'verified' | 'pending' | 'restricted';
  attribution?: string;
  notes?: string;
}
interface Quantity {
  value: number | null;
  unit: string;
  sourceId: string;
  kind: 'measured' | 'estimated' | 'derived' | 'illustrative' | 'unavailable';
  uncertainty?: number;
  definition?: string;
  conditions?: string;
  reason?: string;
}
interface CelestialBody {
  id: string;
  name: string;
  type: 'star' | 'planet' | 'dwarf-planet' | 'moon' | 'small-body';
  parentId: string | null;
  meanRadius: Quantity;
  equatorialRadius?: Quantity;
  mass: Quantity;
  gravitationalParameter?: Quantity;
  surfaceGravity?: Quantity;
  rotationPeriod?: Quantity;
  orbitalPeriod?: Quantity;
  obliquity?: Quantity;
  semiMajorAxis?: Quantity;
  eccentricity?: Quantity;
  temperature?: Quantity;
  atmosphereSummary?: string;
  classificationSourceId: string;
  assetIds: string[];
  modelIds: string[];
}
interface OrbitElements {
  modelId: string;
  bodyId: string;
  centerId: string;
  frameId: string;
  timeScale: 'TDB' | 'TT' | 'illustrative';
  epochJD: number;
  validFromJD: number;
  validToJD: number;
  aAU: number;
  e: number;
  inclinationDeg: number;
  meanLongitudeDeg: number;
  longitudePerihelionDeg: number;
  longitudeAscendingNodeDeg: number;
  ratesPerCentury?: Record<string, number>;
  sourceId: string;
}
interface AssetRecord {
  id: string;
  bodyId?: string;
  path: string;
  creator: string;
  sourceId: string;
  licence: string;
  isIllustrative: boolean;
  projection?: string;
  modifications?: string;
}
```

- Use SI internally for mechanics: m, kg, s, rad, m/s and m/s².
- Convert AU to m with exact definition 149597870700 m.
- Use 86400 s per nominal day in simple interval calculations; real UTC leap seconds require separate handling.
- Convert degrees to radians explicitly before trigonometry; never infer from magnitude.
- Separate sidereal orbital period, synodic period and solar day.
- Represent signed rotation convention explicitly; avoid double-negating retrograde rotation with tilt.
- Preserve source precision and round only for display.
- Do not infer atmospheric temperature at an unspecified pressure or altitude.
- Label gas giant reference gravity and radius definition; avoid suggesting a solid surface.
- Validate finite values, unique IDs, positive radii/masses, valid ranges and parent graph cycles.
- Validate every source and asset ID; reject missing cross-references during build.
- Store pure numerical values separately from localized display strings.
- Provide scientific notation for extreme magnitudes and accessible plain-language labels.

## 08 — Model hierarchy and accuracy contract

| Model | Use | Prohibited claim |
|---|---|---|
| M0 circular coplanar | Initial orbit education | Actual sky positions |
| M1 analytic Kepler ellipse | Custom orbit lessons | Full gravitational interaction |
| M2 JPL approximate elements | Time Machine | High precision navigation or observed apparent coordinates |
| M3 imported sampled ephemeris | Optional later research comparison | Validity outside sampled interval |
| M4 local moon approximation | Parent-centric moon lessons | Exact historical moon alignment |
| M5 pedagogical eclipse geometry | Phases and shadow demonstration | Actual eclipse date or path forecast |

- Always show model label and active time/coordinate frame.
- Default P1 to clearly labeled illustrative orbit; do not show calendar dates as physical predictions in M0.
- M2 use documented JPL 1800–2050 table only within its published validity; expose actual dataset endpoints, do not extrapolate silently.
- JPL approximate Earth entry is the Earth-Moon barycenter where specified; label it rather than treating it as Earth geocenter.
- JPL Horizons is a verification/reference source, not a required runtime dependency.
- If using Horizons samples, match center, target, frame, units, time scale and geometric versus apparent corrections.
- Do not compare heliocentric ecliptic vectors directly to geocentric equatorial coordinates.
- Use TDB-compatible date conversion with documented accuracy before offering M2; UTC-to-TDB approximation must be labeled and bounded.
- No timezone ambiguity: user inputs include timezone or explicit UTC; render a labeled time standard.
- Store simulation date independently from wall-clock and render loop.
- Scientific result must not change when display scale or camera changes.
- Document source-specific nominal position errors and comparison test tolerances.
- Model uncertainty and floating-point tolerance are different; expose both where relevant.
- If calculation fails, stop or show unavailable, never replace with a plausible-looking fake location.

## 09 — Core computation: orbit engines

M0: `theta = theta0 + 2π * elapsedSeconds / periodSeconds`; x=a cos(theta), y=a sin(theta), z=0. Use a documented phase origin. This model is educational.

M1: inputs a > 0, 0 ≤ e < 1, valid positive gravitational parameter μ, epoch, mean anomaly and orientation. Start with e ≤ 0.95 for interactive custom orbit; reject unsupported conic types rather than miscompute.

- Mean motion n = sqrt(μ/a³).
- Mean anomaly M = normalize(M0 + n Δt).
- Solve Kepler's equation E − e sin(E) = M in radians.
- Newton iteration derivative 1 − e cos(E); use guarded initial guess.
- Converge residual ≤ 1e-12 rad with bounded iterations; use bisection fallback if needed.
- Orbital plane position x'=a(cos E − e), y'=a sqrt(1−e²) sin E.
- Distance r=a(1−e cos E).
- Periapsis q=a(1−e); apoapsis Q=a(1+e).
- Period P=2π sqrt(a³/μ).
- Speed v=sqrt(μ(2/r−1/a)); require nonnegative radicand within numerical tolerance.
- Rotate orbital plane via longitude ascending node Ω, inclination i and argument periapsis ω.
- Use a tested rotation matrix convention and an explicit conversion to renderer coordinates.
- Use geometric position, not apparent position, unless an advanced model explicitly implements observation effects.
- Render the central body at a focus of ellipse, not at its geometric center.
- Sample orbit paths uniformly in anomaly for geometry; equal-time samples for motion and time markers.
- Calculate swept area from eccentric anomaly difference; handle wrap-around consistently.
- Handle e=0 without undefined visual direction; choose documented zero-angle convention.
- Keep time calculations deterministic across pause, reverse, seeking and playback speed.

M2: follow JPL's published algorithm, including the six elements and rates, epoch J2000.0, centuries from J2000, angle conventions and coordinate rotation. Do not combine data from different table validity intervals. Keep the specific implementation and test fixtures in a dedicated adapter. Independent comparison fixtures required before enabling route.

## 10 — Time engine and reproducibility

- State: mode, epoch, offsetSeconds, speedSecondsPerRealSecond, playing, lastMonotonicTimestamp.
- Use performance.now for elapsed real time rather than frame count.
- Advance simulation once per tick, not once per planet.
- Pause when document becomes hidden; do not jump forward when returning.
- Default illustrative speed: 1 day per second; clearly label relative rate.
- Presets: paused, 1 hour/s, 1 day/s, 10 days/s, 100 days/s, 1 year/s (365.25 nominal days).
- Support reverse speed; numeric validation and mode-specific bounds.
- Step ±1 hour, ±1 day, ±30 days where valid; advanced steps include year selection.
- Date picker only on date-calibrated model; otherwise show elapsed time from arbitrary epoch.
- Include reset, go-to-now for M2 only, pause, play, reverse and step.
- Do not auto-run when reduced motion is enabled; use explicit play action.
- Stop at validity boundary and display reason; never silently wrap history.
- Clamp large frame deltas after device stalls; report skipped visual time if relevant.
- Use a fixed simulation clock snapshot for all bodies during a render frame.
- Provide shareable URL only for validated small settings, not large private project contents.
- Export scenario schema version, model version, dataset version, time standard and units.
- Reset confirmation for unsaved edits; no confirmation for ordinary camera reset.

## 11 — Visual scale and scene transformations

- Scientific vectors always in defined physical coordinates; visual positions derived separately.
- Mode A: cinematic compressed distances and exaggerated radii; label both distortions persistently.
- Mode B: linear distance view using one position factor; body markers are symbols, not physical radii.
- Mode C: relative radius comparison, center-to-center spacing arbitrary and labeled.
- Mode D: local system view with parent-relative linear distances and independent scale label.
- Mode E: true uniform scale demonstration with zoom and tiny/unresolvable bodies acknowledged.
- Use a monotonic compression mapping such as `f(r)=k*log1p(r/r0)` applied radially for mode A.
- Never calculate actual separation from compressed visual coordinates.
- A nonlinear mapping can distort orbit shapes; label this and offer linear geometry.
- Derive orbit trail and body location from identical transform to avoid detached planets.
- Provide scale legend and units where meaningful; omit false scale bars for nonuniform mapping.
- Compare using accurate sphere radii or equal-diameter diagrams, not area-distorted icons.
- Ring geometry respects parent axes and selected size convention; show illustrative flag when exaggerated.
- Use camera-relative positioning or local origin to reduce floating-point jitter.
- Clamp camera near/far planes dynamically; avoid clipping and depth fighting.
- Use minimum screen-space marker sizes without claiming they represent physical diameters.
- Crossfade selection or simply switch if reduced motion; avoid disorienting rapid zoom.

## 12 — Shared visual identity and layouts

Follow OpenLab tokens and the sharp technical workspace design, not a rounded game UI. Space scene remains dark even under light theme; surrounding controls follow the chosen theme. Provide a contrast-compliant high-contrast label mode.

| Region | Desktop target | Mobile behavior |
|---|---|---|
| Global header | 64 px | 56 px; condensed title |
| Tool navigation | 224 px, collapsible | Drawer or visible tool menu |
| Scene toolbar | 40–48 px | Horizontal wrap or overflow menu |
| Main scene | Remaining width; min height 480 px | 320–420 px target, allow full-screen |
| Inspector | 320 px; optional collapse | Stacked details or accessible sheet |
| Timeline | 64–88 px below scene | Wrapped play controls; date below |
| Status/source strip | 28–36 px | Wrap below visualization |
| Comparison workspace | Responsive split | Stacked cards and data table |

- Target 1440×900 desktop and 390×844 phone, also test 320 px reflow.
- Use shared 4–8 px corners, 4 px spacing increments and 44 px touch targets.
- Avoid permanent left and right sidebars below 1024 px; prioritize the scene.
- Text and labels remain legible over stars via opaque backgrounds or outlines.
- Avoid pure neon colors for long explanatory text.
- Use tabular numerals for measurements; use monospace for equations or vectors.
- Show selection using icon, label and outline, never color alone.
- Reserve category palette for classes, not arbitrary scientific values.
- Use separate sequential/diverging palettes for numerical overlays with explicit units.
- Use a visible loading status for expensive textures, with a working low-quality scene first.
- Hide unavailable tabs or mark planned with explanation; no inert buttons.
- Maintain scene focus when opening a panel; restore focus on closing.
- Canvas interaction must not hijack normal page scrolling on mobile.
- Provide visible keyboard shortcuts with an accessible shortcut help dialog.
- Use minimal motion outside the simulation itself.

## 13 — Screen SS-00: module overview

- Header: OL-04 title, one-sentence purpose, source status, favorites action.
- Hero: lightweight original illustration or lazy preview; do not start expensive WebGL automatically.
- Primary action: open explorer; secondary: compare planets.
- Tool catalog groups: Explore, Measure, Experiment, Create.
- Each card shows title, description, model/readiness, offline status and optional difficulty.
- Continue recent scenario only if it actually exists in local storage.
- Show educational example presets and model glossary.
- Data source links and changelog are visible and meaningful.
- Do not invent user counts, observatory statistics or content completion.

## 14 — Screen SS-01: explorer and scene controls

- Left: searchable hierarchical body list with filters for type and parent.
- Body selection via list, keyboard, scene raycast or URL body parameter.
- Main toolbar: view 3D/2D, scale mode, labels, paths, grid, quality, reset camera.
- Main canvas: Sun, eight planets, orbit trails and optional markers.
- Hover shows name and type only unless requested measurements are available.
- Click selects object; repeated click does not reset time.
- Focus action follows selected body; return to system overview restores camera preset.
- Camera: orbit, pan, zoom and preset top/ecliptic, oblique, side and local-body views.
- Keyboard alternative: arrow rotation, plus/minus zoom, reset, focus selected; only within focused region.
- Prevent accidental wheel capture when pointer is outside canvas.
- Add toggle for labels, trajectories and educational axes; all controls affect actual scene.
- Show Sun illumination with emissive Sun and scene directional/point light approximation.
- Planet materials and procedural textures are illustrative unless source calibration is documented.
- Use tilt and spin transform distinct from orbital orientation; avoid assuming spin is orbit rotation.
- Saturn rings orient with the body model; label opacity and size exaggeration.
- Inspector: body name, classification, image/mesh thumbnail, properties, model/source.
- Inspector actions: compare, inspect, focus, favorite, link to related tool.
- Timeline bottom: play/pause, reverse, rate, seek, step, reset; model label always visible.
- Status strip: active model, scale, frame, dataset version, quality and actual simulation time.
- Screenshot export captures scene only or annotated summary; no automatic upload.
- Empty search: actionable clear filters and accessible result count.
- On WebGL loss: offer retry and preserve state in 2D fallback.

## 15 — Screen SS-02: body encyclopedia

- Header with name, classification, parent, previous/next in chosen list order.
- Tabs: Overview, Physical, Orbit & Rotation, Atmosphere, Moons & Rings, Sources.
- Show only tabs with actual content; distinguish no known feature from missing data.
- Properties: mean radius, mass, density, gravity, rotation, orbit, eccentricity, obliquity.
- Explain each quantity using short tooltip plus optional expanded explanation.
- Rotation indicator respects retrograde convention and model limitations.
- Atmosphere composition as sourced chart only if components and percentages share conditions.
- Show qualitative summaries separately from quantitative measurements.
- Temperature ranges identify definition, conditions and source; no arbitrary average.
- Show named surface landmarks only with reviewed positions and asset coordinates.
- Optional axial-tilt and day/night diagrams with schematic labels.
- For gas/ice giants, explain reference pressure when provided; no fictitious surface terrain.
- Related missions link to actual reviewed records only.
- Export one-body fact sheet including units, dataset version and source URLs.
- Missing values display em dash plus reason, not zero or fabricated placeholder.

## 16 — Screen SS-03: comparison laboratory

- Compare two to four bodies; default Earth and Mars when data present.
- Search/add/remove/reorder without losing other tool state.
- Size mode: shared linear diameter scale; label radius definition.
- Mass and distance charts: optional logarithmic axis; clearly mark axis transformation.
- Gravity mode: same user-entered test mass applied to each body with model conditions.
- Orbital and rotational period comparisons distinguish definitions.
- Data table: rows for properties, columns for bodies, numeric alignment and source details.
- Ratio mode: select reference body; reject missing or zero denominator.
- Highlight max/min only among valid comparable records; ties explicitly shown.
- Do not compare temperatures or densities with mismatched definitions without warning.
- Offer chart data as accessible table and CSV export.
- Preserve comparison selection locally when possible; reset restores initial example.
- Use consistent colors by body identity with label and marker shape alternatives.

## 17 — Screen SS-04: scale explorer

- Toggle linear distance, relative size, compressed visualization, local system.
- Show scale ruler with units only for linear representations.
- User inputs model Sun diameter; compute other model diameters and mean orbital distances with same ratio.
- Use `modelLength = physicalLength * modelSunDiameter / physicalSunDiameter`.
- Permit model scale output in m, cm, mm and km with appropriate rounding.
- Example classroom preset: Sun represented by 1 m sphere; display planets' model distances and diameters.
- Explain why a single screen cannot clearly show both true orbital distances and true radii.
- Zoom into inner planets or outer planets without changing underlying measurements.
- Provide body separation and light-travel distance when source model supports it.
- Show one-way vacuum light time `distance / 299792458 m/s`, not actual signal propagation or round-trip unless explicitly selected.
- Add a printable scale-walk worksheet with sourced quantities and units.

## 18 — Screen SS-05: Time Machine (P2)

- Date input, timezone display, model validity range and approximate status.
- Presets for J2000 and selected dates with verified reference fixtures.
- Date-linked body positions use M2, not the circular model.
- Show heliocentric distances, selected pair geometric distance and optional longitude with frame.
- Show source-specific error information and current time conversion approximation.
- Compare two dates side by side without implying apparent sky observations.
- Provide timeline seek and calendar input; prohibit beyond-validity dates.
- Optional date range CSV sampled at a capped interval; no unbounded exports.
- Use worker when sampling many dates; cancellation and progress required.
- Show approximate positions unavailable if validated ephemeris package is absent.
- Do not advertise eclipse prediction or precise conjunction observations from this model.

## 19 — Screen SS-06: orbital mechanics lab (P2)

- Editable a, eccentricity, inclination, central mass/μ, epoch phase.
- Presets circular, moderate ellipse, eccentric ellipse and retrograde orientation if supported.
- Visualize focus, periapsis, apoapsis, velocity tangent and distance line.
- Equal-time wedges illustrate Kepler's second law; numerical areas provided.
- Period-versus-semi-major-axis chart uses constant central μ.
- Show speed, radius, period and energy per unit mass with units.
- Specific orbital energy ε = −μ/(2a) for a bound two-body ellipse.
- Allow pause, step, reset, parameter changes and compare two scenarios.
- Clearly state test particle assumption; no perturbations, drag or relativistic effects.
- Use linear geometry in quantitative view; do not apply cinematic distortion.
- Reject unsupported hyperbolic/parabolic settings or stage separately.
- Show a derivation panel and one known-answer example.

## 20 — Screen SS-07: moons and rings (P3)

- Choose parent body; focus on parent-relative coordinate system.
- Display curated satellite records, source and selected moon count, not total census.
- Orbit lines with relative distances and actual/illustrative labels.
- Tide-lock demonstration: rotation period equals orbital period in simple synchronous case.
- Earth's Moon phase diagram shows illuminated fraction `(1 − cos(phaseAngleConvention))/2` only when angle defined as elongation in a simplified coplanar model; prefer `(1+cos(i))/2` for phase angle i at Moon.
- Define phase geometry and observer orientation explicitly; test new/full/quarter cases.
- Do not promise accurate lunar phase dates without validated model.
- Rings: radial range and inclination if sourced; else schematic label.
- Provide body comparison and parent inspector link.
- Do not use planet-centric positions as heliocentric without explicit transform.

## 21 — Screen SS-08: eclipses and seasons (P3)

- Educational Sun–Earth–Moon geometry with exaggerated distances by default.
- Show shadow cones using schematic geometry and separate quantitative diagram where supported.
- Switch solar eclipse, lunar eclipse, moon phases and seasons demonstrations.
- Controls: orbital inclination, relative phase, axial tilt, viewpoint and time step.
- Explain why eclipses do not occur every lunar month.
- Distinguish penumbra, umbra and antumbra; label any simplified shadow boundaries.
- Use explicit observer location in conceptual view; no actual local event forecasts.
- Do not provide unsafe solar viewing advice; link official safety guidance if discussing observation.
- Seasons show tilt-driven illumination, not simplistic distance-only explanation.
- Provide accessible textual geometry state and high-contrast diagram.
- Export lesson image with schematic/model warning.

## 22 — Screen SS-09: gravity laboratory (P2)

- User enters mass, chooses body or custom mass/radius.
- Compute spherical gravity g=μ/r² or GM/r²; G source/version documented.
- Weight W=mg; mass is unchanged across bodies.
- Escape speed v=sqrt(2μ/r); circular orbital speed sqrt(μ/r).
- Accept altitude h ≥ 0; r=R+h; show center-to-object radius.
- Reject nonpositive R or μ, negative test mass and nonfinite values.
- If body surface undefined, label chosen reference radius and theoretical calculation.
- Compare weight in N and optionally kgf with correct definition and label.
- Plot gravity versus altitude with sensible axes and no singularity.
- Explain neglected rotation, oblateness, atmosphere and local geology.
- Save a calculation snapshot with input units and model limitations.

## 23 — Screen SS-10: space travel planner (P4)

- Educational Hohmann transfer between coplanar circular heliocentric orbits only.
- Choose two different positive orbital radii; allow custom μ.
- Transfer semi-major axis at=(r1+r2)/2.
- Half-period flight time t=π sqrt(at³/μ).
- Circular speeds vc1=sqrt(μ/r1), vc2=sqrt(μ/r2).
- Transfer endpoint speeds vt1=sqrt(μ(2/r1−1/at)), vt2=sqrt(μ(2/r2−1/at)).
- Idealized total Δv=|vt1−vc1|+|vc2−vt2|.
- Show signed burn direction, separately from total magnitude.
- Label not including launch, escape, capture, inclination, gravity assists or propulsion constraints.
- Reject equal radii or offer zero-transfer conceptual case with separate explanation.
- Show idealized departure phase only if derived and tested; no real launch windows.
- Include actual mission history as separate data, not calculated from toy transfer.
- Provide scenario diagram, assumptions and export, not engineering mission guidance.

## 24 — Screens SS-11 and SS-12: missions and studio

Mission encyclopedia:
- Curated mission record: name, agency, launch date, mission type, target, verified milestones, source.
- Distinguish completed, active and planned only from dated reviewed sources.
- No live mission status unless an explicitly sourced separate feature exists.
- Schematic trajectory optional; no fabricated exact path.
- Filter by destination and mission type; link official mission sources.

Astronomy Studio:
- Create named scenario with model choice, bodies, parameters, camera and timeline.
- Duplicate example or create custom two-body orbital system; custom bodies labeled fictional.
- Local save, rename, duplicate, delete with confirmation and export/import.
- Compare two scenarios and export assumptions, numerical results and source manifest.
- Build educational AI prompt from deterministic templates, not a runtime LLM.
- Prompt includes learning objective, audience, body/model parameters, source references, known limitations and desired deliverable.
- Offer prompts for lesson plan, orbit mathematics explanation, visualization development and scientific review.
- Never transmit user-entered project content automatically; copy/export only.
- Imported scenarios do not execute code, load remote textures or override core datasets.

## 25 — Component and folder architecture

Resolve names against the actual platform shell. Do not create a competing app root. Suggested feature tree:

```text
apps/web/src/modules/solar-system/
├── index.ts                      # Public module registration only
├── registry.ts                   # Tool metadata and lazy route imports
├── routes.tsx                    # Route composition and error boundaries
├── pages/
│   ├── OverviewPage.tsx
│   ├── ExplorerPage.tsx
│   ├── BodyDetailPage.tsx
│   ├── ComparePage.tsx
│   ├── ScalePage.tsx
│   ├── TimeMachinePage.tsx
│   ├── OrbitalMechanicsPage.tsx
│   ├── MoonsPage.tsx
│   ├── EclipsePage.tsx
│   ├── GravityPage.tsx
│   ├── TransferPage.tsx
│   ├── MissionsPage.tsx
│   ├── StudioPage.tsx
│   └── SourcesPage.tsx
├── components/
│   ├── BodyList.tsx
│   ├── BodyInspector.tsx
│   ├── PropertyTable.tsx
│   ├── ModelNotice.tsx
│   ├── TimeControls.tsx
│   ├── SceneToolbar.tsx
│   ├── ScaleLegend.tsx
│   ├── BodyComparison.tsx
│   ├── OrbitPlot.tsx
│   ├── ScenarioEditor.tsx
│   └── PromptPreview.tsx
├── features/
│   ├── scene3d/
│   │   ├── SolarScene.tsx
│   │   ├── PlanetMesh.tsx
│   │   ├── SunMesh.tsx
│   │   ├── OrbitTrail.tsx
│   │   ├── RingMesh.tsx
│   │   ├── SceneCamera.tsx
│   │   ├── BodyLabel.tsx
│   │   ├── SceneLights.tsx
│   │   ├── SceneFallback.tsx
│   │   └── useSceneResources.ts
│   ├── scene2d/
│   │   ├── SolarMap.tsx
│   │   ├── OrbitPath.tsx
│   │   └── BodyMarker.tsx
│   ├── comparison/
│   ├── time-machine/
│   ├── orbital-mechanics/
│   ├── moons/
│   ├── eclipses/
│   ├── gravity/
│   ├── transfers/
│   └── studio/
├── domain/
│   ├── types.ts
│   ├── units.ts
│   ├── vectors.ts
│   ├── time.ts
│   ├── circularOrbit.ts
│   ├── kepler.ts
│   ├── jplApprox.ts
│   ├── coordinateFrames.ts
│   ├── scaleMapping.ts
│   ├── gravity.ts
│   ├── transfer.ts
│   ├── illumination.ts
│   ├── validation.ts
│   └── scenarioSchema.ts
├── data/
│   ├── bodies.json
│   ├── sources.json
│   ├── assets.json
│   ├── orbit-elements.json
│   ├── missions.json
│   ├── presets.json
│   └── manifest.json
├── state/
│   ├── explorerReducer.ts
│   ├── useSimulationClock.ts
│   ├── useScenarioStorage.ts
│   └── preferences.ts
├── workers/
│   └── ephemeris.worker.ts
├── styles/
│   └── solarSystem.module.css
└── tests/
    ├── fixtures/
    ├── domain/
    ├── components/
    └── e2e/
```

- Implement only files required for current stage; do not create empty stubs for P4.
- Keep `domain` independent of React, browser storage and Three.js.
- Pass immutable typed results from computation engine into visualization adapters.
- Only scene3d imports WebGL-specific dependencies; keep overview and calculators independent.
- Reuse platform button, slider, select, numeric field, error state, modal and toolbar components.
- Keep data normalization tooling outside runtime, using reproducible import scripts.
- Use named exports and descriptive filenames; no mega component or global state dumping ground.
- Tests for domain functions colocate or follow established repository conventions.

## 26 — State, persistence, import and export

| State | Owner | Persistence |
|---|---|---|
| Selected body and route | Router / page state | Validated URL parameter |
| Camera transform | Scene adapter | Scenario optional |
| Playback and elapsed time | Simulation clock | Saved snapshot, paused on restore |
| Scale and quality | Explorer reducer | Local preferences |
| Comparison selection | Compare feature | Local preferences |
| User-created scenarios | Studio repository | IndexedDB |
| Theme and motion | Platform preferences | Shared settings |
| Raw scientific data | Dataset loader | Static build assets |

- Use a reducer for coordinated time/selection/scale state transitions.
- Render at most one clock instance per active workspace; dispose on route exit.
- Avoid React state updates per planet per frame; use refs/render loop for transient graphics.
- Store scenario version, timestamps, stable IDs and dataset/model versions.
- Export JSON with explicit schema; CSV with units in headers; Markdown for lesson/prompt.
- Validate all imported JSON fields, finite numbers, size and record count before commit.
- Initial import limit 2 MiB and 100 scenarios per file; report rejection with reason.
- Never silently merge custom and scientific bodies; namespace custom IDs.
- Handle storage unavailable/quota errors with in-memory session and export action.
- Do not store external API credentials or personal data in scene preferences.
- Revoke object URLs after exports; escape spreadsheet formula-leading text in CSV.
- Provide clear module data reset without deleting unrelated OpenLab data.

## 27 — Rendering performance, device adaptation and safety

- Lazy load 3D scene and textures only on request; catalog should not load GPU code.
- Start with procedural materials or low-resolution textures; upgrade on demand.
- Proposed low/medium/high quality texture maximum edge: 512/1024/2048 px, subject to actual GPU capability.
- Proposed pixel ratio cap 1/1.5/2; reduce dynamically if sustained frame performance is poor.
- Use sphere mesh LOD, shared geometry/materials and instanced illustrative belt particles.
- Default to no expensive postprocessing, bloom, realtime shadows or heavy volumetric effects.
- Target 30 FPS on modest integrated graphics at low quality, 60 FPS on capable devices; benchmark rather than claim.
- Target interactive controls under 100 ms for simple input changes; profile and record device/browser.
- Limit illustrative belt instances to 500/1500/5000 across quality tiers, initially disabled on low tier.
- Cap orbital curve samples per body to 128/256/512, configurable by tested needs.
- Stop animation when hidden and when paused unless interaction requires redraw.
- Keep GPU buffers bounded; dispose textures, geometry, materials, event listeners and animation callbacks.
- Test context loss and restore; offer 2D without losing selection/time.
- Worker jobs include IDs, progress, cancellation and input bounds; ignore stale results.
- Do not cache unlicensed textures, arbitrary files or external user URLs.
- Avoid HTML insertion from data descriptions; render text safely.
- Verify static hosting base path, route fallback and asset resolution.
- Use a reproducible build and record bundle sizes by route; optional astronomy pages must not increase initial catalog payload unnecessarily.

## 28 — Accessibility and interaction states

- Target WCAG 2.2 AA; test actual colors and every interactive path.
- Provide equivalent body list, scientific values and 2D diagram for 3D scene information.
- Never require canvas picking, precise dragging, hover or color discrimination alone.
- Provide keyboard pan, rotate, zoom, body selection, reset, playback and time-step controls.
- Provide button alternatives to gestures and pointer drag.
- Announce selection and explicit calculation results, not every animation frame.
- Use descriptive accessible names for icon-only buttons and a visible focus outline.
- Avoid keyboard traps in canvas or full-screen; Escape exits full-screen/modal.
- Respect reduced motion by pausing initial animation and disabling animated camera transitions.
- Avoid flashes, fast strobing stars and rapidly changing highlights.
- Support touch targets at least 44 px as platform design preference.
- Ensure numeric fields include unit labels, ranges, error messages and reset defaults.
- Charts provide summary, axis labels, table alternative and keyboard-accessible values.
- State handling: loading dataset, loading texture, ready, playing, paused, invalid input, unavailable data, failed GPU, storage denied, worker cancelled.
- Keep previous valid output identified as stale when edits are invalid; never silently present it as updated.
- Test keyboard-only, reduced motion, light/dark, 200% zoom and small viewport.

## 29 — Test matrix and known-answer fixtures

These are required tests to implement and execute, not results. Numerical tolerance is proposed for float64 computations unless source-specific uncertainty requires a different threshold. Use independently calculated or sourced reference fixtures rather than comparing a function with itself.

| ID | Test | Expected result |
|---|---|---|
| D01 | Bundle body records | Sun + eight unique planet IDs in P1 |
| D02 | Parent cycles | Reject cyclic parent relationship |
| D03 | Missing source ID | Build validation fails |
| D04 | Missing property | Explicit unavailable, not zero |
| D05 | Nonfinite mass | Reject data import |
| D06 | Negative radius | Reject data import |
| D07 | Duplicate stable IDs | Reject dataset |
| D08 | 1 AU conversion | 149597870700 m exactly |
| D09 | 180 degrees | π rad within 1e-12 |
| D10 | Zero elapsed circular position | x=a, y=0 with phase zero |
| D11 | Quarter period | x≈0, y≈a |
| D12 | Full period | Returns initial vector within 1e-10 relative |
| D13 | Negative elapsed | Reverse phase direction |
| D14 | M1 e=0, M=π/2 | E=π/2 |
| D15 | M1 e=0.5, M=0 | E=0, r=0.5a |
| D16 | M1 e=0.5, M=π | E=π, r=1.5a |
| D17 | M1 e=0.9, M=0.1 | Equation residual ≤1e-12 rad |
| D18 | e=1 or unsupported e | Explicit rejection |
| D19 | a=0 | Explicit rejection |
| D20 | μ=0 | Explicit rejection |
| D21 | a=1 m, μ=1 m³/s² | Period=2π s |
| D22 | a=1 m, e=0, μ=1 | Speed=1 m/s |
| D23 | a=2 m, e=0.5 | q=1 m, Q=3 m |
| D24 | Equal time orbital wedges | Areas equal within numerical tolerance |
| D25 | Zero rotation angles | Identity orbital rotation |
| D26 | 90 degree inclination | Expected z for known plane vector |
| D27 | Rotation preserves norm | Within 1e-12 relative |
| D28 | Gravity μ=100, r=10 | 1 m/s² |
| D29 | Weight m=5, g=1 | 5 N |
| D30 | Double radius | Gravity quartered |
| D31 | μ=100, r=10 | Escape speed sqrt(20) m/s |
| D32 | 299792458 m light path | 1 s in vacuum |
| D33 | Model Sun ratio 1/100 | Length output 1/100 of input |
| D34 | Compression mapping | Monotonic for positive r |
| D35 | Scale switch | Actual calculated separation unchanged |
| D36 | Hohmann r1=1, r2=3, μ=1 | at=2, t=π√8 |
| D37 | Reverse transfer endpoints | Swap endpoint speeds and signs appropriately |
| D38 | Unsupported equal radii | Defined zero case or actionable rejection |
| D39 | Phase angle 0 | Fully illuminated in specified convention |
| D40 | Phase angle π | Unilluminated in specified convention |
| D41 | Phase angle π/2 | Fraction 0.5 |
| D42 | JPL J2000 fixture | Match independently generated reference within documented model error |
| D43 | JPL validity start/middle/end | Matched-center/frame/time fixtures pass |
| D44 | Outside JPL range | Prevent result and explain |
| D45 | Earth barycenter data | Correct target label |
| D46 | Time scale conversion | Documented test cases and tolerance |
| U01 | Select Saturn | Inspector and highlight update |
| U02 | Filter list with no results | Clear-filter action appears |
| U03 | Pause | Simulation time stops |
| U04 | Reverse playback | Simulated time decreases |
| U05 | Frame drop | Clock follows documented delta policy |
| U06 | Tab hidden | No unwanted time jump on return |
| U07 | Reset camera | Clock and selected body unchanged |
| U08 | Reset scenario | Initial state restored |
| U09 | 2D/3D toggle | Selection and time preserved |
| U10 | WebGL unavailable | Working 2D view, no crash |
| U11 | WebGL context loss | Recover or fallback preserving state |
| U12 | Reduced motion | Starts paused, no animated camera flight |
| U13 | Keyboard-only exploration | All key operations possible |
| U14 | Mobile touch | No accidental page scroll trapping |
| U15 | Theme change | Controls and text remain readable |
| U16 | 320 px viewport | No inaccessible clipped controls |
| U17 | 200% zoom | Reflow or justified local diagram scroll |
| U18 | Compare missing property | Unavailable with reason |
| U19 | Invalid custom input | Error with no misleading output |
| U20 | Source detail action | Correct source record appears |
| U21 | Export CSV | Units and rows correct |
| U22 | Export scenario | Schema/version present |
| U23 | Import malformed JSON | No state mutation |
| U24 | Import oversized file | Actionable rejection |
| U25 | Storage denied | Session still works; export offered |
| U26 | Worker cancellation | No late stale result committed |
| U27 | Navigate away | Animation and GPU resources released |
| U28 | Date boundary | Playback stops and explanation appears |
| U29 | Offline core after caching | Actual offline test succeeds or claim withheld |
| U30 | Planned tool link | Clearly unavailable, not fake functional UI |
| U31 | Prompt builder | Exports correct assumptions and source metadata |
| U32 | Static deep link | Direct load works under selected deployment configuration |

## 30 — Reference image regeneration brief

Use an image generation model to produce a high-resolution 16:9 desktop concept of OpenLab OL-04, 1600×900 or larger. This is an interface reference only. Do not use image-rendered text, planet positions or values as data in the actual application.

- Header: OpenLab logo, OL-04 Solar System, Explorer, Compare, Time Machine, Orbit Lab, Moons, Studio.
- Left sidebar: 224 px with searchable body tree, Sun and eight planets, selected Saturn, small scale settings.
- Main scene: wide cinematic 3D view of the solar system, star field restrained, orbit trails thin, warm Sun, visible ringed Saturn; planet markers distinct and ordered plausibly.
- Show label `Illustrative view — sizes and distances exaggerated` directly on main scene.
- Right inspector: 320 px, selected Saturn portrait, categories, property labels, source link, focus and compare buttons; no invented scientific numbers.
- Bottom timeline: pause/play, reverse, elapsed time, speed preset and reset; use illustrative elapsed time rather than a specific real-world alignment date.
- Dark scientific palette: shared navy/charcoal, subtle borders, ice blue accents, natural planet colors.
- Sharp 4–8 px radii, professional dense layout, no giant decorative gradients or excessive glow.
- Secondary reference variant: Orbit Lab with an elliptical orbit, central focus, velocity vector, equal-area wedges and a period-vs-radius chart; schematic labels.
- Mobile variant: 390×844, scene first, collapsed body menu, time controls below, expandable inspector.
- Light theme variant: light surrounding panels while retaining dark astronomy scene.
- If any labels or planet graphics are incorrect, regenerate or correct implementation from verified data rather than copy the image.
- Store reference images under an optional `References/OL-04/` folder; no runtime dependency on them.

## 31 — AI implementation handoff and release gates

1. Inspect existing OpenLab repo and read shared architecture, design system and handoff before editing.
2. Return a concise implementation map: approved stage, owned files, missing dependencies, source plan and test strategy.
3. Acquire and normalize P1 data, validate provenance and redistribution rights; report missing records.
4. Build pure unit conversion, circular orbit, time and display scale functions with tests.
5. Implement 2D explorer, accessible body list, inspector, comparison and scale tool before GPU work.
6. Add lazy 3D scene, camera controls, texture policy, device adaptation and fallback.
7. Test initial release interactions, accessibility, static hosting and resource cleanup.
8. Only after P1 passes, implement Kepler solver, gravity tool and validated JPL approximate adapter.
9. Keep P3 and P4 separate; advanced models need their own sources, independent reference tests and review.
10. Do not install packages silently; provide dependency rationale and version/compatibility checks.
11. Do not modify another lab or global tokens without explicit scope approval.
12. Avoid claiming a test passed if it was not executed; record command, result and failing cases.
13. Produce README notes for dataset refresh and model validity; include known limitations in UI.
14. Final handoff: implemented routes, features, files, test results, measured bundle/performance, source/licence status, deferred work.

### Acceptance checklist

- [ ] Every published tool runs in the browser without a backend.
- [ ] All eight planets and Sun available with reviewed facts and labels.
- [ ] Scene and source quantities never conflate visual scale and physical scale.
- [ ] Model/validity warnings visible near results.
- [ ] All released controls functional; no fake output.
- [ ] 2D fallback and keyboard routes work.
- [ ] Domain tests pass against independent fixtures.
- [ ] Source/licence records complete for distributed data and assets.
- [ ] Performance and mobile tests executed on documented configurations.
- [ ] Import/export and local reset tested if released.
- [ ] M2 only available after ephemeris validation and time/frame review.
- [ ] No precision navigation, eclipse forecast or flight certification claim.

## 32 — Open decisions and status

- [ ] Confirm P1 versus P2 initial release scope.
- [ ] Select 3D dependency after inspecting package compatibility.
- [ ] Verify exact planetary property sources, dataset snapshots and asset rights.
- [ ] Define model uncertainty thresholds after independent Horizons fixture acquisition.
- [ ] Benchmark on integrated GPU and mobile before fixing budgets.
- [ ] Decide whether OL-16 universe/galaxy lab remains separate; not merged automatically.
- [ ] Review generated design reference and accessibility before implementation.

This document is a detailed proposed prompt, not an implementation. No astronomical dataset has been downloaded or validated, no code or tests executed, and no performance claims verified. Exact dependency versions remain intentionally unspecified. Preserve earlier files and update the master index only to reflect documentation progress.
