---
title: OL-02 — Universal Unit & Value Converter — Complete implementation prompt
module: OL-02
status: Detailed proposal; implementation not started
updated: 2026-11-27
---
# OpenLab OL-02 — Universal Unit & Value Converter

> Give this entire specification to the implementation agent. Read [[../OpenLab]], [[../Architecture/Platform-Architecture]], [[../Architecture/Shared-UI-UX-Design-System]] and [[../Architecture/Platform-Implementation-Handoff]] first. Existing platform contracts take precedence over proposed details here.

## 01. Role and mission
- Act as a senior frontend engineer, numerical software engineer, metrology-aware product designer and QA engineer.
- Build a functional browser-native measurement laboratory for students, engineers, makers, households and general users.
- Every conversion must disclose the quantity, units, source definition and necessary assumptions.
- Every published control must work; no decorative fake calculators, fabricated rates or placeholder results.
- Keep OL-02 independent from other modules; reuse shared controls and tokens, not unrelated domain engines.
- Use frontend-only processing; no custom backend, account, paid service, analytics or secret API credentials.
- Keep core conversions deterministic, auditable and available without a network once required assets are cached.
- Distinguish unit conversion from a model requiring additional inputs, such as electrical power or ingredient mass.
- The stable module identifier is OL-02 and slug is `converter`.

## 02. Release boundaries
- P0: source registry, quantity model, numerical engine, tests and module registration.
- P1: everyday and engineering conversions, search, multi-output, swap, precision, mobile layout, favorites.
- P2: regional land profiles, reciprocal conversions, presets, batch conversion, history, import/export and scientific reference.
- P3: dimensional expression parser, contextual tools, custom unit definitions and visual comparison modes.
- P4: optional network currency provider and additional localized units, subject to source and licence review.
- P0–P2 are proposed public release; P3–P4 must not block the core release.
- Do not show a planned feature as functional until its acceptance criteria pass.
- Do not use this tool for legal land certification, medical dosing, electrical safety certification or financial trading advice.

## 03. Architecture and libraries
- Use React, TypeScript strict mode, Vite and existing router; CSS Modules and existing shared semantic design tokens.
- Use pure functions for all mathematical transforms; isolate adapters from UI components.
- Prefer rational factors represented by decimal strings or integer numerator/denominator; choose a reviewed decimal library if needed.
- Do not use JavaScript Number as the only representation for high-precision decimal or large integer conversions.
- Use BigInt only for integer-safe operations, and serialize it explicitly as decimal strings.
- Native Intl.NumberFormat is for display; never feed its localized output into the canonical engine parser.
- SVG for scales and explanatory diagrams; no WebGL dependency for this module.
- Use a worker for batch workloads if profiling warrants it; terminate or cancel stale computations.
- Lazy-load optional domains and large reference datasets; shared registry metadata should remain lightweight.
- Keep dependencies pinned via the repository lockfile and report newly proposed libraries before installation.

## 04. Routes and navigation
| Route suffix under `/labs/converter` | Purpose | Stage |
|---|---|---|
| `/` | Discover tools and quick conversion | P1 |
| `/convert/:quantity` | General unit workspace | P1 |
| `/all-units/:quantity` | Searchable definitions and unit table | P1 |
| `/land` | Region-aware land units | P2 |
| `/fuel` | Reciprocal fuel economy | P2 |
| `/batch` | Convert CSV or pasted values | P2 |
| `/reference` | Sources, conventions and formulas | P1 |
| `/saved` | Favorites, presets and local history | P2 |
| `/compound` | Dimensional expression playground | P3 |
| `/contextual` | Cross-quantity models | P3 |
| `/custom` | Local custom definitions | P3 |
| `/currency` | Manual or optional external rates | P4 |
- Stable quantity slugs are lowercase ASCII; unit IDs are canonical and never inferred from labels.
- Unknown slugs show a module-level not-found state with a link to the catalog.
- URL may encode small non-sensitive inputs, unit IDs and precision; do not serialize history or files.
- Deep links must work on supported static hosts with the shared routing strategy.
- Use browser back/forward correctly; replace rather than push during continuous typing.

## 05. User journeys
- J01: open module → length → enter 1 km → view m, cm, mi and ft simultaneously.
- J02: type `fahrenheit` in global search → choose temperature → convert 32 °F to °C.
- J03: select land region → enter decimal → view square feet and local units with source details.
- J04: switch between kB and KiB → see decimal versus binary definitions.
- J05: input 30 °C → choose temperature difference and see the semantic distinction before conversion.
- J06: swap units while preserving the unrounded value → reverse swap returns the original result within tolerance.
- J07: pin a frequently used converter → reopen from saved tools.
- J08: import a CSV → preview detected rows → validate → export results and errors.
- J09: choose US mpg → convert to L/100 km; explain the reciprocal relationship.
- J10: enter invalid units or malformed numbers → receive actionable errors without stale outputs.
- J11: navigate using only keyboard and screen reader → convert, copy, inspect source and reset.
- J12: open currency offline → use explicitly dated manual rate or see network unavailable.
- J13: use a custom unit → export it → reimport after validating schema and conflicts.

