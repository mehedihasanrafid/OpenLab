# OL-12 — 3D Molecular Explorer

**Status:** Draft specification; proposed, not implemented or validated.  
**Parent:** [[../OpenLab]] · [[../Architecture/Platform-Architecture]]  
**Route:** `/labs/molecules` (proposed)

## 1. Purpose
Inspect small reference molecules and their atom/bond geometry.

## 2. Scope

### MVP
Curated molecule library; ball-and-stick and space-filling modes; rotate/zoom; atom and bond selection; formula, molar mass and reference properties; bond length/angle measurement from available coordinates.

### Advanced backlog (not required for MVP)
Molecule editor, conformers, SDF/MOL import, stereochemistry, orbital views; geometry optimization requires a justified engine and is not implied by drawing bonds.

## 3. User workflow and UI/UX
3D viewport, searchable molecule list, representation controls, inspector; accessible 2D structure/atom table fallback. Clearly label idealized vs experimentally derived coordinates.

Common requirements: example presets, reset, help, valid input states, responsive layout, keyboard access, reduced motion and light/dark theme. Preserve domain-specific visual clarity; expose units, assumptions and model limitations. Exact screen dimensions and individual tool route slugs will be finalized during deep specification.

## 4. Domain model and computation
Molecule schema: id, name, atoms{element,x,y,z}, bonds{from,to,order}, coordinateUnit, provenance. Distances Euclidean; angle from vector dot product with clamped cosine; reject zero-length vectors. Sum sourced atomic weights for approximate molar mass; handle specified isotopes separately. Validate coordinates and bond endpoints.

Keep calculation logic independent of React and verify known-answer fixtures before trusting visualization. Set explicit precision, bounds and tolerance during detailed implementation design.

## 5. Data and assets
Candidate PubChem records and reviewed molecular geometry files; verify per-source reuse terms, coordinate provenance and property conditions. Start with water, methane, CO2, ammonia, ethanol.

All candidate references are unverified in this draft. Record exact dataset version, licence, retrieval date and transformation before redistribution.

## 6. Component and code architecture
MoleculeBrowser, MoleculeScene, AtomMesh, BondMesh, RepresentationPicker, MeasurementPanel, StructureTable; pure molecularMass, distance, angle and validator.

Use the shared platform contract; keep module-specific logic in `modules/molecules/domain`. Thin route/page coordinators and lazy-load expensive visualizations. Store preferences locally; add versioned import/export only where applicable. Validate all imported data and provide reset.

## 7. Acceptance criteria and test fixtures
- H2O approximate molar mass 18.015 g/mol with chosen weights; CO2 linear idealized fixture 180°; invalid bonds rejected; measurement units shown; 2D fallback usable.
- All MVP controls produce the documented effect; no placeholder output.
- Invalid inputs show actionable errors; no misleading numerical output.
- Check keyboard controls, mobile/desktop layouts, theme contrast and reduced motion.
- Verify initial static-hosted experience without a backend; explicitly test any offline claim.
- Report actual test execution and scientific/data verification separately.

## 8. Implementation sequence
Data + 2D info → 3D render → selection/measurement → later editor.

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
