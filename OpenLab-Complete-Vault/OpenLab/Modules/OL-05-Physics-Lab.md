# OL-05 — Virtual Physics Laboratory

**Status:** Draft specification; proposed, not implemented or validated.  
**Parent:** [[../OpenLab]] · [[../Architecture/Platform-Architecture]]  
**Route:** `/labs/physics` (proposed)

## 1. Purpose
Understand classical physical models by changing inputs and observing animated motion and plots.

## 2. Scope

### MVP
Projectile motion, simple pendulum, spring oscillator, ideal 1D elastic/inelastic collision, free fall; play/pause/step/reset, time series, formula and assumptions.

### Advanced backlog (not required for MVP)
Friction, drag, 2D collisions, waves, optics, electromagnetism, custom experiment builder; numerical integrator comparisons.

## 3. User workflow and UI/UX
Experiment selector, central simulation canvas, parameter inspector, graph panels with time scrubbing and textual results. Show predicted trajectory vs live position. Mobile stack with preset controls.

Common requirements: example presets, reset, help, valid input states, responsive layout, keyboard access, reduced motion and light/dark theme. Preserve domain-specific visual clarity; expose units, assumptions and model limitations. Exact screen dimensions and individual tool route slugs will be finalized during deep specification.

## 4. Domain model and computation
Projectile: x=v0 cosθ*t, y=y0+v0 sinθ*t−gt²/2; stop at ground. Pendulum small-angle period=2π sqrt(L/g); label approximation or implement nonlinear ODE later. Spring ω=sqrt(k/m). 1D collision conserve momentum and use coefficient of restitution 0–1. Separate simulation time from rendering; deterministic reset; analytical solutions where possible, fixed time step for numerical cases.

Keep calculation logic independent of React and verify known-answer fixtures before trusting visualization. Set explicit precision, bounds and tolerance during detailed implementation design.

## 5. Data and assets
Self-authored mathematical model with candidate textbook references; specify SI units, ideal assumptions and tolerance. No external live data.

All candidate references are unverified in this draft. Record exact dataset version, licence, retrieval date and transformation before redistribution.

## 6. Component and code architecture
ExperimentShell, CanvasScene, ParameterPanel, TimeControls, PlotPanel, FormulaPanel; per-experiment pure solver and state schema; optional worker.

Use the shared platform contract; keep module-specific logic in `modules/physics/domain`. Thin route/page coordinators and lazy-load expensive visualizations. Store preferences locally; add versioned import/export only where applicable. Validate all imported data and provide reset.

## 7. Acceptance criteria and test fixtures
- No-air projectile matches analytic range at equal start/end height; zero initial velocity free fall matches gt²/2; elastic collision of equal masses exchanges velocities; pause/step deterministic; invalid mass/length blocked.
- All MVP controls produce the documented effect; no placeholder output.
- Invalid inputs show actionable errors; no misleading numerical output.
- Check keyboard controls, mobile/desktop layouts, theme contrast and reduced motion.
- Verify initial static-hosted experience without a backend; explicitly test any offline claim.
- Report actual test execution and scientific/data verification separately.

## 8. Implementation sequence
Projectile + time controls → spring/pendulum → collision → charts and presets.

## 9. AI implementation handoff (draft)
Read this note, the master plan and shared architecture. First produce a precise tool registry, UI state diagram, types, data provenance plan, pure function contracts, known-answer tests and file ownership list. Then implement only the agreed MVP in this module; do not install libraries, change shared tokens, or touch other modules without documenting the reason and receiving approval. Use existing shared components. Run relevant tests and report actual outcomes, incomplete areas and next steps. Do not fabricate scientific values or pretend a mockup is functional.

## 10. Open decisions
- [ ] Review MVP features and whether to merge related candidate tools.
- [ ] Finalize screen layouts, tool routes and state interactions.
- [ ] Verify sources/licences and choose exact implementation dependencies.
- [ ] Set numeric tolerances, runtime caps and accessibility acceptance details.
- [ ] Approve full specification before implementation.

## 11. Changelog
- 2026-11-27: Initial planning draft based on selected module idea. No code or dataset generated.