## 06. Source and provenance contract
- Reference BIPM SI Brochure: https://www.bipm.org/en/si-brochure-9
- Reference NIST SP 811 conversion factors: https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors
- Reference NIST prefixes: https://www.nist.gov/pml/owm/metric-si-prefixes
- Reference Bangladesh Ministry of Land: https://minland.gov.bd/pages/static-pages/694032ae35ce18e1c0560717
- Review primary definitions for international foot, US customary volume, imperial volume and IEC binary prefixes.
- Record source ID, URL, edition, retrieval date, section, licence, notes and definition exactness per unit.
- Do not treat a rounded NIST conversion factor as exact just because a source is authoritative.
- If an exact definition can be derived from another exact definition, preserve that derivation and rational factor.
- Never guess traditional or obsolete unit definitions; mark unsupported until reviewed.
- Preserve a data changelog and immutable registry version for reproducing saved results.
- Generate a source index at build time and validate every source reference.
- Source discovery is not data validation; the implementation agent must verify each released entry.

## 07. Domain data model
```ts
type Dimension = readonly [number, number, number, number, number, number, number];
// length, mass, time, current, thermodynamic temperature, amount, luminous intensity
interface Rational { numerator: string; denominator: string }
type Scale = { kind: 'linear'; factor: Rational }
  | { kind: 'affine'; factor: Rational; offset: Rational }
  | { kind: 'reciprocal'; constant: Rational }
  | { kind: 'logarithmic'; modelId: string };
interface UnitDefinition {
  id: string;
  quantityId: string;
  name: string;
  symbol: string;
  aliases: readonly string[];
  dimension: Dimension;
  scale: Scale;
  sourceIds: readonly string[];
  exactness: 'exact' | 'approximate' | 'context-dependent';
  system: 'SI' | 'IEC' | 'US' | 'imperial' | 'regional' | 'other';
  regionProfileId?: string;
  notes?: string;
  prefixable?: boolean;
}
interface ConversionRequest {
  rawValue: string;
  fromId: string;
  toId: string;
  registryVersion: string;
  precision: { mode: 'significant' | 'decimal' | 'scientific'; digits: number };
}
interface ConversionResult {
  canonicalValue: string;
  displayValue: string;
  exactness: UnitDefinition['exactness'];
  explanation: readonly string[];
  sourceIds: readonly string[];
  warnings: readonly string[];
}
```
- Define Quantity separately with id, dimension, semantic kind, canonical unit, allowed transforms and bounds.
- Quantity identity is stricter than dimension equality: torque and energy have the same dimensions but are not automatically interchangeable.
- Angle, ratio, information, count and logarithmic quantities need semantic tags even where dimension vectors match.
- Keep distinct absolute temperature and temperature difference quantities.
- Registry validation rejects duplicate IDs, missing sources, zero denominators, inconsistent dimensions and unsupported transforms.
- Custom definitions live in a separate namespace and must never overwrite built-ins.

## 08. Core numerical algorithm
- For linear units, canonical = input × factor; target = canonical / targetFactor.
- For affine units, canonical = input × factor + offset; target = (canonical − targetOffset) / targetFactor.
- For reciprocal units, define canonical = constant / input; reject zero where undefined and document the domain.
- For logarithmic models, require specific reference and model parameters; do not equate dB power, amplitude and dBm.
- Use guard digits or exact rationals for intermediate calculations; round only for presentation.
- Define significant-figure mode separately from decimal-place mode and scientific notation.
- Use consistent half-even rounding unless platform policy chooses a different documented rule.
- Negative zero should display as zero unless explicitly meaningful.
- Exactness label concerns the definition and arithmetic, not the accuracy of a user's measurement.
- Distinguish finite decimal display from exact rational value; indicate rounded results with an approximation label.
- Do not convert a rounded result on swap; use canonical unrounded value.
- Expose source and target definitions, substituted numbers, result and applicable warnings in formula view.
- Return typed errors rather than NaN, Infinity, crashes or silently clamped scientific values.

## 09. Input grammar and validation
- Accept ordinary signed decimal and scientific notation, including `-1.25e-6`.
- Accept leading decimal point only when followed by digits; allow trailing decimal while editing.
- Permit empty and incomplete edit states without creating a numeric result.
- Distinguish zero from missing data.
- Reject `NaN`, `Infinity`, arbitrary JavaScript, multiple decimal separators and mixed numeric scripts unless explicitly normalized.
- Provide locale-aware paste handling with explicit decimal separator choice for ambiguous strings such as `1,234`.
- Bengali digits may be normalized using a documented mapping; show canonical value before calculation.
- Support explicit fraction input only if the parser validates numerator, denominator and limits.
- Default caps: 256 characters, 100 significant input digits, exponent magnitude 1000; document as adjustable engineering limits.
- Validate physical bounds by quantity: absolute temperature ≥ 0 K, positive frequency for wavelength, positive fuel efficiency for reciprocal conversion.
- Do not globally reject negative numbers: displacement, temperature in Celsius and signed torque can be negative.
- Keep invalid raw input editable; clear current result and announce error without focus theft.

