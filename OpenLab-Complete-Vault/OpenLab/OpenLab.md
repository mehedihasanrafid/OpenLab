# OpenLab — Master Project Note

**Status:** Planning / scope selected; implementation not started  
**Baseline:** 2026-11-27  
**Purpose:** A public, extensible, browser-powered platform for interactive science, engineering, computing, design and creative experiments.

## 1. Product principles

- [ ] Every published tool must actually work; no decorative placeholder controls or fake results.
- [ ] Core calculations, simulations and bundled reference data work without a custom backend.
- [ ] No account, remote database or API key required for the initial core experience.
- [ ] Each laboratory is independently routed, tested and lazy-loaded; one broken laboratory must not break the catalog.
- [ ] Keep scientific models honest: disclose assumptions, units, source dates, limitations and whether diagrams are schematic or to scale.
- [ ] Responsive, accessible interfaces with keyboard alternatives to dragging and reduced-motion preferences.
- [ ] User data remains local unless the user deliberately opts into an external service. Import/export where practical.
- [ ] Use small, reusable shared components; domain-specific models stay within their module.
- [ ] Prefer documented, understandable implementations over unnecessary framework complexity.

## 2. Selected module registry

The following are the 15 user-selected ideas. All detailed scopes in the linked notes are proposals for review, not final requirements.

| ID | Module | Initial implementation priority | Status |
|---|---|---|---|
| OL-01 | [[Modules/OL-01-Periodic-Table]] | A | Detailed proposal |
| OL-02 | [[Modules/OL-02-Universal-Converter]] | A | Detailed proposal |
| OL-03 | [[Modules/OL-03-Electronics-Toolbox]] | A | Detailed proposal |
| OL-04 | [[Modules/OL-04-Solar-System]] | C | Detailed proposal |
| OL-05 | [[Modules/OL-05-Physics-Lab]] | C | Draft |
| OL-06 | [[Modules/OL-06-Algorithms]] | B | Detailed proposal |
| OL-07 | [[Modules/OL-07-Graph-Theory]] | B | Draft |
| OL-08 | [[Modules/OL-08-Mathematics]] | B | Draft |
| OL-09 | [[Modules/OL-09-Digital-Logic]] | C | Draft |
| OL-10 | [[Modules/OL-10-Number-Systems]] | A | Draft |
| OL-11 | [[Modules/OL-11-Machine-Learning]] — AI Academy | A | Detailed parent proposal |
| OL-12 | [[Modules/OL-12-Molecular-Explorer]] | C | Draft |
| OL-13 | [[Modules/OL-13-PC-Hardware]] | B | Draft |
| OL-14 | [[Modules/OL-14-Networking]] | C | Draft |
| OL-15 | [[Modules/OL-15-Design-Studio]] | A | Draft |

A = foundational/early release; B = intermediate; C = advanced simulation. Priorities are suggestions; not delivery promises.

## 3. Candidate backlog (not approved)

| ID | Candidate | Relationship to existing modules |
|---|---|---|
| OL-16 | Astronomy & Universe Lab | May extend OL-04 instead of separate app |
| OL-17 | Statistics & Probability | Complements OL-08, OL-11 |
| OL-18 | Geospatial & Earth Science | New domain; satellite maps, erosion demonstration |
| OL-19 | Human Anatomy | New domain; needs reviewed anatomical assets |
| OL-20 | Audio & Signal Processing | Complements OL-03, OL-05 |
| OL-21 | Image & Computer Vision | Complements OL-11 |
| OL-22 | Robotics & Kinematics | Complements OL-05 |
| OL-23 | Energy Engineering | May extend OL-03 |
| OL-24 | Cryptography | Complements OL-10 |
| OL-25 | Database & SQL | New domain; local database engine |
| OL-26 | Web Development Playground | May extend OL-15 |
| OL-27 | Operating Systems | Complements OL-06 |
| OL-28 | Mechanical Engineering | May extend OL-05 |
| OL-29 | Data Visualization Studio | Complements OL-08 |
| OL-30 | Digital Maker Studio | Complements OL-15 |

Merge small tools into an existing laboratory unless they justify a distinct workflow, audience or engine. Preserve stable IDs when merging or retiring ideas; record the decision.

