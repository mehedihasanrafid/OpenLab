---
title: OL-03 — Electronics & Electrical Engineering Toolbox — Complete implementation prompt
module: OL-03
status: Detailed proposal; implementation not started
updated: 2026-11-27
---
# OpenLab OL-03 — Electronics & Electrical Engineering Toolbox

> Give this entire note to the coding agent. Read [[../OpenLab]], [[../Architecture/Platform-Architecture]], [[../Architecture/Shared-UI-UX-Design-System]] and [[../Architecture/Platform-Implementation-Handoff]] first. Existing platform conventions win over proposals here. Deliver a working educational product, not a dashboard mockup.

## 01. Product mission and non-goals
- Act as a senior frontend engineer, electronics educator, numerical software developer, accessibility specialist and QA engineer.
- Build an interactive electronics reference, virtual bench, measurement laboratory and local-first hobby-project planner.
- Audience: beginners, CSE/EEE students, embedded developers, teachers and experienced makers who need quick engineering estimates.
- Provide a beginner path from component identification through simulation, selection, planning and verification.
- Provide expert mode with explicit inputs, assumptions, formulas, uncertainties, source links and exports.
- Every released calculator must return genuine results; every published control must have a documented effect.
- No backend, paid API, account, real hardware control, fabricated parts, fabricated prices or fake AI functionality.
- Treat AC mains, industrial systems, high-energy batteries and high-voltage work as theory/reference only; no practical mains wiring or live measurement instructions.
- Hands-on learning templates are limited to isolated, current-limited extra-low-voltage DC educational systems (proposed max 24 V DC); this limit alone does not establish safety.
- Do not claim a component, circuit, battery, fuse, wire, installation or project is certified or safe based solely on calculator outputs.
- Never substitute a schematic preview or generated reference image for a verified circuit design.

## 02. Release plan and module contract
- P0: register OL-03, settle data schemas, unit engine, sources, formula fixtures, shared tools and safety boundary.
- P1: core calculators, passive component explorer, DC power calculations, educational RC and LED labs, search and responsive UX.
- P2: instruments, frequency-domain tools, embedded-board reference, power planning, project builder and prompt export.
- P3: constrained linear DC circuit sandbox, extended analog calculators, advanced project templates and simulation exports.
- P4: electrical theory explorer, additional verified parts and optional advanced SPICE/WASM integration after review.
- P0–P2 are the proposed first useful release; P3–P4 remain separately gated.
- Route root `/labs/electronics-toolbox` follows the platform registry; redirect `/labs/electronics` only if a previous public route exists.
- Store stable tool IDs independent of labels and use the route root consistently.
- Never ship incomplete tools with active launch buttons; planned tools show a short description and status.
- All core processing runs locally; first visit still requires the app assets to load. Offline claims require actual cache and airplane-mode tests.

## 03. Information architecture and navigation
| Route suffix | Workspace | Stage |
|---|---|---|
| `/` | Lab overview and tool discovery | P1 |
| `/calculators` | Searchable calculator catalog | P1 |
| `/ohms-law` | Default core calculator | P1 |
| `/calculator/:toolId` | Shared calculator host for registered tools | P1/P2 |
| `/components` | Component library | P1 |
| `/components/:componentId` | Component details and related tools | P1 |
| `/experiments` | Interactive experiment catalog | P1 |
| `/experiment/:experimentId` | Experiment workbench | P1/P2 |
| `/instruments` | Virtual instrument bench | P2 |
| `/boards` | MCU board profiles and pin explorer | P2 |
| `/boards/:boardId` | Exact board revision reference | P2 |
| `/maker` | Local project library | P2 |
| `/maker/:projectId` | Project workspace | P2 |
| `/maker/:projectId/prompt` | Deterministic AI prompt builder | P2 |
| `/circuit-sandbox` | Linear DC editor | P3 |
| `/electrical-theory` | AC, three-phase and transformer concepts | P4 |
| `/learn` | Curriculum, glossary and exercises | P1/P2 |
| `/sources` | Data provenance, attribution and methodology | P1 |
- Use tool IDs for direct deep links and bookmarks; avoid duplicate canonical routes.
- Unknown component/tool/project IDs yield actionable not-found state; do not silently load a default project.
- Query parameters support safe named presets and bounded scalar values, never project notes or sensitive data.
- Global search indexes tool labels, symbols, unit names, synonyms, component families, supported board names and tutorial titles.
- Include breadcrumbs, recently opened tools and local favorites through shared platform mechanisms.

## 04. UI concept: modern digital engineering bench
- Follow existing OpenLab semantic CSS variables, density, theme preference and spacing rules; use CSS Modules, not inline utility soup.
- Use precise instrument-inspired graphics, thin schematic lines, restrained 4–8 px corners, visible units and monospaced numerical readouts.
- Use dark workspace concept with shared navy surfaces, blue primary actions, teal signal traces and amber warning accents; light theme remains equally functional.
- Do not use red/green or resistor band colors as the only encoding; add textual labels and patterns where necessary.
- Homepage hero: 'Build. Measure. Understand.' with one real interactive demo and search, not a giant static banner.
- Show category cards for calculators, components, experiments, instruments, boards, maker projects and learning.
- Feature actual released tools; no invented tool counts, user counts or project success metrics.
- Component cards use original SVG schematic symbol and package illustration with title, purpose and beginner difficulty.
- Use measured density: 64 px desktop header, 56 px mobile; 224 px rail and 320 px inspector where space allows; 16 px panel gaps.
- At 1440 px with 32 px side gutters, rail and inspector, canvas approximately 800 px; never squeeze three panels below 480 px canvas width.
- Desktop calculator layout A: inputs left, diagram/results right, formula and assumptions below.
- Explorer layout B: visualization center, properties/filters right, optionally collapsed tool rail.
- Sandbox layout C: components palette left, schematic canvas center, inspector right, trace/status below.
- At 1024–1199 px drop persistent left rail; below 1024 px move inspector into labelled drawer or below visualization; mobile stacked controls.
- Touch controls target 44 px, labels 14 px, body 16 px, workspace title 24 px; do not shrink equations or readouts to fit a card.
- Allow canvas fullscreen/expand but keep exit control, accessible summary and escape behavior.
- On resize preserve selection, editable inputs and chart data; never reset calculation merely because breakpoint changes.
- All charts have axis labels, units, legend, accessible data table and explicit model description.
- Visually distinguish actual computed data, illustrative animation, user-entered values and unverified reference records.
- Provide settings for reduced motion, decimal precision, unit defaults and density; use platform settings rather than a second theme store.

## 05. Shared interaction contract for all tools
- Each tool has description, beginner explanation, inputs with units, live diagram where meaningful, results, formula, assumptions, worked example, references and related tools.
- Provide a meaningful initial preset and a reset-to-default action; reset must not erase maker projects or favorites.
- Use input text drafts to permit intermediate states such as minus sign or incomplete exponent; commit only valid canonical values.
- Sliders supplement numeric inputs rather than replacing them; provide editable units and min/max guidance.
- Debounce expensive computations; keep simple math synchronous and pure.
- Display invalid input next to the control, announce validation errors on explicit run, suppress stale outputs or label them stale.
- Provide copy result, copy formula, export JSON/CSV when relevant, and 'Add to project' with provenance snapshot.
- Store selected unit separately from canonical SI value; switching unit cannot change physical quantity.
- Preserve significant digits internally; let user choose 2–8 display digits; include exact/approximate label.
- Never silently clamp invalid engineering values to make output appear valid.
- Distinguish mathematical validity from real component suitability; use status unknown/within-model/outside-model rather than a generic green 'safe'.
- Surface incomplete datasheet/rating values as unknown; do not invent typical values for a real part number.
- Keep conventional current and electron flow modes separate; arrow speed is illustrative unless calibrated.
- Every preset includes explanation of why values were chosen and whether it is simulation-only.

## 06. Calculator registry and mathematical contracts
Each entry below specifies the unique minimum feature contract. All formulas use SI units internally, known-answer fixtures, explicit assumptions, and a dedicated pure domain function. Add route aliases only for backwards compatibility. Implement P1 first, then P2, then P3. Do not infer numerical accuracy from appearance.