## 10. Quantity and unit catalog
The following is a target registry inventory, not a claim that every factor is verified. Implement each row only after validating the named definitions. Every row owns a canonical unit, a dedicated fixture, source records and a clear boundary between unit conversion and contextual computation.
| Quantity ID | Canonical unit | Candidate units | Rules |
|---|---|---|---|
| length | m | nm, µm, mm, cm, dm, km, in, ft, yd, mi, nmi, au, ly | Use international definitions; survey foot separate historical unit. |
| area | m² | mm², cm², km², ha, acre, ft², yd², mi² | Square linear factors; never use unsquared factors. |
| volume | m³ | mL, L, cm³, ft³, in³, US gal, imperial gal, US fl oz, imperial fl oz | Distinguish liquid/dry and national systems. |
| mass | kg | µg, mg, g, t, lb, oz, stone, short ton, long ton | Mass is not weight force; distinguish troy ounce. |
| time-duration | s | ns, µs, ms, min, h, d, week | Day means 86400 s duration; calendar months not fixed. |
| temperature | K | °C, °F, °R | Affine absolute temperatures; no below-zero kelvin. |
| temperature-delta | K difference | Δ°C, Δ°F, Δ°R | Linear only; no offsets. |
| speed | m/s | km/h, mph, knot, ft/s | No Mach without speed of sound context. |
| acceleration | m/s² | cm/s², ft/s², standard g | Standard g is a defined reference, not local gravity. |
| force | N | mN, kN, dyn, lbf, kgf | kgf is force; do not mix kg. |
| torque | N·m | N·cm, lbf·ft, lbf·in | Separate torque from energy. |
| pressure | Pa | kPa, MPa, bar, mbar, atm, psi, torr | Distinguish absolute and gauge metadata. |
| energy | J | kJ, MJ, Wh, kWh, eV, cal_th, kcal_th, BTU_IT | Calorie and BTU variants must be explicit. |
| power | W | mW, kW, MW, GW, mechanical hp, metric hp | Horsepower variants separate. |
| density | kg/m³ | g/cm³, g/mL, kg/L, lb/ft³ | Mass-volume conversion requires separate density input. |
| specific-volume | m³/kg | L/kg, cm³/g, ft³/lb | Do not invert density without positive domain. |
| frequency | Hz | mHz, kHz, MHz, GHz, THz | Frequency not always angular frequency. |
| angular-speed | rad/s | rpm, rev/s, °/s | Use documented π precision. |
| angle | rad | degree, arcmin, arcsec, revolution, grad | Separate angle from plain ratio. |
| voltage | V | µV, mV, kV, MV | DC and RMS metadata not interchangeable calculations. |
| current | A | nA, µA, mA, kA | No current-to-power conversion without context. |
| resistance | Ω | mΩ, kΩ, MΩ, GΩ | Conductance reciprocal is separate tool. |
| conductance | S | µS, mS, kS | Positive domain for reciprocal resistance model. |
| capacitance | F | pF, nF, µF, mF | No capacitor value-code decoding here; link OL-03. |
| inductance | H | nH, µH, mH | Linear prefixes. |
| charge | C | mC, µC, Ah, mAh | Ah is charge, not energy. |
| magnetic-flux | Wb | mWb, Mx | Verify non-SI definition. |
| magnetic-flux-density | T | mT, µT, gauss | Do not confuse with flux. |
| electric-field | V/m | V/cm, kV/m | Do not confuse with voltage. |
| data-size | bit | B, kB, MB, GB, TB, KiB, MiB, GiB, TiB, PiB | 8 bits per byte; case-sensitive symbols. |
| data-rate | bit/s | B/s, kbit/s, Mbit/s, Gbit/s, MB/s, MiB/s | No latency or protocol overhead assumptions. |
| amount | mol | mmol, µmol, kmol | Mass requires molar mass; link OL-01. |
| concentration | mol/m³ | mol/L, mmol/L, µmol/L | Mass concentration separate quantity. |
| mass-concentration | kg/m³ | g/L, mg/L, µg/L | Distinct from bulk density and ppm by mass. |
| dynamic-viscosity | Pa·s | mPa·s, P, cP | No temperature interpolation. |
| kinematic-viscosity | m²/s | St, cSt, mm²/s | Dynamic conversion needs density. |
| flow-volume | m³/s | L/s, L/min, m³/h, US gal/min, ft³/s | US and imperial gallon separate. |
| flow-mass | kg/s | g/s, kg/h, t/h, lb/min | Volumetric flow requires density. |
| illuminance | lx | klx, foot-candle | Not luminous flux without area and geometry. |
| luminous-flux | lm | klm | Not illuminance. |
| luminous-intensity | cd | mcd, kcd | Not lumens without angular distribution. |
| radioactivity | Bq | kBq, MBq, GBq, Ci | Educational units only; not dose or safety guidance. |
| absorbed-dose | Gy | mGy, rad | Unit conversion only; not medical dose advice. |
| equivalent-dose | Sv | mSv, µSv, rem | No Gy-to-Sv conversion without weighting context. |
| ratio | 1 | percent, per mille, basis point, ppm, ppb | Define fraction basis; concentration types not interchangeable. |
| fuel-consumption | L/100 km | km/L, US mpg, imperial mpg | Reciprocal transform and explicit gallon definition. |
| land-area | m² | decimal, shotok, acre, katha, bigha, kani, gonda | Region-profile required for variable units. |
| cooking-volume | mL | metric tsp, metric tbsp, US tsp, US tbsp, US cup, metric cup | Distinguish legal/nutrition/customary cup variants. |
| wavelength | m | nm, µm, mm, cm | Frequency relation requires propagation speed. |
| heat-capacity | J/K | kJ/K, J/°C difference | Use temperature difference only. |
| specific-heat | J/(kg·K) | kJ/(kg·K), J/(g·K) | Do not infer material properties. |
| thermal-conductivity | W/(m·K) | mW/(m·K) | Temperature condition optional metadata. |
| surface-tension | N/m | mN/m, dyn/cm | Separate from pressure. |
| momentum | kg·m/s | g·m/s, N·s | Impulse may share unit but retain semantic quantity. |
| spring-constant | N/m | N/mm, kN/m | Not surface tension despite dimensions. |
| pixel-density | px/in | px/cm | Pixels not physical length without density. |
| typography-length | pt | in, mm, CSS px | CSS px definition, not measured physical device pixel. |
- P1 requires core everyday and engineering quantities; advanced or unverified rows remain visibly planned.
- Do not interpret catalog breadth as permission to invent factors.
- Publish a searchable unit definitions page including aliases, exactness, region and reference.