## 4. Platform navigation

- `/` — homepage, featured tools, recently released labs, categories, search.
- `/labs` — searchable catalog with category, difficulty, readiness and offline-capability filters.
- `/labs/:slug` — module landing page with tools, explanations, limitations and example presets.
- `/labs/:slug/:tool` — individual interactive workspace.
- `/favorites` — local bookmarks and recently used tools.
- `/about` — project purpose, methodology and contributor information.
- `/changelog` — platform and module releases.

## 5. Common workspace design

Desktop: compact header; optional tool navigation; main visualization or editor; parameter inspector; optional results/explanation pane. Mobile: stacked visualization, collapsible controls and results; avoid requiring precision dragging. A periodic table may scroll in its own region; other tools should adapt naturally. All labs should include reset, examples, help, valid input feedback and an explicit unit/assumptions display wherever applicable.

Visual direction: professional scientific workspace, restrained 4–8 px corner radii, clear typography, disciplined spacing, distinct accessible category palettes, light and dark themes. No decorative animations that slow the primary task.

## 6. Architecture & documentation

- [[Architecture/Platform-Architecture]] — detailed platform contracts, module boundaries, routing, data, storage, computation and release gates.
- [[Architecture/Shared-UI-UX-Design-System]] — responsive layouts, component contracts, tokens and accessibility.
- [[Architecture/Platform-Implementation-Handoff]] — staged AI coding prompt, ownership boundaries and acceptance gates.
- [[Architecture/Four-Day-Documentation-Sprint]] — prioritize remaining Plus access for high-value reusable specifications.
- [[Templates/Module-Specification-Template]] — standard for all future module documents.
- Each module note is the source of truth for its scope, visual layout, engine, data, implementation tasks and quality gates.

## 7. Working sequence per module

1. Review draft specification and choose keep/remove/add decisions.
2. Freeze MVP acceptance criteria; mark advanced features as backlog.
3. Produce detailed UX specification (desktop/mobile, controls, states, dimensions and interactions).
4. Specify scientific/domain model, data schema, sources, assets and licences.
5. Specify component architecture, pure functions and tests before generating code.
6. Prepare AI implementation prompt with file ownership and explicit exclusions.
7. Build and run local tests; inspect responsive UI and numerical correctness.
8. Update note with actual behavior, known limitations, release state and future work.

## 8. Project-wide quality gates

- [ ] Core tools work without a server or secrets.
- [ ] Input validation and error states covered; no NaN/Infinity displayed as valid results.
- [ ] Numerical algorithms verified against known results with documented tolerance.
- [ ] Keyboard navigation, visible focus, labels, contrast and reduced motion checked.
- [ ] Mobile layout usable; large canvas or diagram has keyboard/touch alternatives.
- [ ] Source/licence attribution for bundled datasets and media.
- [ ] Lazy loading and heavy tasks tested on modest hardware.
- [ ] All controls functional; incomplete features explicitly unavailable or hidden.
- [ ] Static deployment and deep links verified; offline behavior labelled accurately.
- [ ] No claim of production-readiness until these gates have been tested.

## 9. Decision log

| Date | Decision | Status |
|---|---|---|
| 2026-11-27 | OpenLab as unified frontend-only creative platform | Selected |
| 2026-11-27 | 15 selected module ideas | Selected |
| 2026-11-27 | Additional 15 candidate ideas | Proposed |
| 2026-11-27 | React + TypeScript + Vite; Astro optional | Proposed |
| 2026-11-27 | CSS variables/shared tokens; CSS Modules by default | Proposed |
| 2026-11-27 | Build shared shell and periodic table first | Proposed |
| 2026-11-27 | Scientific sources, packages and dataset licences | Not yet verified |

## 10. Next action

Review the proposed foundation in [[Architecture/Platform-Architecture]] and [[Architecture/Shared-UI-UX-Design-System]]. Then review [[Modules/OL-01-Periodic-Table]] and turn its draft into a final implementation specification with a verified element dataset, a complete screen-by-screen UI contract, TypeScript schemas, test fixtures and one AI build prompt. Do not start 15 modules in parallel before defining the shared platform contract.


### Documentation progress — OL-06 prioritized

