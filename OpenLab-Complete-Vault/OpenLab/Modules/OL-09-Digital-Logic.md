# OL-09 — Digital Logic Simulator

**Status:** Draft specification; proposed, not implemented or validated.  
**Parent:** [[../OpenLab]] · [[../Architecture/Platform-Architecture]]  
**Route:** `/labs/digital-logic` (proposed)

## 1. Purpose
Build and understand small digital circuits with deterministic Boolean simulation.

## 2. Scope

### MVP
Input switches, output lamps, AND/OR/NOT/NAND/NOR/XOR/XNOR gates; connect wires; evaluate combinational DAG; auto truth table for small inputs; save/load circuit.

### Advanced backlog (not required for MVP)
Half/full adders, multiplexers, decoders, flip-flops, clocks, propagation delay, sequential logic and timing diagrams; explicit state engine needed for feedback.

## 3. User workflow and UI/UX
Node editor with palette, port connections, signal highlighting, inspector, truth table. Provide form/table alternative for keyboard connection editing. Invalid graph states visible.

Common requirements: example presets, reset, help, valid input states, responsive layout, keyboard access, reduced motion and light/dark theme. Preserve domain-specific visual clarity; expose units, assumptions and model limitations. Exact screen dimensions and individual tool route slugs will be finalized during deep specification.

## 4. Domain model and computation
Circuit schema: nodes with typed gate and input/output ports, wires from output to input. Reject multiple drivers, incompatible ports and cycles in MVP. Topological evaluation; unknown/unconnected values reported rather than silently set false. Truth table enumerates 2^n combinations with cap e.g. 8 inputs.

Keep calculation logic independent of React and verify known-answer fixtures before trusting visualization. Set explicit precision, bounds and tolerance during detailed implementation design.

## 5. Data and assets
Standard Boolean logic truth tables and self-authored circuit fixtures; standard gate glyphs drawn locally.

All candidate references are unverified in this draft. Record exact dataset version, licence, retrieval date and transformation before redistribution.

## 6. Component and code architecture
GatePalette, CircuitCanvas, WireEditor, SignalInspector, TruthTable, CircuitToolbar; validateCircuit, topoSort, evaluateGate, evaluateCircuit, generateTruthTable.

Use the shared platform contract; keep module-specific logic in `modules/digital-logic/domain`. Thin route/page coordinators and lazy-load expensive visualizations. Store preferences locally; add versioned import/export only where applicable. Validate all imported data and provide reset.

## 7. Acceptance criteria and test fixtures
- AND 1,0→0; XOR 1,0→1; half adder sum/carry for all four inputs; cycle and multiple drivers flagged; circuit import preserves outputs.
- All MVP controls produce the documented effect; no placeholder output.
- Invalid inputs show actionable errors; no misleading numerical output.
- Check keyboard controls, mobile/desktop layouts, theme contrast and reduced motion.
- Verify initial static-hosted experience without a backend; explicitly test any offline claim.
- Report actual test execution and scientific/data verification separately.

## 8. Implementation sequence
Gate evaluator → editor/wires → truth tables → reusable combinational presets.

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