## 11. SI and IEC prefix reference
| Prefix | Symbol | Power of ten |
|---|---|---|
| quetta | Q | 30 |
| ronna | R | 27 |
| yotta | Y | 24 |
| zetta | Z | 21 |
| exa | E | 18 |
| peta | P | 15 |
| tera | T | 12 |
| giga | G | 9 |
| mega | M | 6 |
| kilo | k | 3 |
| hecto | h | 2 |
| deca | da | 1 |
| deci | d | -1 |
| centi | c | -2 |
| milli | m | -3 |
| micro | µ | -6 |
| nano | n | -9 |
| pico | p | -12 |
| femto | f | -15 |
| atto | a | -18 |
| zepto | z | -21 |
| yocto | y | -24 |
| ronto | r | -27 |
| quecto | q | -30 |
- Prefix matching is case-sensitive: m and M are different.
- Accept `u` and Greek μ as explicit aliases for µ where unambiguous.
- Do not apply stacked prefixes; mass prefixes attach to gram, not kilogram.
- For area and volume, raise the entire prefixed length unit to its exponent.
- Binary prefixes use powers of 1024; they are not SI prefixes.
- Verify IEC binary prefix additions and symbols against the selected edition before releasing beyond common prefixes.

## 12. Main screen design
- Use workspace Type A from the foundation, not an independent design system.
- Desktop header 64 px, mobile header 56 px; use existing platform navigation.
- Desktop maximum content width 1440 px; page gutters 24 px desktop, 16 px tablet, 12–16 px phone.
- At ≥1200 px, use 224 px category rail, flexible conversion panel and 320 px result/reference inspector where space allows.
- At 768–1199 px, replace rail with category drawer and use two-column input/output when viable.
- At ≤767 px, stack source, target, main result, secondary results and formula; keep unit selection touch-friendly.
- Use platform 4/8 px rhythm, 4–6 px controls and 8 px cards.
- Title 24 px desktop, 20 px phone; field labels 14 px; numerical results 32–40 px responsive.
- Unit symbols use tabular numerals and correct superscripts; avoid excessive monospace on explanatory prose.
- Use a single restrained accent; quantity color is supplemental, not the only indicator.
- Main source field and selected result must be visible without scrolling on ordinary desktop viewport.
- Never make the primary result a tiny text line buried under promotional content.

## 13. Catalog and category navigation
- Landing hero: short description, search by unit or task, recent tools and popular presets.
- Categories grouped by everyday, scientific, engineering, computing and regional contexts.
- Category card shows title, examples, availability and actual tool count derived from registry.
- Search indexes names, symbols, aliases, quantity names and common queries.
- Exact case-sensitive symbol match outranks fuzzy text match; `m` and `M` remain distinct.
- Search ambiguity presents matching quantities rather than silently selecting a wrong one.
- Show a planned badge only for documented unavailable tools; no fake link that produces a mock result.
- Keyboard slash shortcut only when not editing another field; support Escape to dismiss.
- Preserve scroll/filter state when returning from tool workspace.

## 14. Conversion panel
- Source numeric input, source unit picker, target unit picker, swap button and reset action.
- Numeric input uses text field with appropriate inputmode to support exponent and signs.
- Update result immediately for valid input; debounce only costly secondary operations.
- Allow editing either side only if the interaction clearly indicates active source; avoid feedback loops.
- Swap source/target and preserve unrounded converted value; define undo snapshot.
- Unit picker groups units by system; show name, symbol, factor summary and region if applicable.
- Searchable selector supports keyboard navigation, focus return and no-results message.
- Copy result as value only or value with unit; show nonintrusive success/failure feedback.
- Reset restores route defaults; reset history and favorites only with separate explicit action.
- Show a visible error when units belong to incompatible quantities.

## 15. Result inspector and precision
- Primary result: formatted value, unit, exact/approximate status and copy control.
- Secondary results: canonical unit, common units and pinned custom selection; exclude duplicate IDs.
- Precision choices: 2, 4, 6, 10 significant digits presets plus bounded custom values; decimal and scientific modes.
- Display significant figures without false measurement uncertainty claims.
- Use scientific notation for magnitudes outside readable limits; permit engineering notation optional mode.
- Show expanded exact fraction when rational and within display cap.
- Result table supports sorting by unit name or numeric magnitude within same quantity, not mixed units.
- Formula accordion shows transform path, source references and caveats; no fake precision.
- Export includes raw input, unit IDs, unrounded serialized result where supported, display rounding and registry version.

## 16. Meaningful visualizations
- Length scale: common reference markers with source labels; schematic or log-scale mode clearly marked.
- Temperature: paired Celsius/Fahrenheit/Kelvin scales with zero reference and selected marker.
- Area: side-by-side equivalent areas, not misleading rectangle shapes; use square-area proportional diagrams.
- Volume: simple vessels with identical capacity and different unit labels; mark schematic.
- Storage: byte/bit grid and decimal vs binary comparison; avoid impossible rendering of huge arrays.
- Fuel economy: reciprocal curve, positive-domain axis, selected point and equivalent units.
- Prefix ladder: powers of ten with searchable prefix and selected unit.
- Land: area equivalence blocks labelled by regional convention, not cadastral boundary drawings.
- Visualizations must update from the same engine result as text and remain optional with reduced motion.
- Provide text/table equivalents and a non-animated rendering; do not encode meaning only by color.