### 06.01 `ohms-law` (P1)
- Inputs: Choose unknown V, I, R or P; supply two independent values from V/I/R/P and polarity mode.
- Calculation: V=IR; P=VI=I²R=V²/R for positive resistive magnitude; reject underdetermined/contradictory inputs.
- Visualization: Animated source/resistor/ammeter circuit and linear I–V plot.
- Validation and caveats: R>0 for division; distinguish zero-current open model from zero-ohm ideal short.
- Known-answer test: 12 V, 100 Ω -> 0.12 A, 1.44 W.
- Learn and cross-link: Voltage, current, resistance, conventional current and heat.

### 06.02 `resistor-bands` (P1)
- Inputs: 4/5/6 bands with per-position allowed colors, reverse orientation and target resistance.
- Calculation: Significant digits × 10^multiplier; tolerance interval; sixth band temperature coefficient only with verified mapping.
- Visualization: Interactive resistor body, labelled colored stripes and decoded equation.
- Validation and caveats: Invalid band positions disabled; reverse interpretation is candidate, not identification certainty.
- Known-answer test: Brown-black-red-gold -> 1 kΩ ±5%, 950–1050 Ω.
- Learn and cross-link: Read resistor markings, tolerance, TCR and actual measurement.

### 06.03 `smd-resistor` (P1)
- Inputs: 3-digit, 4-digit, R-decimal codes, optional EIA-96 verified lookup.
- Calculation: Digits × 10^exponent; R marks decimal; handle zero jumper convention separately.
- Visualization: SMD package with magnified marking and decode sequence.
- Validation and caveats: Reject ambiguous markings; not a power-rating identifier.
- Known-answer test: 472 -> 4.7 kΩ; 4R7 -> 4.7 Ω.
- Learn and cross-link: Surface-mount components and marking ambiguity.

### 06.04 `preferred-values` (P1)
- Inputs: Target resistance, available E-series, allowed tolerance, nearest above/below.
- Calculation: Lookup verified preferred series by decade, rank absolute or relative error; do not derive rounded official values from approximate logarithms.
- Visualization: Log scale with closest stocked nominal values.
- Validation and caveats: Positive finite target; E-series does not imply stock availability or tolerance.
- Known-answer test: 1.03 kΩ with E12 -> nearest nominal 1 kΩ.
- Learn and cross-link: Preferred values and selection tradeoffs.

### 06.05 `resistor-network` (P1)
- Inputs: List or nested series/parallel tree, optional applied voltage.
- Calculation: Series sum; parallel reciprocal sum; calculate branch voltage/current recursively.
- Visualization: Expandable network diagram and branch result table.
- Validation and caveats: Reject empty branches and negative R; handle ideal short/open as explicit states.
- Known-answer test: 100 Ω || 100 Ω -> 50 Ω; two in series -> 200 Ω.
- Learn and cross-link: Kirchhoff rules and equivalent resistance.

### 06.06 `capacitor-code` (P1)
- Inputs: Three-digit pF marking, explicit pF/nF/µF unit marking, tolerance code if known.
- Calculation: First two digits × 10^third pF under supported code convention.
- Visualization: Ceramic disk and SMD package illustrations.
- Validation and caveats: Unknown manufacturer-specific codes remain unknown; no voltage rating inference.
- Known-answer test: 104 -> 100 nF; 473 -> 47 nF.
- Learn and cross-link: Capacitance markings, polarization and rated voltage.

### 06.07 `capacitor-network` (P1)
- Inputs: Capacitor values, series/parallel topology and optional applied voltage.
- Calculation: Parallel sum; series reciprocal sum; ideal series charge equal.
- Visualization: Plate diagram and voltage distribution.
- Validation and caveats: Positive C; actual series voltage division may depend on leakage and initial charge.
- Known-answer test: Two 100 µF in series -> 50 µF.
- Learn and cross-link: Charge storage and equivalent capacitance.

### 06.08 `inductor-network` (P2)
- Inputs: Uncoupled inductors in series/parallel, optional frequency.
- Calculation: Series sum; parallel reciprocal sum for ideal uncoupled inductors.
- Visualization: Coil network and equivalent inductance.
- Validation and caveats: Do not apply to magnetically coupled coils; reject negative L.
- Known-answer test: 10 mH || 10 mH -> 5 mH.
- Learn and cross-link: Inductance, coupling and saturation.

### 06.09 `voltage-divider` (P1)
- Inputs: Vin, upper R1, lower R2, optional load RL and tolerance.
- Calculation: Rbottom=R2||RL; Vout=Vin*Rbottom/(R1+Rbottom); compute dissipation and load current.
- Visualization: Editable schematic, current arrows, unloaded vs loaded comparison.
- Validation and caveats: Positive resistances; missing RL means open load; not a regulated power supply.
- Known-answer test: 10 V, 1 kΩ/1 kΩ, RL=1 kΩ -> 3.333 V.
- Learn and cross-link: Why loaded dividers droop.

### 06.10 `current-divider` (P1)
- Inputs: Total current and positive parallel branch resistors.
- Calculation: Ii=Itotal*(1/Ri)/sum(1/Rj).
- Visualization: Parallel current bars and branch arrows.
- Validation and caveats: Define source orientation; reject zero R unless separate short model.
- Known-answer test: 3 A into 100 Ω and 200 Ω -> 2 A, 1 A.
- Learn and cross-link: Branch currents and conductance.

### 06.11 `led-resistor` (P1)
- Inputs: DC source, series LED count, Vf per LED, target current, optional supply/Vf ranges.
- Calculation: R=(Vs-sum(Vf))/I; resistor P=I²R; suggest next higher verified preferred value; recalc actual current.
- Visualization: LED chain with headroom and resistor heat indicators.
- Validation and caveats: If headroom <=0 no valid resistor; Vf varies with current and temperature; never recommend exceeding datasheet current.
- Known-answer test: 5 V, Vf 2 V, 10 mA -> 300 Ω, 30 mW.
- Learn and cross-link: LED polarity, current limiting and resistor dissipation.

### 06.12 `resistor-power` (P1)
- Inputs: Current/voltage/resistance and user-entered rated power, ambient derating if known.
- Calculation: Compute dissipation with Ohm model; compare with specified derated power; estimate headroom.
- Visualization: Dissipation vs rating bar with explicit margin.
- Validation and caveats: Do not claim suitability without temperature, mounting and manufacturer derating.
- Known-answer test: 10 V across 1 kΩ -> 0.1 W.
- Learn and cross-link: Power rating and temperature derating.

### 06.13 `rc-transient` (P1)
- Inputs: R, C, source/initial voltages, time, charge/discharge mode.
- Calculation: Vc(t)=Vfinal+(Vinitial-Vfinal)*exp(-t/(RC)); I=(Vfinal-Vc)/R.
- Visualization: Charge curve with draggable time cursor, schematic and capacitor plate fill.
- Validation and caveats: Positive R/C; t>=0; ideal step, not a battery charge profile.
- Known-answer test: R=1 kΩ, C=100 µF, t=0.1 s -> 63.212% of step.
- Learn and cross-link: Time constants and transient response.

### 06.14 `rl-transient` (P2)
- Inputs: R, L, source voltage, initial current, elapsed time.
- Calculation: I(t)=V/R+(Iinitial-V/R)*exp(-tR/L).
- Visualization: Current rise curve, inductor voltage and steady state.
- Validation and caveats: R/L positive; ideal linear inductor; no saturation or switching-spike prediction.
- Known-answer test: R=10 Ω, L=100 mH -> tau=10 ms.
- Learn and cross-link: Inductor current continuity.

### 06.15 `capacitor-energy` (P1)
- Inputs: Capacitance and voltage.
- Calculation: Q=CV; E=0.5CV².
- Visualization: Charge and energy plots with warning for larger stored energies.
- Validation and caveats: Nonnegative C; stored energy can be hazardous even when supply disconnected; theoretical only outside bench boundary.
- Known-answer test: 1000 µF at 10 V -> 0.05 J.
- Learn and cross-link: Charge, energy and residual voltage.

### 06.16 `inductor-energy` (P2)
- Inputs: Inductance and current.
- Calculation: E=0.5LI².
- Visualization: Coil energy curve versus current.
- Validation and caveats: Ideal L; real saturation and thermal limits not modeled.
- Known-answer test: 10 mH at 2 A -> 0.02 J.
- Learn and cross-link: Magnetic storage and inductive loads.

