# OL-10 — Number System & Binary Playground

**Status:** Draft specification; proposed, not implemented or validated.  
**Parent:** [[../OpenLab]] · [[../Architecture/Platform-Architecture]]  
**Route:** `/labs/number-systems` (proposed)

## 1. Purpose
Make integer representations, bitwise arithmetic and character encodings transparent.

## 2. Scope

### MVP
Binary/decimal/octal/hex converter; bit toggles; signed/unsigned fixed-width representation; two’s complement; AND/OR/XOR/NOT/shifts; ASCII/Unicode code point and UTF-8 inspection.

### Advanced backlog (not required for MVP)
Floating-point IEEE 754 visualization, arbitrary bases 2–36, endianness, binary arithmetic steps, bit-field builder.

## 3. User workflow and UI/UX
Multi-base synchronized fields, bit grid with indexed positions, width/sign controls, operation panel, explanation and copy. Explicit invalid digit/overflow errors, no silently changing interpretation.

Common requirements: example presets, reset, help, valid input states, responsive layout, keyboard access, reduced motion and light/dark theme. Preserve domain-specific visual clarity; expose units, assumptions and model limitations. Exact screen dimensions and individual tool route slugs will be finalized during deep specification.

## 4. Domain model and computation
Use BigInt for integer correctness beyond JS Number safe range. For width w, mask=(1<<w)-1 using BigInt; signed value if top bit set is unsigned−2^w. Decide and disclose wrap vs reject on overflow. Logical vs arithmetic shifts separate; constrain width and shift count. UTF-8 uses TextEncoder; distinguish code points from UTF-16 units and grapheme clusters.

Keep calculation logic independent of React and verify known-answer fixtures before trusting visualization. Set explicit precision, bounds and tolerance during detailed implementation design.

## 5. Data and assets
Candidate references: Unicode Standard and ECMAScript specification; self-authored test values, no external data needed.

All candidate references are unverified in this draft. Record exact dataset version, licence, retrieval date and transformation before redistribution.

## 6. Component and code architecture
BaseInputGroup, BitGrid, WidthSelector, OperationPanel, EncodingInspector; parseBase, formatBase, maskWidth, interpretSigned, applyBitwise.

Use the shared platform contract; keep module-specific logic in `modules/number-systems/domain`. Thin route/page coordinators and lazy-load expensive visualizations. Store preferences locally; add versioned import/export only where applicable. Validate all imported data and provide reset.

## 7. Acceptance criteria and test fixtures
- 255=FF=11111111; signed 8-bit FF=−1; 128 does not fit signed 8-bit positive; 0x invalid as standalone; large integers round-trip; Unicode non-BMP example yields correct UTF-8.
- All MVP controls produce the documented effect; no placeholder output.
- Invalid inputs show actionable errors; no misleading numerical output.
- Check keyboard controls, mobile/desktop layouts, theme contrast and reduced motion.
- Verify initial static-hosted experience without a backend; explicitly test any offline claim.
- Report actual test execution and scientific/data verification separately.

## 8. Implementation sequence
Base parsing → bit grid and signed mode → operations → encoding explorer.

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