## 17. Bangladesh land conversion
- Offer English/Bangla labels: decimal/shotok (শতক), katha (কাঠা), bigha (বিঘা), acre (একর), kani (কানি), gonda (গণ্ডা).
- Store a region profile with name, jurisdiction, unit definitions, sources, exactness and caveats.
- One decimal/shotok is conventionally 1/100 acre; verify against official source before publication.
- A common 720 ft² katha and 20-katha bigha profile must be labelled with its convention and source; do not silently replace it with rounded 33 decimals.
- Distinguish alternative local definitions and approximations; no universal claim for katha, bigha, kani or gonda.
- Require profile selection for variable units; do not infer the user's district or land deed convention.
- Allow custom area definition with explicit square-foot or square-metre factor, provenance note and local-only storage.
- Provide dual output in SI and local units; show how the conversion was derived.
- Show notice: informational arithmetic, not proof of title, survey boundary or legal measurement.

## 18. Contextual conversions
- Contextual tools must ask for missing variables instead of pretending a direct unit conversion exists.
- Mass ↔ volume: require positive density and display m = ρV; reference temperature if known.
- Cooking mass ↔ volume: require ingredient-specific density or measured input; no universal grams per cup.
- Frequency ↔ wavelength: require propagation speed; vacuum light preset uses exact c = 299792458 m/s.
- Charge ↔ energy: require voltage and explain approximation for batteries; link OL-03.
- Power ↔ energy: require duration and constant or average power assumption.
- File transfer duration: require size and transfer rate; label ideal throughput, no overhead included by default.
- Conductance ↔ resistance: reciprocal with positive nonzero domain for the simple passive model.
- Pixel ↔ physical dimension: require pixel density; distinguish CSS units and real device pixels.
- Mass ↔ amount of substance: require molar mass and units; link OL-01 formula calculator.
- No medical dose conversion calculator or individualized financial guidance.

## 19. Fuel economy and logarithmic models
- Canonical fuel consumption is L/100 km; 0 and negative inputs are invalid for reciprocal representations.
- km/L = 100 / (L/100 km); US/imperial mpg factors derive from the correct gallon and international mile.
- Display the relevant gallon definition in result details.
- Do not average fuel economy arithmetically across trips without distance/fuel context.
- Optional logarithmic toolbox: decibel power ratio = 10 log10(P/P0), amplitude ratio = 20 log10(A/A0) only under appropriate assumptions.
- dBm is referenced to 1 mW; dBW to 1 W. Reject nonpositive absolute power for log transform.
- Distinguish logarithmic absolute level from ratio; no arbitrary dB-to-watts mapping.
- Review logarithmic features and sources before publication; keep optional if not complete.

## 20. Currency architecture (optional P4)
- Currency is a rate-based conversion, not a fixed physical unit; isolate it from core metrology registry.
- Manual rate mode works offline; input quote direction, base, target, rate and effective date.
- Optional provider must support permitted browser CORS, public access without secret, clear licence and attribution.
- If no suitable provider exists, retain manual mode; do not embed private API keys or create an unauthorized proxy.
- Validate response schema, positive finite rates, base currency, target codes and date.
- Show effective timestamp, retrieval timestamp and source; never label stale cached rates live.
- Cross-rate conversion requires same dataset/date; do not mix snapshots silently.
- Do not assume exchange quote equals retail bank or remittance rate; no transaction execution.
- Network is opt-in; do not send entered amounts to a third party if rates alone suffice.
- Cache selected dated snapshots; user can delete them. Rate failures leave previous snapshot labelled stale or manual mode available.

## 21. Compound units and custom definitions (P3)
- Define a bounded tokenizer and parser for known unit identifiers, multiplication, division, parentheses and integer exponents.
- Never use eval, Function, arbitrary JS or untrusted dynamic code.
- Preserve canonical dimension vector and semantic quantity where known; reject ambiguous semantic conversion unless user selects a model.
- Restrict absolute affine, reciprocal and logarithmic units inside compounds; temperature differences may be permitted explicitly.
- Bound expression length, nesting and exponent magnitude; reject unknown tokens with source position.
- Handle `kg*m/s^2`, `m/s`, `N·m`, and normalized superscript forms with explicit grammar.
- Support a preview of parsed factors and dimensional simplification before committing.
- Custom units must have unique local ID, name, symbol, quantity, positive factor and user-entered source note.
- MVP custom units linear only; no executable definitions, no overwriting built-ins, no implicit sharing.
- Validate import conflicts and let user rename or skip; never mutate existing units without consent.

## 22. Batch conversion and export
- Accept pasted single-column values or bounded UTF-8 CSV with explicit selected input column.
- Default cap 10,000 rows and 5 MB; measure before increasing.
- Preview first 20 rows, detected header, delimiter, decimal convention and invalid rows.
- Do not infer scientific units from column title without confirmation.
- Keep stable input row IDs; output row-specific errors and successful results separately.
- Support cancel/progress for large runs; ignore stale worker replies using request IDs.
- Export CSV with formula-injection protection for user-originated text; JSON export preserves canonical strings and metadata.
- Never send local files to a server; show processing and file size in UI.
- Include filename suggestion, source registry version, input/output unit, date and precision policy.

## 23. History and preferences
- Store global theme in shared preferences; module state in namespaced versioned local storage or IndexedDB.
- Favorites store quantity and unit IDs, optional name and precision; do not store arbitrary HTML.
- History is opt-in or explicitly disclosed; cap at 100 records by default and provide clear-all.
- Save only deliberate completed conversions, not every keystroke.
- Restore preferences safely after registry changes; show unavailable unit and allow replacement.
- Handle storage quota, blocked storage and private mode; core calculations remain functional.
- Import/export settings via versioned JSON schema; reject unknown future schema versions with explanation.
- No remote synchronization, account creation or analytics in this module.