### 06.17 `reactance-impedance` (P2)
- Inputs: Frequency, R, L, C, series RLC or individual component.
- Calculation: XL=2πfL; XC=1/(2πfC); Z=R+j(XL-XC); magnitude/phase via atan2.
- Visualization: Phasor plot, impedance chart and real/imaginary values.
- Validation and caveats: f>0 for capacitor formula; show DC limiting behavior separately.
- Known-answer test: 1 µF at 1 kHz -> XC≈159.155 Ω.
- Learn and cross-link: Complex impedance and phase.

### 06.18 `rc-filter` (P2)
- Inputs: Low/high-pass RC topology, R, C, input amplitude, frequency range.
- Calculation: fc=1/(2πRC); Hlow=1/(1+jωRC), Hhigh=jωRC/(1+jωRC).
- Visualization: Bode magnitude/phase charts and input/output waveforms.
- Validation and caveats: Positive R/C/f; unloaded ideal topology; avoid log zero.
- Known-answer test: R=1 kΩ, C=100 nF -> fc≈1591.55 Hz, gain≈-3.0103 dB at fc.
- Learn and cross-link: Cutoff, phase, passband and roll-off.

### 06.19 `rlc-resonance` (P2)
- Inputs: R, L, C, frequency sweep for series RLC.
- Calculation: f0=1/(2π√LC); Q=ω0L/R for series ideal circuit.
- Visualization: Resonance curve, adjustable damping and phasors.
- Validation and caveats: R/L/C positive; parallel topology not equivalent.
- Known-answer test: L=10 mH, C=100 nF -> f0≈5032.92 Hz.
- Learn and cross-link: Resonance, bandwidth and damping.

### 06.20 `signal-wave` (P2)
- Inputs: Sine/triangle/square, frequency, amplitude, offset, duty, phase.
- Calculation: T=1/f; sample analytic waveform; RMS numeric or analytic per supported waveform.
- Visualization: Virtual generator with time axis and measurement cursors.
- Validation and caveats: Bound sample count; mark aliasing, no actual signal output unless explicitly added later.
- Known-answer test: 1 kHz -> period 1 ms; zero-offset sine 2 V peak -> 1.414 V RMS.
- Learn and cross-link: Peak, peak-to-peak, RMS and sampling.

### 06.21 `pwm` (P2)
- Inputs: High/low level, frequency and duty cycle.
- Calculation: Vavg=D*Vhigh+(1-D)*Vlow; Vrms=sqrt(D*Vhigh²+(1-D)*Vlow²).
- Visualization: Pulse train and average line; 0%/100% cases.
- Validation and caveats: D in [0,1]; PWM is not regulated DC without suitable filtering.
- Known-answer test: 5 V/0 V, 25% duty -> avg 1.25 V, RMS 2.5 V.
- Learn and cross-link: Duty cycle, motor control concepts and LED dimming.

### 06.22 `adc-dac` (P2)
- Inputs: Resolution, reference, unipolar input and explicit quantizer convention.
- Calculation: Ideal bin width Vref/2^N; code=floor(Vin/bin width) saturated at 2^N-1 for selected model; DAC endpoint convention separate.
- Visualization: Quantization staircase, binary code and error.
- Validation and caveats: Reference positive, N bounded; real ADC calibration/nonlinearity not modeled.
- Known-answer test: 10-bit, 3.3 V -> 3.22265625 mV bin.
- Learn and cross-link: Sampling, quantization and reference voltage.

### 06.23 `opamp-gain` (P3)
- Inputs: Inverting/noninverting topology, resistors, input voltage and optional rail limits.
- Calculation: Av=-Rf/Rin or 1+Rf/Rg; output ideal gain×input.
- Visualization: Feedback schematic and ideal clipped illustration.
- Validation and caveats: Output swing, common mode, bandwidth and stability require exact datasheet; warn outside rails.
- Known-answer test: Rf=10 kΩ, Rin=1 kΩ inverting -> -10.
- Learn and cross-link: Feedback and virtual ground assumptions.

### 06.24 `bjt-switch-estimator` (P3)
- Inputs: Load current, drive voltage, Vbe assumption and forced beta from verified conditions.
- Calculation: Ib=Ic/forcedBeta; Rb=(Vdrive-Vbe)/Ib; estimate input and transistor dissipation if Vce(sat) supplied.
- Visualization: Switch schematic with model assumptions.
- Validation and caveats: Do not use hFE alone for saturation; GPIO limit/rating unknown blocks suitability claim.
- Known-answer test: 100 mA, forced beta 10 -> 10 mA base estimate.
- Learn and cross-link: Base drive and saturation.

### 06.25 `mosfet-loss` (P3)
- Inputs: Load current, Rds(on) at specified Vgs and temperature, duty; optional transition times and f.
- Calculation: Pcond≈I²Rds(on)D; rough hard-switching loss≈0.5VI(tr+tf)f when assumptions apply.
- Visualization: Conduction vs switching loss bars.
- Validation and caveats: Vgs(th) is not full enhancement; thermal/SOA/inductive transients not established.
- Known-answer test: 2 A, 50 mΩ, 100% duty -> 0.2 W conduction.
- Learn and cross-link: Gate drive, logic-level devices and thermal design.

### 06.26 `pullup-pulldown` (P2)
- Inputs: Rail voltage, pull resistance, leakage and optional bus capacitance.
- Calculation: Low-state current≈V/R; first-order rise time 10–90%≈2.197RC; compute leakage drop.
- Visualization: Switch input logic and rise-time plot.
- Validation and caveats: Check board logic thresholds and sinking current using exact datasheet.
- Known-answer test: 3.3 V, 10 kΩ -> 0.33 mA low-state current.
- Learn and cross-link: Floating inputs and open-drain signals.

### 06.27 `logic-level-check` (P2)
- Inputs: Driver VOH/VOL, receiver VIH/VIL, max input and supply, optional current.
- Calculation: High noise margin=VOHmin-VIHmin; low margin=VILmax-VOLmax.
- Visualization: Voltage threshold bands for both devices.
- Validation and caveats: Unknown rating yields unknown compatibility; no automatic claim that divider handles bidirectional bus.
- Known-answer test: VOHmin=2.9, VIHmin=2.0 -> 0.9 V high margin.
- Learn and cross-link: Logic thresholds and level translators.

### 06.28 `i2c-pullup` (P3)
- Inputs: Bus voltage, device VOLmax/IOL, bus capacitance, allowable 30–70% rise time.
- Calculation: Rmin=(Vdd-VOLmax)/IOL; Rmax=tr/(0.8473 Cbus) under lumped RC model.
- Visualization: Feasible resistor interval and rise-time curve.
- Validation and caveats: Use most restrictive verified device and mode; empty interval flagged.
- Known-answer test: tr=300 ns, C=100 pF -> Rmax≈3.54 kΩ.
- Learn and cross-link: Open-drain bus timing.

### 06.29 `uart-timing` (P2)
- Inputs: Baud rate, data bits, parity, stop bits and bytes.
- Calculation: Frame bits=1+data+parity+stop; nominal transmission time=frames*bits/baud.
- Visualization: Start/data/parity/stop waveform and frame decoding.
- Validation and caveats: No hardware communication; distinguish bit rate from payload rate.
- Known-answer test: 9600 baud, 8N1 -> 1.0417 ms per byte.
- Learn and cross-link: Serial communication framing.

### 06.30 `battery-runtime` (P1)
- Inputs: Nominal V, rated Ah/Wh, usable fraction, load W, efficiency.
- Calculation: Wh=V*Ah approximation; runtime=Wh*usableFraction*efficiency/loadW.
- Visualization: Energy depletion plot and optimistic/conservative scenarios.
- Validation and caveats: No runtime guarantee; zero load no finite estimate; account for rate, aging and temperature separately.
- Known-answer test: 12 V 7 Ah, 80% usable, 90% efficiency, 10 W -> 6.048 h.
- Learn and cross-link: Energy vs capacity and conversion loss.

### 06.31 `battery-topology-theory` (P2)
- Inputs: Identical abstract cells, series/parallel counts, nominal voltage/capacity.
- Calculation: Vpack=Ns*Vcell; Ahpack=Np*Ahcell; nominal Wh product.
- Visualization: Abstract cell topology only, not wiring instructions.
- Validation and caveats: No assembly, charging or BMS design; no suitability claim for real mismatched cells.
- Known-answer test: 3 series ×2 parallel, 3.6 V 2 Ah -> 10.8 V, 4 Ah, 43.2 Wh.
- Learn and cross-link: Series/parallel energy arithmetic.