Detailed proposals OL-01, OL-02, OL-03, OL-04 and OL-06 are now available (5/15). OL-06 was prioritized at the user’s request; OL-05 remains a draft. Resume [[Modules/OL-05-Physics-Lab]] or proceed to another selected module as requested. These specifications are not implemented or validated applications.


### Documentation progress — OL-11 AI Academy

Detailed proposals now cover OL-01, OL-02, OL-03, OL-04, OL-06 and OL-11 (6/15 parent modules). OL-11 expands into 12 independently planned AI tracks, retaining the original module ID and filename. The Academy prioritizes original Markdown learning notes, with interactive visualizations, a concept graph, optional videos and local annotations. Track documents are curriculum drafts; full lesson authoring and software implementation remain pending. See [[Modules/OL-11-Machine-Learning]] and [[Modules/AI-Academy/Examples/Gradient-Descent]]. OL-05 is still a draft.


### Documentation progress — AI-01 Mathematical Foundations

The AI-01 track now has a detailed implementation specification (18 chapters and planned labs) and three new original sample learning notes, with Python fixtures executed. See [[Modules/AI-Academy/Tracks/AI-01-Mathematical-Foundations]], [[Modules/AI-Academy/Examples/Vector-Geometry]], [[Modules/AI-Academy/Examples/Linear-Transformations]], and [[Modules/AI-Academy/Examples/Bayes-Theorem]]. The existing gradient descent sample is retained. Six parent modules remain detailed proposals (6/15), and one of twelve AI tracks has a detailed track specification. All other AI track plans and deferred modules remain unchanged. Full authoring, independent review and implementation pending. Next recommended track: AI-03 Machine Learning.


### Documentation progress — AI-03 Machine Learning

AI-03 now has a detailed 22-chapter implementation proposal and six original draft learning notes (linear regression, logistic regression, decision trees, k-means, validation/leakage and classification metrics). Python snippets executed successfully in the local reference environment; browser and independent review remain pending. See [[Modules/AI-Academy/Tracks/AI-03-Machine-Learning]]. Two of twelve AI tracks have detailed specifications. Next recommended: AI-04 Deep Learning; AI-02 remains a curriculum draft.


### Documentation progress — AI-04 Deep Learning

AI-04 now has a detailed 20-chapter implementation proposal and six original draft learning notes (neurons, backpropagation, optimizers, convolution, LSTM/GRU and attention). Python assertions passed locally; independent review, remaining authoring and application implementation are pending. See [[Modules/AI-Academy/Tracks/AI-04-Deep-Learning]]. Three of twelve AI tracks now have detailed specifications. Next: AI-05 Natural Language Processing.


### Documentation progress — AI-05 Natural Language Processing

AI-05 now has a detailed 19-lesson implementation proposal and six original draft study notes (Unicode/Bangla, BPE, TF-IDF, Naive Bayes, BM25 and evaluation). All six Python snippets passed local assertions. See [[Modules/AI-Academy/Tracks/AI-05-Natural-Language-Processing]]. Four of twelve AI tracks have detailed specifications; remaining note authoring, review and application implementation pending. Next: AI-06 Computer Vision.


### Documentation progress — AI-06 Computer Vision

AI-06 now has a detailed 19-lesson implementation proposal and six original draft notes (pixels, convolution/edges, morphology, detection, segmentation metrics and remote sensing). All six standard-library Python fixtures passed local assertions. See [[Modules/AI-Academy/Tracks/AI-06-Computer-Vision]]. Five of twelve AI tracks have detailed specifications; actual application implementation, independent review and remaining authoring are pending. Next: AI-07 Generative AI and LLMs.


### Documentation progress — AI-07 Generative AI, LLMs, RAG & AI Agents

AI-07 now has a detailed 20-lesson implementation proposal and eight original draft study notes (sampling, KV cache, embeddings, RAG, agents, LoRA, quantization and diffusion). All eight standard-library Python examples passed local assertions. See [[Modules/AI-Academy/Tracks/AI-07-Generative-AI-and-LLMs]]. Six of twelve AI tracks now have detailed specifications; remaining lesson authoring, optional model/runtime verification, independent review and application implementation are pending. Next recommended: OL-07 Graph Theory, then AI-10 Graph Machine Learning, following the previously agreed sequence.