## 24. Component inventory
- `ConverterLanding` — catalog search, popular presets, recent tools. Use shared primitives; pass explicit typed props; test its keyboard and invalid-data behavior.
- `CategoryRail` — quantity grouping, selected route, mobile drawer. Use shared primitives; pass explicit typed props; test its keyboard and invalid-data behavior.
- `ConversionWorkspace` — thin route coordinator and view state. Use shared primitives; pass explicit typed props; test its keyboard and invalid-data behavior.
- `NumericInput` — raw editing, locale hint, validation. Use shared primitives; pass explicit typed props; test its keyboard and invalid-data behavior.
- `UnitPicker` — search, groups, aliases, keyboard interaction. Use shared primitives; pass explicit typed props; test its keyboard and invalid-data behavior.
- `SwapButton` — reverse conversion with canonical value. Use shared primitives; pass explicit typed props; test its keyboard and invalid-data behavior.
- `ResultCard` — value, unit, exactness, copy and status. Use shared primitives; pass explicit typed props; test its keyboard and invalid-data behavior.
- `MultiResultTable` — common targets, pinning, sorting, copy. Use shared primitives; pass explicit typed props; test its keyboard and invalid-data behavior.
- `PrecisionControls` — significant digits, decimal/scientific mode. Use shared primitives; pass explicit typed props; test its keyboard and invalid-data behavior.
- `FormulaPanel` — derivation and substitution. Use shared primitives; pass explicit typed props; test its keyboard and invalid-data behavior.
- `SourcePanel` — provenance and definitions. Use shared primitives; pass explicit typed props; test its keyboard and invalid-data behavior.
- `QuantityVisualization` — select registered diagram for quantity. Use shared primitives; pass explicit typed props; test its keyboard and invalid-data behavior.
- `ScaleDiagram` — axis markers and text equivalent. Use shared primitives; pass explicit typed props; test its keyboard and invalid-data behavior.
- `TemperatureScale` — aligned temperature axes. Use shared primitives; pass explicit typed props; test its keyboard and invalid-data behavior.
- `FuelCurve` — reciprocal plot and selected point. Use shared primitives; pass explicit typed props; test its keyboard and invalid-data behavior.
- `LandProfilePicker` — region profiles, source caveat. Use shared primitives; pass explicit typed props; test its keyboard and invalid-data behavior.
- `ContextualForm` — explicit extra parameters and validation. Use shared primitives; pass explicit typed props; test its keyboard and invalid-data behavior.
- `BatchImport` — file/paste input, preview, schema validation. Use shared primitives; pass explicit typed props; test its keyboard and invalid-data behavior.
- `BatchResults` — progress, cancel, result/errors, export. Use shared primitives; pass explicit typed props; test its keyboard and invalid-data behavior.
- `CurrencyRatePanel` — manual rates, provider status, snapshot date. Use shared primitives; pass explicit typed props; test its keyboard and invalid-data behavior.
- `CompoundEditor` — bounded parser preview and errors. Use shared primitives; pass explicit typed props; test its keyboard and invalid-data behavior.
- `CustomUnitEditor` — validated local unit creation and conflicts. Use shared primitives; pass explicit typed props; test its keyboard and invalid-data behavior.
- `SavedTools` — favorites and history management. Use shared primitives; pass explicit typed props; test its keyboard and invalid-data behavior.
- `ReferencePage` — searchable definitions and source list. Use shared primitives; pass explicit typed props; test its keyboard and invalid-data behavior.
- `ModuleErrorBoundary` — recoverable local failure and reset. Use shared primitives; pass explicit typed props; test its keyboard and invalid-data behavior.

## 25. Proposed file structure
```text
apps/web/src/modules/converter/
  index.ts
  manifest.ts
  routes.tsx
  pages/
    ConverterLandingPage.tsx
    ConversionPage.tsx
    LandPage.tsx
    FuelPage.tsx
    BatchPage.tsx
    ReferencePage.tsx
    SavedPage.tsx
    CompoundPage.tsx
    ContextualPage.tsx
    CustomUnitsPage.tsx
    CurrencyPage.tsx
  components/
    NumericInput.tsx
    UnitPicker.tsx
    ResultCard.tsx
    MultiResultTable.tsx
    FormulaPanel.tsx
    PrecisionControls.tsx
    SourcePanel.tsx
    CategoryRail.tsx
    ConversionWorkspace.tsx
  visualizations/
    TemperatureScale.tsx
    PrefixLadder.tsx
    FuelCurve.tsx
    AreaComparison.tsx
  domain/
    types.ts
    registry.ts
    rational.ts
    parseNumber.ts
    convert.ts
    formatResult.ts
    validateRegistry.ts
    contextual.ts
    compoundParser.ts
    currency.ts
  data/
    quantities.json
    sources.json
    units/
      everyday.json
      engineering.json
      computing.json
      scientific.json
      regional.json
    regionProfiles.json
  hooks/
    useConversion.ts
    useSavedTools.ts
  persistence/
    schema.ts
    repository.ts
    migrations.ts
  workers/
    batch.worker.ts
  styles/
    converter.module.css
  tests/
    registry.test.ts
    conversion.test.ts
    parsing.test.ts
    precision.test.ts
    contextual.test.ts
    compound.test.ts
    persistence.test.ts
    batch.test.ts
```
- Adapt names to existing shared architecture, do not create a second app shell.
- Route components coordinate data and controls; numerical domain logic never imports React.
- Separate each data file by semantic quantity or domain; keep source IDs centralized.
- Do not duplicate constants across visualizations and calculation engine.
- Do not create empty placeholder files for deferred pages; add routes when feature becomes functional.