### 06.32 `power-budget` (P2)
- Inputs: Rail voltage, load quantities, idle/run/peak current, duty, converter efficiency, source limit.
- Calculation: Sum concurrent load currents per rail; source watts=sum(output watts/efficiency); report peak scenario separately.
- Visualization: Power-flow diagram, per-rail table and headroom chart.
- Validation and caveats: Do not sum current across different voltages; inrush/stall and missing values require warnings.
- Known-answer test: 5 V 1 A plus 12 V 0.5 A -> 11 W output.
- Learn and cross-link: Multi-rail planning, peak current and efficiency.

### 06.33 `dc-converter-theory` (P2)
- Inputs: Ideal buck/boost mode, Vin, Vout, output current, efficiency assumption.
- Calculation: Buck D=Vout/Vin; boost D=1-Vin/Vout; Pin=Pout/eta; Iin=Pin/Vin.
- Visualization: Animated block diagram and ideal duty relation.
- Validation and caveats: CCM ideal duty only; no hardware design certification; unsupported ratios rejected.
- Known-answer test: 12 V to 5 V at 1 A, eta .9 -> Iin≈0.463 A.
- Learn and cross-link: Power conservation and switching regulators.

### 06.34 `linear-regulator` (P2)
- Inputs: Vin, Vout, load I, quiescent current, optional thetaJA and ambient.
- Calculation: P≈(Vin-Vout)I+Vin*Iq; efficiency=Pout/Pin; Tj≈Ta+P*thetaJA.
- Visualization: Heat and energy-flow visualization.
- Validation and caveats: Dropout, package, board and manufacturer conditions required; thermal estimate not proof.
- Known-answer test: 12 V to 5 V at 0.1 A, Iq=0 -> 0.7 W.
- Learn and cross-link: LDO headroom and thermal dissipation.

### 06.35 `wire-drop` (P2)
- Inputs: One-way length, conductor area or verified resistivity, DC current, temperature assumption.
- Calculation: Rloop=2ρL/A for equal outgoing/return conductors; drop=IRloop; loss=I²Rloop.
- Visualization: Round-trip wire schematic and drop percent.
- Validation and caveats: No ampacity or installation approval; use actual conductor/routing data; unit conversions explicit.
- Known-answer test: Rloop=.2 Ω, I=2 A -> .4 V drop, .8 W loss.
- Learn and cross-link: Cable resistance and power loss.

### 06.36 `motor-estimator` (P2)
- Inputs: User-entered run/stall current, voltage, duty, torque/speed if supplied.
- Calculation: Pelec=VI; ω=2πrpm/60; Pmech=τω; estimate efficiency only if consistent measured pair.
- Visualization: Motor load timeline and run/stall comparison.
- Validation and caveats: Do not infer stall from nominal current or claim motor can lift specified load without mechanical verification.
- Known-answer test: 12 V 0.5 A -> 6 W input; 60 rpm -> 2π rad/s.
- Learn and cross-link: Motor characteristics, peak load and driver selection.

### 06.37 `gear-ratio` (P2)
- Inputs: Driver/driven teeth or ratio, input speed and optional torque/efficiency.
- Calculation: Nout=Nin*(Zdriver/Zdriven); Tout≈Tin*(Zdriven/Zdriver)*eta.
- Visualization: Animated meshing gears with speed and direction labels.
- Validation and caveats: Positive tooth counts; no structural strength/backlash guarantee.
- Known-answer test: 10/40 teeth, 120 rpm input -> 30 rpm output.
- Learn and cross-link: Mechanical reduction and torque tradeoff.

### 06.38 `energy-cost` (P1)
- Inputs: Device W, count, hours/day, days, manually entered tariff.
- Calculation: kWh=sum(W*count*h*days)/1000; cost=kWh*tariff under flat-rate assumption.
- Visualization: Daily/monthly energy bars and scenario comparison.
- Validation and caveats: No live tariff or utility bill claim; distinguish kW from kWh.
- Known-answer test: 100 W × 5 h/day × 30 days -> 15 kWh.
- Learn and cross-link: Energy consumption and operating cost.

### 06.39 `ac-power-theory` (P4)
- Inputs: RMS V/I, power factor and phase for sinusoidal single-phase model.
- Calculation: S=VrmsIrms; P=S*cosφ; Q=S*sinφ with signed convention.
- Visualization: Power triangle and phase-shifted waveforms.
- Validation and caveats: Theory only; no mains work or wiring recommendations; nonlinear loads require true power factor treatment.
- Known-answer test: 120 V RMS, 2 A, PF=.8 -> 240 VA, 192 W.
- Learn and cross-link: Real, reactive and apparent power.

### 06.40 `three-phase-theory` (P4)
- Inputs: Balanced sinusoidal line-line RMS voltage, line current, PF.
- Calculation: S=√3 VLL IL; P=S*PF; Q under sinusoidal phase convention.
- Visualization: Three phase waveforms and abstract power triangle.
- Validation and caveats: No installation instructions; imbalance and harmonics outside scope.
- Known-answer test: 400 V, 10 A, PF=.8 -> about 5.543 kW.
- Learn and cross-link: Balanced three-phase power.

### 06.41 `transformer-theory` (P4)
- Inputs: Ideal primary/secondary turns ratio and source RMS voltage, optional load.
- Calculation: Vs/Vp=Ns/Np; ideal current ratio inverse; power conserved.
- Visualization: Magnetic coupling concept animation.
- Validation and caveats: No winding instructions, mains transformer design or isolation claim.
- Known-answer test: 10:1 primary:secondary, 12 V primary -> 1.2 V secondary ideal.
- Learn and cross-link: Turns ratios and real losses.

### 06.42 `measurement-uncertainty` (P2)
- Inputs: Reading, percent-of-reading, digit counts, resolution, optional repeated readings.
- Calculation: Limit≈abs(reading)*percent/100+digits*resolution for specified meter convention.
- Visualization: Reading interval, uncertainty bar and repeat table.
- Validation and caveats: Do not equate manufacturer limit with statistical confidence; use exact range and conditions.
- Known-answer test: 5 V, ±(1%+2 digits), 0.01 V resolution -> ±0.07 V.
- Learn and cross-link: Instrument resolution vs accuracy.

## 07. Component encyclopedia — Learn before building
- Use curated, source-linked educational records grouped by passive, semiconductor, power, sensor, actuator, connector, protection, development board and instrument.
- Each family has a definition, symbol, operating principle, package examples, applications, common misconceptions, failure modes and links to calculators.
- Separate generic family pages from exact manufacturer part records; generic illustrations must not imply pin assignments or verified ratings.
- Search by name, abbreviation, symbol, function, package and exact part number; expose aliases without duplicate records.
- Compare up to four exact parts by compatible attributes; missing values remain unknown, not zero.
- Show source, revision and conditions next to each value; permit a user to manually record values from a datasheet without modifying the canonical catalog.
- Add component to maker BOM, open its relevant calculation or experiment, and bookmark reference page.
- Include original SVG schematic illustrations with labels and accessible descriptions; package drawings are illustrative, not footprints.
- Support component terminal highlighting by pointer, focus or keyboard list selection; no interaction depends solely on hover.

