# OL-15 — UI/UX Design Engineering Studio

**Status:** Draft specification; proposed, not implemented or validated.  
**Parent:** [[../OpenLab]] · [[../Architecture/Platform-Architecture]]  
**Route:** `/labs/design-studio` (proposed)

## 1. Purpose
A practical browser-based design-token and visual CSS toolbox for developers.

## 2. Scope

### MVP
Palette builder, WCAG contrast checker, typography scale, spacing/radius/shadow controls, gradient editor, live component preview, export CSS variables/JSON.

### Advanced backlog (not required for MVP)
Tailwind token export, accessible theme generator, CSS Grid/Flexbox playground, animation editor, component variants, SVG asset studio.

## 3. User workflow and UI/UX
Tool tabs, live preview canvas in light/dark, control inspector, token table, contrast matrix, export/copy. Expose exact values; keyboard operable color and numeric fields; no color-only status.

Common requirements: example presets, reset, help, valid input states, responsive layout, keyboard access, reduced motion and light/dark theme. Preserve domain-specific visual clarity; expose units, assumptions and model limitations. Exact screen dimensions and individual tool route slugs will be finalized during deep specification.

## 4. Domain model and computation
Token schema: semantic color roles, typography, spacing, radius, shadows, themes. WCAG relative luminance from linearized sRGB; ratio=(Llight+0.05)/(Ldark+0.05). AA normal text ≥4.5:1 and large text ≥3:1; evaluate composited alpha against actual background. Do not claim whole-page compliance from a color pair. Validate CSS token names and values; export deterministic text.

Keep calculation logic independent of React and verify known-answer fixtures before trusting visualization. Set explicit precision, bounds and tolerance during detailed implementation design.

## 5. Data and assets
Candidate W3C WCAG contrast guidance and CSS specifications; self-authored component previews; font assets require licence checks.

All candidate references are unverified in this draft. Record exact dataset version, licence, retrieval date and transformation before redistribution.

## 6. Component and code architecture
PaletteEditor, ContrastMatrix, TypographyScale, GradientEditor, TokenInspector, ComponentPreview, ExportPanel; color parsing, luminance, contrast, token serialization.

Use the shared platform contract; keep module-specific logic in `modules/design-studio/domain`. Thin route/page coordinators and lazy-load expensive visualizations. Store preferences locally; add versioned import/export only where applicable. Validate all imported data and provide reset.

## 7. Acceptance criteria and test fixtures
- Black/white ratio 21:1; identical opaque colors 1:1; alpha background composition correct; invalid colors blocked; export/import round-trip; preview theme switching preserves values.
- All MVP controls produce the documented effect; no placeholder output.
- Invalid inputs show actionable errors; no misleading numerical output.
- Check keyboard controls, mobile/desktop layouts, theme contrast and reduced motion.
- Verify initial static-hosted experience without a backend; explicitly test any offline claim.
- Report actual test execution and scientific/data verification separately.

## 8. Implementation sequence
Color/contrast → tokens/live preview → typography/spacing/shadows → gradients and exports.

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