## 26. Responsive interaction and accessibility
- Use actual labels, semantic headings, form controls and visible focus indicators.
- Meet shared WCAG 2.2 AA target; verify text and non-text contrast in both themes.
- Use touch targets ≥44 px as project preference; preserve adequate spacing.
- Announce result changes politely after a short pause rather than every character during typing.
- Announce errors with associations to input and meaningful correction guidance.
- Keyboard access for selecting units, swapping, precision, copying and opening source references.
- Dialog focus trapping and restoration; no hover-only definitions.
- Support 320 px layout and 200% zoom; overflow only in intentional wide tables with accessible scroll.
- Respect prefers-reduced-motion; no animation required to understand result.
- Test high-contrast modes, screen reader labels, tab order and locale-specific digits.

## 27. Security, privacy and performance
- Treat URL parameters, imported data, custom definitions and remote rates as untrusted.
- Never render untrusted HTML or use eval in expression parsing.
- Limit string lengths, file sizes, row counts, decimal exponent and nesting; return typed error on caps.
- Escape CSV user text against spreadsheet formula injection without corrupting trusted numeric columns.
- Do not fetch remote data until user intentionally enables network-dependent feature.
- Do not expose keys in client bundles, source maps or repository files.
- Target <100 ms simple conversion response on representative devices; measure rather than claim.
- Keep core bundle independent of currency provider and compound parser until needed.
- Cache only stable static assets according to shared platform policy; offline first visit not promised.
- Test slow devices, denied clipboard, blocked storage, offline, interrupted imports and stale worker responses.

## 28. Known-answer and negative tests
These are proposed fixtures, not executed results. Use exact rational assertions where applicable; otherwise define and justify tolerance (e.g. 1e-12 relative for ordinary finite test values, with absolute tolerance near zero). Do not use this tolerance for display rounding tests.
| ID | Input | Expected behavior |
|---|---|---|
| T001 | 1 km → m | 1000 |
| T002 | 1 in → mm | 25.4 exactly |
| T003 | 1 ft → m | 0.3048 exactly |
| T004 | 1 yd → m | 0.9144 |
| T005 | 1 mi → m | 1609.344 |
| T006 | 1 nmi → m | 1852 |
| T007 | 1 cm² → m² | 0.0001 |
| T008 | 1 km² → ha | 100 |
| T009 | 1 acre → ft² | 43560 |
| T010 | 1 ft² → m² | 0.09290304 |
| T011 | 1 L → m³ | 0.001 |
| T012 | 1 mL → cm³ | 1 |
| T013 | 1 US liquid gal → L | 3.785411784 |
| T014 | 1 imperial gal → L | 4.54609 |
| T015 | 1 lb → kg | 0.45359237 |
| T016 | 1 oz avoirdupois → g | 28.349523125 |
| T017 | 1 t → kg | 1000 |
| T018 | 1 h → s | 3600 |
| T019 | 1 day duration → h | 24 |
| T020 | 1 week → d | 7 |
| T021 | 0 °C → °F | 32 |
| T022 | 100 °C → °F | 212 |
| T023 | -40 °C → °F | -40 |
| T024 | 0 K → °C | -273.15 |
| T025 | -274 °C absolute | reject |
| T026 | 10 Δ°C → Δ°F | 18 |
| T027 | 10 Δ°F → Δ°C | 50/9 |
| T028 | temperature → temperature-delta | reject |
| T029 | 36 km/h → m/s | 10 |
| T030 | 1 knot → km/h | 1.852 |
| T031 | 1 standard g → m/s² | 9.80665 |
| T032 | 1 kN → N | 1000 |
| T033 | 1 kgf → N | 9.80665 |
| T034 | 1 bar → Pa | 100000 |
| T035 | 1 atm → Pa | 101325 |
| T036 | 1 kWh → J | 3600000 |
| T037 | 1 Wh → J | 3600 |
| T038 | 1 cal_th → J | 4.184 |
| T039 | 1 kW → W | 1000 |
| T040 | 1 g/cm³ → kg/m³ | 1000 |
| T041 | 1 L/kg → m³/kg | 0.001 |
| T042 | 1 MHz → Hz | 1000000 |
| T043 | 60 rpm → rad/s | 2π |
| T044 | 180 degrees → rad | π |
| T045 | 1 mV → V | 0.001 |
| T046 | 1 µA → A | 0.000001 |
| T047 | 1 MΩ → Ω | 1000000 |
| T048 | 1 nF → F | 1e-9 |
| T049 | 1 mH → H | 0.001 |
| T050 | 1 Ah → C | 3600 |
| T051 | 1 mAh → C | 3.6 |
| T052 | 1 B → bit | 8 |
| T053 | 1 kB → B | 1000 |
| T054 | 1 KiB → B | 1024 |
| T055 | 1 MiB → B | 1048576 |
| T056 | 8 Mbit/s → MB/s | 1 |
| T057 | 1 mol/L → mol/m³ | 1000 |
| T058 | 1 g/L → kg/m³ | 1 |
| T059 | 1 cP → Pa·s | 0.001 |
| T060 | 1 cSt → m²/s | 1e-6 |
| T061 | 60 L/min → L/s | 1 |
| T062 | 1 percent → ratio | 0.01 |
| T063 | 1 basis point → percent | 0.01 |
| T064 | 5 L/100 km → km/L | 20 |
| T065 | 0 L/100 km → km/L | reject reciprocal |
| T066 | 20 km/L → L/100 km | 5 |
| T067 | 1 decimal under reviewed 1/100 acre profile → ft² | 435.6 |
| T068 | 1 katha without required profile | reject or request profile |
| T069 | 20 katha at 720 ft²/katha → ft² | 14400; conditional profile fixture |
| T070 | 1 bigha with 20-katha profile → decimal | 14400/435.6; do not round to exact 33 |
| T071 | 1 metric tsp → mL | 5 for specified metric convention |
| T072 | 1 kg → L without density | reject |
| T073 | 2 kg at 1000 kg/m³ → L | 2 |
| T074 | 1 Hz in vacuum light model → m | 299792458 |
| T075 | 1 W for 1 h → Wh | 1 |
| T076 | 100 MB at 100 Mbit/s → seconds | 8 ideal decimal units |
| T077 | 10 Ω → conductance contextual | 0.1 S |
| T078 | 1 mW → dBm optional model | 0 |
| T079 | 1 W → dBm optional model | 30 |
| T080 | 0 W → dBm | reject finite logarithmic conversion |
| T081 | 2 m → kg | reject incompatible quantity |
| T082 | 1 N·m torque → J energy | reject semantic mismatch |
| T083 | empty input | no result; no zero default |
| T084 | partial exponent 1e- | editing state, no result |
| T085 | NaN or Infinity | reject |
| T086 | 1e1001 | reject configured exponent limit |
| T087 | ambiguous 1,234 | require locale interpretation |
| T088 | Bengali ১২৩ | 123 when supported normalization enabled |
| T089 | swap twice with precision 2 | preserve canonical value |
| T090 | unknown unit id | typed error |
| T091 | duplicate registry id | build validation fails |
| T092 | zero rational denominator | build validation fails |
| T093 | custom override built-in | reject |
| T094 | compound m/s to kg | reject dimensions |
| T095 | compound absolute °C/s | reject affine compound |
| T096 | compound malicious JS string | reject without execution |
| T097 | CSV row with invalid numeric value | row error; valid rows still process |
| T098 | CSV imported text =SUM(...) | escape user text in export |
| T099 | oversized file | reject before parsing |
| T100 | blocked storage | conversion still works |
| T101 | currency missing rate | no fabricated value |
| T102 | currency stale rate | label stale and effective date |
| T103 | currency negative rate | reject |
| T104 | rate response mismatched base | reject |
| T105 | offline core cached | core converts; no currency network claim |
| T106 | keyboard-only swap and copy | operable with feedback |
| T107 | theme toggled | no result change |
| T108 | reduced motion | static visualization still meaningful |