| Family | Required educational content | Interactive feature |
|---|---|---|
| Resistor | Resistance, tolerance, power, TCR, axial/SMD | Band decoder, power curve |
| Potentiometer | Wiper, taper, divider vs rheostat | Wiper slider and divider output |
| Capacitor | Dielectric, polarity, ESR, voltage, leakage | Charge visualization and code decoder |
| Inductor | Inductance, DCR, saturation, current ratings | Magnetic energy concept and transient plot |
| Diode | Anode/cathode, forward curve, reverse ratings | Simplified I–V curve with assumptions |
| LED | Vf, current, brightness, thermal conditions | Series resistor estimator and labeled polarity |
| Zener diode | Breakdown region, regulation assumptions | Educational curve, no universal voltage claim |
| BJT | Emitter/base/collector, gain and saturation | Symbol inspector and switch model |
| MOSFET | Gate/source/drain, threshold vs enhancement | Ideal switch and loss estimates |
| Op-amp | Inputs, feedback, supply rails and output limits | Ideal gain topology viewer |
| Relay | Coil, contacts, normally open/closed | Virtual contact state and conceptual isolation |
| Switch/button | Pole, throw, bounce, normal state | Toggle and simulated debounce trace |
| Fuse/protection | Current vs time, interrupt ratings | Datasheet curve explanation only |
| DC motor | Run/stall, torque, speed, driver dependency | Load profile and speed/gear visualization |
| Servo | Control pulses, supply/current, travel limits | Generic pulse/angle model with calibration |
| Stepper | Steps, microsteps, torque-speed tradeoffs | Step sequence animation; no universal pinout |
| Pump/fan | Flow, head/pressure, speed, duty and stall | User-supplied operating curve explorer |
| Thermistor | NTC/PTC, resistance vs temperature | Curve using verified parameters, not medical sensing |
| LDR | Light-dependent resistance, nonlinearity | Illustrative light/voltage response |
| Hall sensor | Magnetic field and sensor type | Abstract magnet/response demo |
| Pressure/level sensor | Range, output type, calibration | User-supplied calibration points and error |
| Regulators | Linear/switching, efficiency and ripple | Ideal block diagram and energy flow |
| Connectors | Polarity, pin count, current, mating family | Labeled exact-part pin view when verified |
| Development boards | MCU, supply, GPIO, interfaces | Board-specific selectable pin explorer |
| Test instruments | DMM, scope, generator, bench supply | Virtual instrument tutorials |

## 08. Exact part records and datasheet reader
- Seed generic family records first; do not promise an exhaustive global part catalog.
- Candidate exact parts for source review: 1N4148, 1N4007, 2N3904, 2N2222 variants, 2N7000, NE555, LM358 variants and common ESP32 boards.
- A shared part number can have different manufacturer/package/revision characteristics; key by manufacturer plus MPN plus package plus revision when necessary.
- Store manufacturer datasheet URL and document revision, package, terminal map, minimum/typical/maximum ratings and test conditions.
- Show absolute maximum ratings separately from recommended operating conditions; never present absolute maximum as a target.
- Do not duplicate restricted datasheet tables or photographs; use licensed assets or original graphics and link to the original source.
- Permit opening external datasheet in new tab; no arbitrary PDF rendering or downloads by default.
- Provide a guided reading checklist: identify exact part; package and pinout; recommended supply; load and timing; thermal limits; tolerances; application conditions.
- User can create a private manual part record and explicitly mark each entered value unverified until reviewed.
- No automatic inference of a component's pinout from its symbol, package appearance, family name or AI-generated image.

## 09. Experiment catalog and lesson workflow
Each lesson has a goal, prerequisites, simulation-only badge, model schematic, controls, predicted result, run/step action, observation log, explanation, quiz and related tools. Do not require physical hardware. Separate virtual experiment from optional supervised low-energy bench activity.

| Lesson ID | Virtual experiment | Learner task | Evidence of understanding |
|---|---|---|---|
| E01 | Ohm law | Change resistance at fixed voltage | Explain slope of I vs V |
| E02 | Series/parallel | Compare equivalent resistance | Predict branch current |
| E03 | LED | Change source and series resistor | Explain current limit and dissipation |
| E04 | Divider | Attach virtual load | Predict voltage droop |
| E05 | RC charge/discharge | Change time constant | Measure 63.2% step at tau |
| E06 | RL current | Change inductance | Explain continuity of current |
| E07 | Filter | Sweep frequency | Identify cutoff and phase |
| E08 | PWM | Change duty | Distinguish average from RMS |
| E09 | ADC | Vary input near code boundary | Explain quantization |
| E10 | Pull-up | Open/close input | Explain floating logic |
| E11 | Motor | Change load model | Explain run vs stall budget |
| E12 | Sensor | Enter calibration points | Compare measured and estimated values |
| E13 | Fault diagnosis | Toggle open resistor/ideal short in virtual circuit | Use readings to narrow fault |
| E14 | Power rails | Toggle simultaneous loads | Identify peak supply requirement |
| E15 | Debounce | Compare raw and filtered button events | Explain false transitions |
| E16 | Relay logic | Toggle ideal coil state | Distinguish control and contact sides |

- Begin with Predict → Run → Observe → Explain; learner can skip to explore mode.
- Offer fixed, repeatable presets; reset restores model and clock.
- Graph markers support dragging and numeric time/frequency entry; keyboard step buttons offer equivalent operation.
- Simulated fault is labelled prominently and never suggests creating a real short or bypassing protection.
- Progress is local, optional and exportable; no external tracking or invented certificates.
- Store learner notes as plain text; treat imported notes as untrusted data, not executable instructions.

## 10. Virtual instrument bench
- Build one coordinated signal workspace: virtual signal generator, oscilloscope, digital multimeter, and virtual DC supply.
- Use explicit SIMULATED label on all readouts, probes and traces; never imply measurement from hardware.
- Oscilloscope: two channels, volts/div, time/div, trigger level and slope, cursors, pause, autoscale, reset and accessible sample table.
- Time-domain plots must use real sample values from model, not a decorative sine curve unrelated to inputs.
- Show a stationary trace when triggered and valid; if no crossing exists show no-trigger status rather than fake lock.
- Display frequency, peak-to-peak, mean and RMS only for valid sampling window and supported measurement method.
- Warn when sampling rate is insufficient for selected waveform; cap sample count and preserve CPU responsiveness.
- Generator: sine, square and triangle, frequency, amplitude convention, offset, duty and phase; no speaker output required.
- Multimeter virtual voltage mode reads between two nodes; virtual current mode uses explicitly inserted ideal branch sensor, never implies placing a real ammeter across a supply.
- Virtual resistance mode operates on de-energized supported resistive network; invalid energized selection returns warning.
- Virtual supply: source voltage and current-limit indication; do not implement current-limit behavior unless solver supports it; otherwise label model ideal.
- For actual bench instrument guidance, teach terminology and point to manufacturer manual; no live mains measurements.
- Preset instrument panel is accessible without dragging cables; include node dropdowns and clear readout text.
- Provide CSV export with time seconds, channel volts, sample frequency and simulation metadata.

## 11. Embedded boards and pin explorer
- Begin with one explicitly identified ESP32 development board revision plus one Arduino-compatible board only after source verification.
- Do not conflate ESP32 classic, S2, S3, C3, C6 or modules with different GPIO mappings.
- Board view shows top-side SVG, orientation marker, labelled connector pins and exact board model/revision.
- Select a pin from graphic or accessible table; reveal GPIO number, power/ground, input/output capabilities, special functions and restrictions if verified.
- Distinguish physical header position, chip GPIO identifier and firmware alias.
- Flag strapping/boot pins, input-only pins, flash-connected pins, ADC constraints and reserved pins only using exact official sources.
- Record logic voltage and recommended supply separately; do not infer 5 V tolerance from USB connector or board supply input.
- Add pin assignment table for project, with selected role, direction, protocol, source and review state.
- Detect duplicate assignments unless documented shared bus; detect power pin as GPIO, incompatible output role, board revision mismatch, missing ground reference in diagram.
- Provide conceptual UART, I²C, SPI, PWM and ADC learning pages; no runtime serial connection or automatic firmware upload in first release.
- Export pin assignment CSV and code comments/constants for verified assignments only; unassigned values remain TODO rather than guessed pin numbers.
- Show conflict summary and unresolved datasheet checks before prompt export.

## 12. Constrained circuit sandbox — P3
- Scope the first editor to linear DC networks of resistors, independent voltage/current sources, ground and ideal open/closed switches; meters are read-only observations.
- Exclude transistor models, real battery electrochemistry, switching converters, inductive flyback, arbitrary nonlinear circuits and transient SPICE from this release.
- Node identity must arise from explicit terminal connections; visual wire crossings are not junctions unless a junction is created.
- Store symbol position and rotation separately from electrical net connectivity.
- Support add, select, move, rotate, connect, disconnect, delete, undo/redo, zoom, pan, grid snap, fit and reset.
- Provide keyboard terminal connection flow and tabular netlist editor as alternatives to canvas drag.
- Use modified nodal analysis: conductance matrix with voltage-source branch unknowns, ground reference and RHS current convention.
- Use scaled partial pivoting or a reviewed linear algebra implementation; reject singular/ill-conditioned systems with actionable diagnostics.
- Detect disconnected subnetworks, missing reference, ideal source conflicts, unsupported component and invalid numeric values.
- Cap initial model at 100 nodes and 200 elements; set limits from profiling; do not freeze UI on imported oversized project.
- Run calculation in worker when required; discard stale results by request/revision ID.
- Report node voltages, element currents with reference directions, power with passive sign convention and residual checks.
- Check KCL residuals and net power balance with absolute+relative tolerances; never present a failed solution as converged.
- Animate flow using solved current direction, with explicit nonphysical visual speed; pause under reduced motion.
- Example fixtures: single resistor loop, parallel resistors, loaded divider, bridge with equal arms, floating island, conflicting voltage sources.
- Import/export versioned graph JSON; do not accept arbitrary executable SPICE control statements.
- Offer restricted textual netlist export for supported primitives only, with syntax documentation and ground mapping.
- Real SPICE integration is future work: verify licence, WASM sandbox, model availability, numerical validation and size before enabling.

