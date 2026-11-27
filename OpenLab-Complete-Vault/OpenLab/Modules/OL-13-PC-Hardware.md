# OL-13 — PC Building & Hardware Laboratory

**Status:** Draft specification; proposed, not implemented or validated.  
**Parent:** [[../OpenLab]] · [[../Architecture/Platform-Architecture]]  
**Route:** `/labs/pc-hardware` (proposed)

## 1. Purpose
Plan and compare desktop component combinations from explicitly dated, curated reference data.

## 2. Scope

### MVP
CPU, motherboard, RAM, GPU, storage, PSU, cooler and case selection; socket/memory compatibility; form-factor and dimension checks where data exists; estimated power/budget; build save/export.

### Advanced backlog (not required for MVP)
PCIe lane diagrams, benchmark reference comparison, thermal estimates, live vendor prices (optional API), local market datasets, expansion configurations.

## 3. User workflow and UI/UX
Component picker, build summary with per-part compatibility state (pass/fail/unknown), annotated motherboard/case diagram, power and budget panels. Distinguish verified compatibility from inferred match.

Common requirements: example presets, reset, help, valid input states, responsive layout, keyboard access, reduced motion and light/dark theme. Preserve domain-specific visual clarity; expose units, assumptions and model limitations. Exact screen dimensions and individual tool route slugs will be finalized during deep specification.

## 4. Domain model and computation
Part schema: id, category, model, specs, provenance, verifiedDate, price? currency/date/source. Rules emit severity, evidence, condition. Check socket, DDR type, board/case size, GPU length, cooler clearance and PSU connectors when specs known. BIOS CPU support and QVL require specific evidence, otherwise unknown. Power estimate has stated load/headroom; no guaranteed PSU or thermal performance.

Keep calculation logic independent of React and verify known-answer fixtures before trusting visualization. Set explicit precision, bounds and tolerance during detailed implementation design.

## 5. Data and assets
Candidate manufacturer spec pages, CPU support lists, manuals and vendor listings; verify reuse rights. Bundle a small reference set with synthetic prices clearly labeled if used; no current market-price claim.

All candidate references are unverified in this draft. Record exact dataset version, licence, retrieval date and transformation before redistribution.

## 6. Component and code architecture
PartPicker, BuildTable, CompatibilityPanel, PowerEstimate, BudgetSummary, BuildDiagram; typed rule engine, part registry, price sum, import/export.

Use the shared platform contract; keep module-specific logic in `modules/pc-hardware/domain`. Thin route/page coordinators and lazy-load expensive visualizations. Store preferences locally; add versioned import/export only where applicable. Validate all imported data and provide reset.

## 7. Acceptance criteria and test fixtures
- AM4 CPU + AM5 board fails; DDR4 + DDR5-only board fails; missing GPU length unknown; no PSU connector data unknown; saved build restores and handles missing catalog entries.
- All MVP controls produce the documented effect; no placeholder output.
- Invalid inputs show actionable errors; no misleading numerical output.
- Check keyboard controls, mobile/desktop layouts, theme contrast and reduced motion.
- Verify initial static-hosted experience without a backend; explicitly test any offline claim.
- Report actual test execution and scientific/data verification separately.

## 8. Implementation sequence
Curated part data → picker and rules → estimates and persistence → additional data.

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