## 29. QA and validation process
- Validate registry schema in CI; verify all canonical units map to identity and all sources exist.
- Property-test round trips for valid domain values and monotonicity for linear positive factors; reciprocal monotonicity is decreasing.
- Test exact definitions independently from rounded display and approximation provenance.
- Cross-check a reviewed sample against BIPM/NIST definitions; record reviewer, date and mismatches.
- Test desktop and mobile viewports, real keyboard and at least one screen reader workflow.
- Test route reloads and static subpath deployment, both themes and disabled network after caching.
- Profile batch conversion and simple input latency; document device and browser.
- Verify export with a spreadsheet viewer and JSON parser; include malformed CSV fixtures.
- Distinguish PASS, FAIL and NOT TESTED; never claim coverage from generated test files alone.

## 30. Implementation phases and agent responsibilities
- Phase A: inventory repository, confirm foundation contracts and present source registry plan; no mass refactor.
- Phase B: implement quantity and unit registry, numerical transforms, input grammar, formatting and fixtures.
- Phase C: implement landing, category navigation and responsive main workspace with shared components.
- Phase D: implement regional profiles, batch, favorites, history, formulas, visualizations and exports.
- Phase E: run regression, accessibility, performance and static deploy tests; fix failures before release.
- Phase F: implement optional contextual/compound/custom/currency features in independent approved increments.
- Parallel agent A owns `domain`, `data` and numerical tests; agent B owns `pages`, `components`, `visualizations` and UI tests.
- Shared contracts (`types`, manifest, routes) have one designated owner; other agent proposes changes rather than editing concurrently.
- Integrate only after contract tests pass; use a small fixture registry for UI development clearly labelled as fixtures.
- Keep Git commits scoped, document changed files, and do not modify other OpenLab modules.

## 31. Final acceptance gate
- All published converters have reviewed factors, compatible quantities, valid source records and passing known-answer fixtures.
- All UI controls perform documented actions; invalid values never show a valid-looking result.
- Both themes and mobile layout conform to the shared design system and are tested.
- Core calculations require no custom server or credential; offline scope verified, not assumed.
- Regional land profile and contextual assumptions are visible at point of use and in exports.
- No live currency claims without timestamped verified response.
- User can inspect formula, copy output, reset state and manage saved records.
- No unresolved critical security, correctness or accessibility failures in released scope.
- Deliver README with run/build/test commands, source audit, dependency changes and known limitations.
- Report actual tests and benchmarks, not estimates masquerading as results.

## 32. Open decisions and handoff
- Confirm P1 category subset and whether optional advanced domains remain planned.
- Confirm numerical library after checking repository constraints and licensing.
- Verify each land profile and locale convention; choose default only if explicitly approved.
- Decide whether history defaults to off or on with disclosure.
- Select currency provider only after checking browser access and terms; manual mode remains fallback.
- Confirm compound parser support for implicit multiplication and fractional exponents; default no fractional exponents.
- This prompt is a detailed proposal; no actual code, source dataset or test execution is included.
- When asked to implement, first summarize scope, file ownership, source gaps and test plan, then proceed incrementally.
- Changelog 2026-11-27: expand original OL-02 draft into detailed implementation specification, retaining stable name and module ID.