## 13. Maker Studio — project workspace architecture
- The maker workspace is a real local project manager, not a text box with a fake AI response.
- Dashboard shows project cards, phase, last edited date, completion from actual checklist, cost estimate and unresolved review items.
- Provide create blank project, select template, duplicate, rename, archive, restore, export/import and delete with confirmation.
- Project phases: Idea → Research → Design → Virtual test → Review → Physical prototype → Measurement → Revision.
- Phase progress is manually reviewed and does not certify the project as safe or build-ready.
- Tabs: Overview, Requirements, Components/BOM, Power, Board/Pins, Logic, Diagram, Calculations, Tests, Notes, AI Prompt.
- Overview: goal, environment, constraints, skill level, intended budget, desired output, selected template and links to next tasks.
- Requirements: functional requirements, timing, fail state, constraints, open questions, priority and acceptance conditions.
- BOM: item ID, exact part or family, quantity, role, user-entered unit cost, currency, supplier link, availability status, datasheet and review state.
- Distinguish owned/need-to-buy/unknown; calculate subtotal only from available manual prices and show missing costs count.
- No automatic live price or market availability; user can enter BDT or chosen currency, never combine currencies silently.
- Power: rails, loads, operating modes, idle/run/peak currents, simultaneous groups, conversion losses, source budget and unknown ratings.
- Board/Pins: exact verified profile or custom unverified profile, assignment conflicts, protocol groups and logic compatibility review.
- Logic: state-machine blocks, event triggers, delays, manual overrides, sensor validation, error states and deterministic transitions.
- Diagram: block-level architecture with power, signal and mechanical links, clearly not an electrical netlist unless explicitly supported and verified.
- Calculations: saved tool input/result snapshots with formula version, assumptions, unit system, source and date.
- Tests: expected outcome, method, simulated vs physical, actual measurement, pass/fail/not tested, evidence notes and revision.
- Notes: design decisions, alternatives, unanswered questions, references and manual observations; plain text or safely rendered Markdown.
- Project summary distinguishes incomplete, review required and documentation ready; never uses a blanket safety PASS.
- Use IndexedDB for structured projects; save after bounded debounce, flush on explicit save, show last persisted time and storage failure.
- Projects work without sign-in; export complete backup as JSON and human-readable Markdown.
- Duplicate projects create new IDs and preserve source snapshots; archive must be reversible; delete affects only selected project.

## 14. Hobby-project template catalog
- Templates are editable starting points with blank/unverified actual ratings rather than turnkey hardware instructions.
- Each template provides conceptual architecture, required subsystems, likely component families, tool links, assumptions, state machine, risks and verification checklist.
- Templates do not promise physical performance or certify wiring; real component selection is reviewed against datasheets.

| Template | Project concept | Recommended linked tools |
|---|---|---|
| M01 | LED desk-light controller | LED resistor, PWM, power budget |
| M02 | ESP32 temperature/humidity monitor | Board explorer, pull-up, battery runtime, calibration |
| M03 | Automatic aquarium liquid-feed dosing planner | Pump load, timing, power budget, volume calibration |
| M04 | Dry-feed auger controller | Motor, gear ratio, power budget, state machine |
| M05 | Chicken feeder with gate + auger | Motor/servo planning, scheduling, interlock, jam detection |
| M06 | Plant irrigation monitor | Sensor calibration, pump budget, manual override |
| M07 | Mini weather station | Sensor records, logging, energy budget |
| M08 | Low-voltage fan controller | PWM, motor estimate, thermal assumptions |
| M09 | Water-level alert | Sensor calibration, logic, virtual fault tests |
| M10 | Servo-controlled model mechanism | Pulse model, travel limit, peak current review |
| M11 | Mini line-following robot | Motor budget, sensors, control states |
| M12 | USB-powered sensor logger | Power budget, UART framing, data export |
| M13 | Digital timer/stopwatch | Timing, input debounce, state transitions |
| M14 | Battery-powered remote sensor | Runtime, sleep/active duty, source review |
| M15 | Virtual bench alarm/notification model | Logic compatibility, thresholds, debounce |
- Template catalog filter: beginner/intermediate/advanced, sensor/motor/lighting/automation, budget range if manually specified, available tools.
- Each template has Learn prerequisites, Plan project, Preview workflow and Review hazards sections.
- No unsupervised mains switching, lithium-cell assembly, automatic chemical dosing, or high-energy hardware templates.

## 15. Worked maker example — automatic feeder controller
- Use a conceptual low-voltage hobby system with ESP32, controller supply, a driver, motor/auger and optional gate actuator; exact parts remain to be selected.
- User enters target feed per event, number of events per day, number of channels, maximum run duration, manual control behavior and environmental constraints.
- Calibration table: measured mass dispensed, run duration, trial count, sample mean and variation; do not assume RPM determines mass flow.
- For a liquid-dose variant, record measured volume per pulse/run, priming behavior, backflow risks and repeatability; avoid asserting precise delivery without calibration.
- Power table: separate controller and actuator rails; require measured or datasheet run/peak/stall current and simultaneous load assumptions.
- State flow: Idle → Precheck → Open gate if present → Dispense → Stop → Close gate → Verify → Idle; error routes to Fault/Stop.
- Separate logical actuator commands from physical driver implementation; output should not select an actual driver or pin automatically.
- Include timeout, jam/blocked detection where sensor is available, no-feedback warning, manual stop, unexpected reset handling and missed schedule policy.
- For multiple channels, user specifies sequential or concurrent dispensing; compare peak rail load and total cycle duration.
- Require review of food-contact suitability, cleaning, moisture, enclosure, fail-safe mechanics and calibration before real use.
- Generate BOM categories: controller, appropriate rated power source, driver, motor/actuator, sensor if required, enclosure, connectors and mechanical feed path; exact values TBD until verified.
- Produce virtual test cases: scheduled event, manual stop, sensor unavailable, actuator timeout, restart during dispense, power interruption and empty reservoir indication if equipped.
- Save calculations with assumptions; user can reopen motor estimator, power budget and calibration table from the project.
- The output is a design brief and firmware planning prompt, not a validated wiring diagram or a guarantee of animal feeding reliability.

## 16. Deterministic AI prompt builder (no API)
- User chooses target: firmware development, electronics design review, project documentation, component selection research, simulation planning or test-plan generation.
- User selects output style: concise brief, detailed engineering specification, structured Markdown or JSON context.
- Provide template version and preview; enable editing generated text without modifying stored source data until user explicitly saves it.
- Include only selected project fields and user-approved notes; default exclude private notes and supplier URLs from external AI context.
- Insert missing fields explicitly as UNKNOWN / REQUEST USER / VERIFY DATASHEET, never fabricate values.
- Build output using pure typed template functions with deterministic section order; no network call and no implication of model reasoning.
- Show a readiness checklist: goal, constraints, exact board, power data, input/output roles, fail states, review needs, test plan.
- Permit export even with missing fields, but label as research/review prompt, not implementation-ready hardware plan.
- Allow copy to clipboard, download `.md` and export JSON; user pastes into their chosen AI service.
- Provide a clear preview of what will be shared before external use; external service privacy is outside OpenLab control.
- Prompt text must explicitly tell external AI to validate component data, not to infer exact pinouts or certify safety, and separate proposed from verified details.

