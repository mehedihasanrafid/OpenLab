# OL-07 — Graph Theory Playground

**Status:** Draft specification; proposed, not implemented or validated.  
**Parent:** [[../OpenLab]] · [[../Architecture/Platform-Architecture]]  
**Route:** `/labs/graph-theory` (proposed)

## 1. Purpose
Create and analyze arbitrary small mathematical graphs with visual explanations.

## 2. Scope

### MVP
Add/delete/move vertices and edges; directed/undirected and weighted modes; adjacency matrix/list; BFS, DFS, Dijkstra (nonnegative), connected components, MST for appropriate graphs.

### Advanced backlog (not required for MVP)
Bellman–Ford, SCC, max flow, graph coloring, Euler/Hamilton demonstrations with size caps, graph isomorphism exercises, graph import/export formats.

## 3. User workflow and UI/UX
Node editor canvas and accessible tabular alternative, toolbar for edit/run, algorithm panel with start/end selection, step playback, adjacency inspector and result highlight.

Common requirements: example presets, reset, help, valid input states, responsive layout, keyboard access, reduced motion and light/dark theme. Preserve domain-specific visual clarity; expose units, assumptions and model limitations. Exact screen dimensions and individual tool route slugs will be finalized during deep specification.

## 4. Domain model and computation
Graph schema: nodes{id,label,x,y}, edges{id,from,to,weight}; define simple graph MVP (no parallel edges/self-loops unless explicitly supported). Dijkstra reject negative weights; MST undirected only; disconnected MST returns forest clearly. Deterministic tie-breaking for playback. Validate endpoints and cap graph size.

Keep calculation logic independent of React and verify known-answer fixtures before trusting visualization. Set explicit precision, bounds and tolerance during detailed implementation design.

## 5. Data and assets
Self-authored sample graphs: tree, cycle, disconnected, weighted graph; standard graph theory references; no external data required.

All candidate references are unverified in this draft. Record exact dataset version, licence, retrieval date and transformation before redistribution.

## 6. Component and code architecture
GraphCanvas, NodeEdgeEditor, AdjacencyTable, GraphInspector, AlgorithmPicker, Playback; pure adjacency builder, traversal and MST functions, event reducer.

Use the shared platform contract; keep module-specific logic in `modules/graph-theory/domain`. Thin route/page coordinators and lazy-load expensive visualizations. Store preferences locally; add versioned import/export only where applicable. Validate all imported data and provide reset.

## 7. Acceptance criteria and test fixtures
- Triangle has degree 2 at all vertices in undirected mode; weighted shortest path fixture; disconnected forest; invalid endpoints/negative Dijkstra rejected; import/export preserves graph.
- All MVP controls produce the documented effect; no placeholder output.
- Invalid inputs show actionable errors; no misleading numerical output.
- Check keyboard controls, mobile/desktop layouts, theme contrast and reduced motion.
- Verify initial static-hosted experience without a backend; explicitly test any offline claim.
- Report actual test execution and scientific/data verification separately.

## 8. Implementation sequence
Editor + schema → adjacency → traversals/shortest path → MST and exports.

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