### Generated prompt format
```markdown
# Project: {{title}}
## Role and goal
Act as an embedded/software engineer and electronics reviewer. Help design the stated low-voltage project, not a production-certified device.
## Context and constraints
{{goal}} / {{environment}} / {{budget}} / {{skillLevel}}
## Requirements and acceptance criteria
{{requirements}}
## Verified hardware and unknowns
{{bomWithProvenance}}
## Power and logic compatibility
{{railSummary}} / {{pinAssignments}} / {{unresolvedRatings}}
## Operating states and failures
{{stateMachine}} / {{failureHandling}}
## Calculation snapshots and assumptions
{{calculationSnapshots}}
## Requested deliverables
{{selectedDeliverables}}
## Verification and safety boundary
Distinguish assumptions from datasheet-backed facts. Ask for missing component ratings. Do not infer wiring, pinouts or mains suitability. Provide simulation/test steps and mark untested claims.
```
- Example requested firmware deliverables: architecture, modular file structure, configuration schema, state machine, timing abstraction, unit tests, mocked hardware interfaces and manual verification checklist.
- Example review deliverables: missing ratings, alternatives by verified specifications, power budget gaps, pin conflicts and safe review questions.
- Test template escaping: braces inside user notes remain literal; newlines preserve formatting; no execution of embedded HTML/scripts.

## 17. Scientific source registry and licensing
- Candidate source: DigiKey resistor code reference https://www.digikey.com/en/resources/conversion-calculators/conversion-calculator-resistor-color-code
- Candidate source: Analog Devices educational filter reference https://wiki.analog.com/university/courses/engineering_discovery/lab_5
- Candidate source: Espressif GPIO documentation https://docs.espressif.com/projects/esp-idf/en/latest/esp32/api-reference/peripherals/gpio.html
- Candidate source: Espressif hardware design guidelines https://docs.espressif.com/projects/esp-hardware-design-guidelines/en/latest/esp32/schematic-checklist.html
- Candidate source: Fluke measurement safety overview https://www.fluke.com/en/learn/blog/safety/multimeter-guide
- Candidate source: TI manufacturer application notes and exact component datasheets https://www.ti.com/
- Candidate source: official Arduino board hardware documentation https://docs.arduino.cc/hardware/
- Candidate source: BIPM SI brochure https://www.bipm.org/en/publications/si-brochure
- Verify exact source revision, retrieved date, scope, license and redistribution permission before publishing copied data or assets.
- Source URLs are starting points; source listing does not mean all formula tables, parts, pinouts or images are validated.
- Use original diagrams and formulas with independent verification; link to manufacturer documentation rather than copying large tables.
- Record source per property and distinguish measured, typical, min/max, assumed, user-entered and derived.

## 18. TypeScript contracts
```ts
type Stage = 'P0'|'P1'|'P2'|'P3'|'P4';
type Evidence = 'datasheet'|'derived'|'assumed'|'user-entered'|'unknown';
type SourceRef = { id: string; url: string; title: string; revision?: string; accessedAt: string; license?: string; locator?: string };
type Quantity = { valueSI: number; dimension: string; unit: string };
type PropertyValue = { value: number|string|null; unit?: string; evidence: Evidence; condition?: string; sourceIds: string[] };
type Issue = { code: string; level: 'error'|'warning'|'info'; message: string; field?: string };
type CalcResult<T> = { status: 'ok'; output: T; issues: Issue[]; assumptions: string[]; modelVersion: string } | { status: 'invalid'|'unsupported'; issues: Issue[] };
interface ToolDefinition { id: string; title: string; stage: Stage; category: string; keywords: string[]; route: string; sourceIds: string[]; modelVersion: string; }
interface PartRecord { id: string; family: string; manufacturer?: string; mpn?: string; package?: string; revision?: string; properties: Record<string,PropertyValue>; sourceIds: string[]; }
interface Rail { id: string; label: string; voltageV: number; maxCurrentA?: number; efficiency?: number; sourceIds: string[]; }
interface Load { id: string; railId: string; partId?: string; quantity: number; idleA?: number; runA?: number; peakA?: number; duty?: number; group?: string; evidence: Evidence; }
interface PinAssignment { id: string; boardId: string; headerPinId: string; functionName: string; direction: 'input'|'output'|'bidirectional'; review: 'unknown'|'reviewed'|'conflict'; }
interface CalculationSnapshot { toolId: string; modelVersion: string; inputs: unknown; result: unknown; sourceIds: string[]; createdAt: string; }
interface MakerProject { schemaVersion: number; id: string; title: string; goal: string; createdAt: string; updatedAt: string; rails: Rail[]; loads: Load[]; pinAssignments: PinAssignment[]; calculations: CalculationSnapshot[]; }
```
- Extend types with requirements, BOM entries, tests, notes and state transitions during implementation; no any-based dumping of UI state.
- Use discriminated unions for valid/invalid result, simulation component type and project phase.
- Parse runtime imported data using explicit schemas; TS interfaces alone do not validate JSON.
- Numeric strings from input are parsed strictly; never use eval, Function or uncontrolled expression execution.
- Store model versions in saved results so old estimates are not silently relabelled as recalculated.
- Use SI canonical dimensions; reuse shared conversion helper only when already present or explicitly approved, never import OL-02 private code.

## 19. File structure and implementation ownership
```text
apps/web/src/modules/electronics-toolbox/
  manifest.ts
  routes.tsx
  pages/
    LabOverviewPage.tsx
    CalculatorCatalogPage.tsx
    CalculatorPage.tsx
    ComponentLibraryPage.tsx
    ComponentDetailsPage.tsx
    ExperimentPage.tsx
    InstrumentBenchPage.tsx
    BoardExplorerPage.tsx
    MakerDashboardPage.tsx
    MakerWorkspacePage.tsx
    PromptBuilderPage.tsx
    CircuitSandboxPage.tsx
    SourcesPage.tsx
  components/
    CalculatorWorkspace.tsx
    NumericWithUnit.tsx
    FormulaPanel.tsx
    EngineeringWarning.tsx
    ComponentSymbol.tsx
    ResistorBandEditor.tsx
    SchematicCanvas.tsx
    TracePlot.tsx
    ScopeControls.tsx
    PinInspector.tsx
    PowerRailTable.tsx
    ProjectNavigation.tsx
    PromptPreview.tsx
  domain/
    units.ts
    validation.ts
    calculators/
      ohmsLaw.ts
      resistorCodes.ts
      networks.ts
      transients.ts
      filters.ts
      signals.ts
      semiconductors.ts
      power.ts
      embedded.ts
      electricalTheory.ts
    solver/
      netlist.ts
      mna.ts
      residuals.ts
    maker/
      projectSchema.ts
      powerBudget.ts
      pinConflicts.ts
      promptTemplates.ts
  data/
    toolRegistry.ts
    componentFamilies.ts
    parts/
    boards/
    lessons/
    projectTemplates/
    sources.json
  persistence/
    projectRepository.ts
    migrations.ts
  workers/
    solver.worker.ts
  styles/
    electronics.module.css
  tests/
    fixtures/
    calculators.test.ts
    solver.test.ts
    maker.test.ts
    imports.test.ts
```
- Use existing app registry and naming conventions if actual repository differs; document deviations before changing platform structure.
- Group related calculation functions logically; split files only for independently maintainable concerns.
- Keep pure domain functions independent of JSX, DOM, persistence and external services.
- Route coordinators assemble feature components; no page-level monolith with duplicated formulas.
- Use original SVG for component/schematic symbols; Canvas optional for dense traces; no mandatory 3D dependency.
- Prefer existing charting and shared control primitives; no duplicate component system or unapproved package installations.
- Import module chunks lazily; P3 solver code and board assets are not required for P1 calculator route.

## 20. Local storage, import/export and security
- localStorage for lightweight preferences; IndexedDB for projects and saved snapshots with explicit schema version.
- Store no credentials, API keys or real device secrets; warn users not to put Wi-Fi passwords or tokens into prompts or project notes.
- Use bounded JSON import (initial 5 MiB, 1000 project records maximum subject to profiling) with schema validation and preview.
- Reject prototype-pollution keys, invalid IDs, nonfinite numbers, oversized arrays and invalid enum values; ignore no fields silently when schema migration is needed.
- Never execute imported code, SVG scripts, netlist directives or Markdown HTML; render text safely.
- Validate external URLs to http/https only; safe new-tab behavior; no automatic loading of untrusted remote assets.
- CSV export escape formula-like user text in spreadsheet-facing cells; preserve signed numeric values as numeric where appropriate.
- Provide clear JSON backup, Markdown project report and BOM CSV; exports use Blob URLs with cleanup.
- Handle blocked storage, quota, private browsing, migration failure and concurrent edits without claiming save success prematurely.
- No hidden synchronization or external transmission of project data; offline and persistence are different guarantees.

## 21. Accuracy, performance and accessibility gates
- Reject NaN, Infinity, divide-by-zero and unsupported model conditions before rendering results; explicit limiting states where defined.
- Use appropriate numerical scale and tolerance for near-zero; compare fixture values using absolute plus relative tolerances.
- Use bounded inputs and sample count; plot at most 4096 points initially and profile on modest hardware.
- Worker handles large solve/sweep workloads; cancellation and stale result protection required.
- Keep graphs responsive and pause animation when tab hidden or reduced motion selected.
- Target WCAG 2.2 AA: contrast, text zoom/reflow, labelled fields, focus visibility, keyboard operability, status messages and non-color encodings.
- Virtual diagrams include textual circuit description, terminal connectivity and output table.
- Verify at 360, 390, 768, 1024, 1440 and 1920 px widths plus 200% zoom; no accidental document horizontal overflow.
- Use shared semantic tokens and run contrast audits in both themes; don't claim accessibility based on mockups.
- No continuous live region spam while sliders move; announce committed results or explicit run summaries.
- Maintain responsive text inputs during simulation; use profiling and bundle reports before declaring performance PASS.

## 22. Additional acceptance tests beyond per-tool fixtures
| ID | Case | Expected result |
|---|---|---|
| T01 | Empty and partial numeric input | Inline invalid/pending state; no fake zero |
| T02 | Exponent and prefix parsing | Correct SI value for supported notation |
| T03 | Change displayed units repeatedly | Canonical quantity unchanged |
| T04 | Very small/large valid values | Stable notation and bounded graph |
| T05 | Contradictory Ohm inputs | Validation issue, no misleading result |
| T06 | LED supply below Vf | No valid resistor result |
| T07 | Divider load omitted vs present | Open-load and loaded models distinct |
| T08 | Capacitor charge t=0 and t>>tau | Initial/final limits match model |
| T09 | PWM duty 0 and 100% | Constant low/high waveform |
| T10 | ADC exact upper endpoint | Saturated last code per model |
| T11 | Missing part ratings | Unknown compatibility, not pass |
| T12 | MOSFET threshold only | No inferred Rds(on) or suitability |
| T13 | Mixed rail voltages | Sum watts, not currents across rails |
| T14 | Unknown motor peak current | Warning and incomplete budget |
| T15 | Ambiguous board model | Require explicit revision selection |
| T16 | Duplicate GPIO assignment | Conflict except reviewed shared bus |
| T17 | Simulation floating island | Diagnostic, no invalid solve |
| T18 | Contradictory ideal sources | Singular/inconsistent diagnostic |
| T19 | Valid solver network | KCL and power residual within tolerance |
| T20 | Crossed but unjoined wires | Separate nets retained |
| T21 | Undo/redo connection | Electrical topology restored |
| T22 | Keyboard-only diagram interaction | Select/connect/inspect equivalent |
| T23 | No oscilloscope trigger crossing | Honest no-trigger display |
| T24 | Oversized import | Reject before expensive processing |
| T25 | Malicious Markdown/JSON | Inert text and schema rejection |
| T26 | Project storage denied | Visible unsaved state, export option |
| T27 | Import older schema | Preview migrated data; no silent loss |
| T28 | Duplicate project | New ID, independent subsequent edits |
| T29 | Prompt with unknown pinout | UNKNOWN and review instructions |
| T30 | Prompt private-note exclusion | No excluded text in export |
| T31 | Reset calculator | Projects and favorites unaffected |
| T32 | Mobile inspector | Operable at 360 px with no hidden controls |
| T33 | Reduced motion | No unnecessary looping animation |
| T34 | Light/dark contrast | Test actual controls, focus and charts |
| T35 | Static deep link refresh | Host returns app and correct route |
| T36 | Network disabled after cached load | Only explicitly offline-supported tools available |
| T37 | No AI API configured | Prompt builder still fully functional |
| T38 | Worker result arrives after newer edit | Ignore stale response |
| T39 | Cost missing or mixed currencies | Partial total or explicit conversion required |
| T40 | Project export/import round trip | Preserve validated data and evidence |
- Add unit, integration and browser tests; report actual commands and pass/fail counts, not invented test results.
- Review dimensional correctness and domain limitations independently from UI tests.
- Verify manufacturer data and assets separately; NOT TESTED when no hardware or source review was performed.

## 23. Visual reference regeneration instructions
- Regenerate a fresh reference image for OL-03; do not reuse the periodic-table layout or pretend images are functional UI.
- Design a high-resolution 16:9 desktop screenshot of OpenLab Electronics & Electrical Engineering Toolbox, following shared navy scientific-workspace tokens, compact 4–8 px radii and legible controls.
- Show one coherent Maker Studio project with a left navigation rail (Calculators, Components, Experiments, Instruments, Boards, Maker Studio), central conceptual ESP32 feeder block diagram and right inspector for power rails, component details and unknown ratings.
- Include a bottom tab strip for BOM, simulation, firmware states, tests and AI prompt. Use clear labels such as 'Concept diagram', 'Simulated', 'Needs review' and 'Export prompt'.
- Prefer large readable hierarchy over a collage of tiny text; realistic instrument panels, schematic lines, original icons, no gratuitous gradients or glows.
- Use a neutral example without exact unverified board pin labels or wiring. Any data shown is illustrative, not a verified schematic.
- Optional subsequent reference: standalone virtual oscilloscope workspace; resistor decoder and component encyclopedia; mobile maker project layout; light theme.
- Image generation is design guidance only. Translate geometry and tokens into actual components; do not embed screenshot as the app or trust image-generated equations and pinouts.

## 24. AI coding handoff and staged execution
- Start by inspecting actual repo, existing module contracts, design system and package lock; report differences and propose minimal integration plan.
- Produce registry/schema and source plan first; implement core calculations as testable functions before adding visualizations.
- Phase A: route registration, overview, P1 calculators, shared input/result/diagram patterns and tests.
- Phase B: component encyclopedia, source records, P1 lessons and accessibility.
- Phase C: P2 frequency tools, virtual instruments and board profile with verified source data.
- Phase D: Maker Studio persistence, templates, power budgets, prompt generation and export tests.
- Phase E: optional P3 sandbox and P4 electrical theory only after earlier acceptance and independent numerical verification.
- For parallel AI agents, assign one domain/data/tests owner and one UI/interaction owner; shared files and contracts have a single designated owner.
- Agents must not edit the same file concurrently, overwrite shared tokens, install packages or change public routes without coordination.
- If running time is limited, finish a working vertical slice with tested math and honest readiness labels rather than stub every tool.
- Run lint/typecheck, targeted unit tests, build and browser tests. Report exact commands and actual outcomes.
- Provide a file-change list, implemented tools, missing features, unresolved scientific checks, package changes and suggested next task.
- Mark quality gates PASS/FAIL/NOT TESTED with evidence. A generated design image, successful build or passing frontend test does not validate real electronics.

## 25. Release checklist and open decisions
- [ ] User approves scope, design direction and initial template priorities.
- [ ] Canonical route, manifest and source registry integrate with platform.
- [ ] P1 tools have known-answer tests and verified formula conventions.
- [ ] Component family content is reviewed; exact parts are source-linked.
- [ ] P2 board profiles identify exact revisions and validated pin mappings.
- [ ] Maker projects persist, export and import without data loss in tested environments.
- [ ] Prompt builder works entirely offline with no AI API.
- [ ] Both themes and responsive layouts tested; accessible diagram alternatives implemented.
- [ ] Real-world risk boundaries reviewed; no hardware safety certification claims.
- [ ] Optional solver dependencies, licence, numerical stability and model scope reviewed before P3.
- [ ] Decide whether advanced PCB design, SPICE, solar planning and robotics belong in separate labs rather than expanding OL-03 indefinitely.
- [ ] Decide initial exact board variants and component data sources during implementation.
- [ ] Record actual test results and known limitations before release.

## 26. Changelog
- 2026-11-27: Expanded initial draft into full implementation prompt with calculators, component library, virtual instruments, maker templates, project planning, AI prompt export and UI image regeneration brief.
- Status: detailed proposal only. No application, physical hardware, dataset or production safety verification has been completed.
