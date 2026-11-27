# OL-11 — OpenLab AI Academy (Master Implementation Prompt)

**Status:** Detailed parent proposal; implementation and full lesson authoring pending.
**Parent:** [[../OpenLab]] · [[../Architecture/Platform-Architecture]] · [[../Architecture/Shared-UI-UX-Design-System]]
**Original module ID:** OL-11. Preserve `OL-11-Machine-Learning.md` as the entry note and `/labs/machine-learning` as the stable existing slug. Add `/labs/ai-academy` as a canonical alias if the router supports it without breaking existing links.
**Decision:** One public academy, independently lazy-loaded tracks. Notes-first; animations and media supplement rather than replace explanations.

## 01 — Mission and non-negotiables
- Build a durable, browsable AI engineering textbook with interactive experiments, not an AI chatbot wrapper.
- Support complete beginners, undergraduate CSE students, practicing engineers and research-oriented learners.
- Use one concept ID per canonical subject. Other tracks cross-link rather than duplicate derivations.
- Provide learning pathways, prerequisite graphs and freely browsable topic indexes.
- Keep core reading, original diagrams, small computations, personal notes and exports browser-local.
- Mark every feature as `reference`, `interactive-computed`, `illustrative`, `optional-model`, or `external`.
- Treat written learning material as first-class release scope; an attractive empty UI is not a release.
- Do not claim coverage of every possible AI method or modern model; this is an extensible curriculum.
- The implementation agent must preserve existing OpenLab files, module IDs and shared tokens.
- No paid AI service, authentication or backend is necessary for the initial release.
- A future optional service must be isolated, opt-in and not part of the core acceptance gate.

## 02 — Product navigation and route contracts
- Academy home: overview, tracks, learning paths, search, resume, bookmarks, local progress and featured labs.
- `/labs/machine-learning`: compatibility entry and academy landing page or redirect.
- `/labs/ai-academy`: proposed canonical landing route.
- `/labs/ai-academy/tracks`: all track cards, skill filters and dependency graph.
- `/labs/ai-academy/tracks/:track`: chapters, prerequisites, estimated effort (editor-assigned, not guaranteed).
- `/labs/ai-academy/learn/:lesson`: stable lesson ID, section anchors, contents, notes and linked experiments.
- `/labs/ai-academy/labs/:lab`: full-width interactive workspace with return-to-lesson context.
- `/labs/ai-academy/graph`: knowledge graph and prerequisite-only filtered view.
- `/labs/ai-academy/library`: search notes, glossary, formulas, resources and research summaries.
- `/labs/ai-academy/practice`: quizzes, exercises and flashcards, filter by track and difficulty.
- `/labs/ai-academy/projects`: local project briefs and experiment records.
- `/labs/ai-academy/my-notes`: private annotations, search, import and export.
- `/labs/ai-academy/resources`: citations, videos, external courses, datasets and licence notes.
- `/labs/ai-academy/settings`: runtime preferences, storage management, accessibility and reset.
- Validate deep links, missing IDs, stale aliases, static hosting fallback and back navigation.

## 03 — Notes-first learning system
- Write original explanations with attributable scientific references; do not republish lectures, textbooks or transcripts wholesale.
- Every published lesson follows the linked lesson template; optional sections may be marked not applicable with reason.
- Introduce symbols, units, indexing conventions and tensor shapes before using them.
- Distinguish a definition, theorem, heuristic, implementation shortcut and open research question.
- Explain intuitively before the formal math, then give one fully worked numerical example.
- Provide at least one static diagram or equivalent text explanation where it clarifies the subject.
- Include from-scratch pseudocode, reference Python, and a library example only when meaningful.
- Require expected outputs, dependency assumptions and code execution status; untested snippets are labelled.
- Discuss time/space complexity only with assumptions; distinguish hardware benchmark from theoretical complexity.
- Include failure cases, counterexamples, common mistakes, practical applications and comparison tables.
- Provide quizzes with explanatory answers and practice tasks with separately revealed solutions.
- Maintain related concepts, prerequisites, glossary entries, references, review status and revision history.
- Keep public lesson content immutable in the deployed build; users edit private annotations or export a copy.
- Make Markdown the canonical authoring format, not a proprietary rich-text data model.
- Support accessible math through KaTeX or equivalent, plus source LaTeX and readable explanation.
- Notes must remain understandable when a video is removed or a visualization cannot load.
- Separate evidence-backed claims from interpretation and speculative future work.
- Each lesson has beginner summary, standard explanation and optional advanced derivation; no forced linear sequence.
- Support Bangla glosses for selected technical vocabulary later; English is proposed canonical language, not a restriction on personal notes.
- No requirement that every lesson contain animation; choose by educational value.

## 04 — Content authoring and review pipeline
- Store lesson source under `content/lessons/<track>/<slug>.md` with validated frontmatter.
- Build a manifest of IDs, paths, headings, glossary terms, prerequisites, resources and lab links at build time.
- Validate frontmatter using a schema; report exact file and field on failure.
- Fail release on duplicate IDs, unresolved internal required links, invalid prerequisite cycles or unsafe paths.
- Allow related-to links to form cycles; prerequisite edges alone must form a DAG.
- Use a deterministic Markdown renderer with raw HTML disabled or sanitized, no arbitrary JSX or script execution.
- Code fences are display-only by default; run only via an explicit sandboxed playground action.
- Restrict lab references to registry IDs; never evaluate code embedded in lesson Markdown.
- Maintain review states: draft, technical-review, reviewed, published, needs-update, retired.
- Never mark generated text reviewed without actual human or documented independent verification.
- Track author/reviewer, source verification date, known uncertainty, version and changes.
- Link original publications with DOI or stable publisher URLs when verified; no invented citations.
- Include reference context, e.g. which definition or benchmark comes from which source.
- Build search index from content text, headings and tags; lazy-load full lessons.
- Keep source code examples beside lessons with fixture inputs; run selected examples in CI when feasible.
- Validate publication with the acceptance checklist in section 18.

## 05 — Knowledge graph and graph theory integration
- Implement a canonical concept graph where vertices are lesson IDs or curated concept IDs.
- Directed prerequisite edge `A -> B` means A should be learned before B; do not invert it in rendering.
- Additional edge kinds: related-to, application-of, mathematical-foundation, implementation-of, compares-with.
- Toggle only prerequisites, all links, current topic neighborhood, or track-level overview.
- Provide search, zoom, pan, fit, reset, focus, accessible list and keyboard traversal.
- Clicking a node opens its summary and direct links to notes, labs and prerequisites.
- Show learned/unread as local state, not inferred ability; use text and icon as well as color.
- Avoid loading an entire large graph into a mobile layout; render selected neighborhood or paginated list.
- Topological order suggests a pathway; it is not a mandatory learning order.
- Reuse OL-07 graph primitives through a narrow shared contract once available; avoid runtime circular imports.
- AI-10 owns embeddings, message passing and GNNs; OL-07 owns general graph definitions and algorithms.
- Do not invent semantic edges via an unreviewed model. Start with author-defined relationships.
- Provide an adjacency-list export for Obsidian and graph JSON for local tools.
- Validate every required endpoint against the concept registry; report orphan or cyclic prerequisites.

## 06 — Visualization and animation contracts
- Choose a static diagram when motion conveys no additional information.
- Use step-based animation for forward pass, backpropagation, tokenization, convolutions, clustering and message passing.
- Use continuous controls for functions, probability distributions, decision boundaries and learning-rate experiments.
- Use real event traces from a numerical engine for any claim of algorithm execution.
- Illustrative scenes must be explicitly labelled and must not pretend to be model output.
- Every step-based lab exposes play, pause, step forward/back, reset, scrub and speed where meaningful.
- Trace events include event ID, step, operation, affected values/shapes, explanation, metrics and source line ID.
- Seek deterministically using bounded snapshots/checkpoints; avoid unbounded history growth.
- Highlight current equation term, pseudocode line and visual node from the same event state.
- Display initial input, parameters, current state, output and assumptions together.
- Provide editable inputs and documented presets, with input validation before executing.
- Show original values in accessible tables and summaries for every chart or canvas.
- Reduced-motion mode replaces transitions with immediate state changes and permits stepping.
- Pause animations when hidden; cancel workers when switching examples, navigating or resetting.
- Never use a decorative network of glowing nodes as a substitute for actual tensor computation.
- For attention heatmaps, label tokens, head, layer, row/column axis, mask and model/demo origin.
- For embeddings projected to 2D, label method, seed and distortion; never equate visual distance with causal meaning.
- For gradients, distinguish partial derivatives from parameter updates; numerical examples must match code.
- For graph layers, distinguish original node features, aggregation, learned transformation and activation.

## 07 — Media and external resources
- Maintain a static curated resource manifest; no runtime scraping or paid video API is necessary.
- Each record includes stable resource ID, author/channel, title, original URL, topic IDs, source type, level, language, licence note, checked date and accessibility notes.
- Video records also include verified video ID if embeddable, optional start/end segment, caption availability if verified, and fallback watch URL.
- Do not fabricate video IDs, timestamps, captions, durations, instructor claims or availability.
- Prefer official course channels and original creators; use only permitted official embeds.
- Do not download, rehost, transcribe or republish videos without permission.
- Use click-to-load privacy-enhanced YouTube embeds; no autoplay or invisible preload of third-party players.
- Explain that loading an embed contacts an external provider; privacy-enhanced mode is not anonymity.
- Provide a direct external link for blocked, disabled, age-restricted, removed or unavailable embeds.
- Offline lessons retain title and explanatory text even if videos cannot load.
- Curated original notes must not depend on viewers watching a video to understand the topic.
- Store source links for papers/books; no copying paywalled text or redistributing assets without licence.
- Review resource links periodically as a maintenance activity; don't imply automated monitoring exists.

## 08 — Browser computation tiers
- Tier A: static text, SVG diagrams, pure TypeScript calculators, JSON fixtures. Required baseline.
- Tier B: seeded small models, local data analysis, training loops in workers; bounded inputs and explicit cancellation.
- Tier C: optional Pyodide Python runtime and packages; download notice, version pinning, memory and timeout limits.
- Tier D: optional TensorFlow.js small training/inference and Transformers.js selected pretrained model inference; explicit asset sizes and licence checks.
- No full-scale LLM pretraining, arbitrary CUDA/PyTorch execution, cloud GPU, production model hosting or external agent actions in frontend-only MVP.
- Native Python/PyTorch examples can be read/copied/downloaded and run externally; never claim all packages run inside Pyodide.
- Explain CPU/WASM/WebGL/WebGPU capability differences; choose tested fallback or show clear unavailability.
- Request consent before fetching heavy models or runtime bundles; display size, origin, version and storage footprint.
- Do not upload private user prompts, documents, images or datasets by default; network behavior documented and tested.
- Browser model runtime may download files from third-party origins; verify actual network destinations and CORS behavior.
- Use separate worker for trusted Python examples; arbitrary user code is deferred until isolated sandbox and CSP review.
- A worker alone is not a security sandbox; restrict network and app storage access for user-supplied code.
- No `eval` or `new Function` for user-authored expressions in the app origin; use constrained parser/AST.
- Use seeded PRNG for teaching fixtures; GPU nondeterminism is reported and compared within explicit tolerances.
- Guard NaN, Infinity, invalid matrix shapes, excessive memory, failed convergence and undefined metrics.
- Show actual training/evaluation data split and epoch counters; no synthetic metrics disguised as measured runs.

## 09 — UI/UX: reading, experiments and learning modes
- Follow OpenLab existing CSS tokens and 4–8px radii; no silent global palette changes.
- Desktop header 64px; left track navigation 224–260px; reading measure 68–78 characters; right contextual rail 260–320px.
- At 1440px, reading layout uses left navigation, flexible article and right table of contents; article max width about 860px.
- At 1024px, collapse right rail to drawer; navigation collapsible; article remains comfortable.
- At 768px and below, use single column, compact header, sticky lesson navigation only if it does not obscure focus.
- Minimum mobile touch controls 44px; text default 16px; code and math scroll within their own labelled region.
- Reader top: breadcrumbs, lesson title, level, prerequisites, review/version, reading mode, save/export.
- Reader body: quick intuition, math, examples, inline expandable diagrams, runnable links, notes and references.
- Right rail: contents, progress, related concepts, glossary, personal note panel.
- Lab view: visualization first, controls side panel, synchronized math/code below or on right, execution timeline and metrics.
- Provide split reading/lab mode on large viewports and tabs on mobile; don't autoplay animation on lesson open.
- Fullscreen lab is optional; preserve state on exit and restore focus.
- Learning modes: read, explore, practice, project, review; each changes navigation emphasis not content truth.
- Search result groups: concepts, lessons, labs, glossary, resources, personal notes (local only).
- Keyboard shortcut hints optional; ensure native inputs are not intercepted by global shortcuts.
- Use semantic heading hierarchy, skip links, landmarks, focus restoration, live status and descriptive controls.
- Light/dark/system themes use verified shared tokens; distinguish plotted data with labels/line styles as well as color.
- Note autosave status and unsaved errors visible; never imply cloud sync.
- Provide skeletons only for actual loading, useful empty states, retry, unsupported runtime and offline states.

## 10 — Shared state, persistence and data ownership
- Use URL state for selected lesson, section anchor and shareable non-sensitive lab preset; never put private notes in URL.
- `localStorage`: theme, accessibility, recent track, layout and small preferences.
- IndexedDB: notes, bookmarks, progress, flashcard reviews, local projects and experiment results.
- Separate public lesson version from personal annotation version; annotations refer to stable lesson/section IDs.
- Preserve original notes on content update; orphan anchors move to an explicit unplaced-notes view.
- Provide manual Markdown export and versioned JSON backup with schema and app version.
- Include original text, IDs, timestamps, tags and content version in note export; escape YAML/Markdown appropriately.
- Validate imported archives for size, schema, path traversal, dangerous content and duplicate IDs before committing.
- Offer preview, merge/replace choice and conflict resolution; do not overwrite silently.
- Storage quota errors must show recovery/export options. Browser eviction is possible; no guarantee of permanence.
- Provide delete individual note, reset progress, clear optional cached models, and export before reset.
- No login, cross-device synchronization or automatic remote backup in initial platform.

## 11 — Type contracts (illustrative, refine within existing architecture)
```ts
export type ReviewState = 'draft' | 'technical-review' | 'reviewed' | 'published' | 'needs-update' | 'retired';
export type LabMode = 'reference' | 'interactive-computed' | 'illustrative' | 'optional-model' | 'external';
export interface TrackMeta {
  id: string; slug: string; title: string; summary: string;
  lessonIds: readonly string[]; prerequisiteTrackIds: readonly string[];
}
export interface LessonMeta {
  id: string; trackId: string; slug: string; title: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  objectives: string[]; prerequisites: string[]; related: string[];
  tags: string[]; labIds: string[]; resourceIds: string[];
  version: string; reviewState: ReviewState; reviewedAt?: string;
}
export interface ConceptEdge {
  from: string; to: string;
  kind: 'prerequisite' | 'related' | 'application' | 'foundation' | 'implementation' | 'comparison';
}
export interface ResourceMeta {
  id: string; title: string; author: string; url: string;
  type: 'paper' | 'book' | 'course' | 'video' | 'documentation' | 'dataset';
  licenceNote: string; checkedAt?: string; lessonIds: string[];
  youtubeId?: string; startSeconds?: number; endSeconds?: number;
}
export interface LabMeta {
  id: string; title: string; lessonIds: string[]; mode: LabMode;
  runtime: 'typescript' | 'worker' | 'python' | 'tfjs' | 'onnx' | 'external';
  offline: 'bundled' | 'after-download' | 'online-only';
}
export interface TraceEvent<T> {
  step: number; operation: string; state: T;
  lineId?: string; explanation: string; metrics?: Record<string, number>;
}
export interface Annotation {
  id: string; lessonId: string; sectionId?: string; bodyMd: string;
  lessonVersion: string; createdAt: string; updatedAt: string; tags: string[];
}
export interface ExperimentRecord {
  id: string; labId: string; seed?: number; input: unknown;
  modelVersion: string; backend: string; metrics: Record<string, number | null>;
  assumptions: string[]; createdAt: string; status: 'complete' | 'cancelled' | 'failed';
}
```
- Validate serialized inputs at runtime; TypeScript types do not validate untrusted JSON.
- Prefer discriminated unions for lab inputs and engine events; avoid storing mutable tensor objects in React state.
- Version each schema, document migrations, keep computation pure where possible.

## 12 — Folder structure and boundaries
```text
apps/web/src/
  modules/machine-learning/             # Preserve existing OL-11 module identity
    index.ts                            # Public registry entry only
    routes.tsx                          # Lazy route declarations
    pages/                              # Thin page coordinators
    academy/
      components/                       # Reader, topic navigation, graph, lab shell
      content/                          # Manifest integration and safe Markdown rendering
      learning/                         # Progress, quizzes, flashcards, annotations
      graph/                            # Concept graph adapter and validation
      resources/                        # Resource catalog and click-to-load embeds
      runtime/                          # Worker protocol, capability checks, model loading
      storage/                          # Local repositories and migrations
      tracks/
        math-foundations/
        artificial-intelligence/
        machine-learning/
        deep-learning/
        nlp/
        computer-vision/
        generative-ai/
        reinforcement-learning/
        data-science/
        graph-ml/
        ai-engineering/
        research-projects/
      tests/                            # Integration and cross-track contracts
    content/
      lessons/<track>/<lesson>.md        # Original authored notes
      resources.json                    # Reviewed source records
      concepts.json                     # Stable concept graph
      examples/                         # Reference code and fixtures
    workers/                            # Lazy computation workers
```
- Each track owns `registry.ts`, `domain/`, `labs/`, `components/`, `tests/` as needed, not empty scaffolding.
- Shared math utilities live in narrow shared/domain functions; promote only when reuse is established.
- No cross-track direct deep imports; use registry contracts or deliberately extracted shared libraries.
- Heavy runtime imports occur inside lazy entry points. Reading a note must not load model code.
- Use actual existing `apps/web` layout and router conventions before creating files; do not impose a conflicting structure.

## 13 — Scientific correctness and numeric validation
- MSE fixture: predictions [2,4], targets [1,6] -> 2.5.
- Binary confusion fixture TP=3, FP=1, TN=4, FN=2 -> precision .75, recall .6, accuracy .7, F1 2/3.
- Undefined precision/recall cases display explicit undefined or documented convention, not silent zero.
- Gradient check for f(w)=w² at w=3: analytical gradient 6; central difference tolerance 1e-5 with h=1e-5.
- Softmax([1000,1000]) must be [.5,.5] finite using stable max subtraction.
- Matrix multiply [[1,2],[3,4]] × [[2],[1]] -> [[4],[10]]; incompatible shapes rejected.
- PCA demo centers training data and applies learned transform to held-out data, not independently fitted holdout.
- Binary classification threshold slider updates confusion matrix and metrics using the same predictions.
- Stable logistic BCE from logits; avoid taking log(0) without documented handling.
- Standard k-means alternating updates cannot increase inertia except numerical tolerance; explicitly handle empty clusters.
- GCN fixture: undirected two-node graph with one edge and self loops; normalized adjacency all .5; scalar features [2,4] -> [3,3] before learned transform.
- Causal attention fixture: future positions masked; for finite allowed logits, row weights sum to 1; fully masked row rejected or explicit policy.
- BPE fixture: deterministic tie-breaking and preservation of input token concatenation under documented normalization.
- Vision IoU fixture: boxes [0,0,2,2] and [1,1,3,3] continuous coordinates -> 1/7.
- RL fixture: Q=2, reward=1, gamma=.9, next max Q=4, alpha=.5 -> 3.3; terminal target = reward.
- All random experiments accept a seed; reproducibility tests run on the same backend and version.
- Model evaluations separate training, validation, and test; preprocessing fits only training data.
- Spatial, grouped and temporal splits use explicit non-overlap rules; test leakage checks independently.
- Distinguish training accuracy from test accuracy, correlation from causation, attribution from explanation.

## 14 — Personal knowledge workspace and exports
- Allow personal annotations per heading, private standalone notes, tags, bookmarks and links to concepts.
- Provide Markdown editor with preview, keyboard shortcuts, local autosave and export.
- Export to Obsidian with stable filenames and optional wikilinks; do not assume filesystem write permission.
- Use manual file picker and downloadable archive; optional File System Access API only after feature detection/permission.
- Notes export includes local metadata, links, formulas and text; external media represented by URLs, not copied video files.
- Provide learning paths: foundations-first, ML engineer, deep learning, NLP/LLM, CV, graph ML, research and interview review.
- Mark lesson complete manually or after explicit practice; don't equate completion with mastery.
- Flashcards: question, answer, source lesson, due date, review outcome; transparent simple scheduling algorithm.
- Quizzes: answer checking, rationale, retry and accessible feedback; don't fabricate automated grading for open text.
- Personal progress and notes are separate from public content repository.
- Project builder: objective, research question, datasets, licences, baselines, splits, evaluation, budget, limitations and next steps.
- AI prompt builder: template-based output includes chosen topic, learner level, known data, desired code, constraints, tests and unknowns.
- No AI API needed for prompt assembly; copying a prompt to an external AI is user-controlled.
- Research paper notes: citation, method, dataset, split, claims, results, limitations, reproducibility and open questions.
- Keep source references attached to exported notes; distinguish personal interpretations from quoted or paraphrased claims.

## 15 — Resource starting registry
These are verified starting pages, not approval to redistribute or proof every linked video is accessible. Individual video IDs and permissions still require review.
- Google ML Crash Course — https://developers.google.com/machine-learning/crash-course/ — introductory lessons and exercises.
- Stanford CS229 — https://cs229.stanford.edu/ — mathematical ML course materials; https://see.stanford.edu/Course/CS229 — public course archive.
- 3Blue1Brown neural networks — https://www.3blue1brown.com/topics/neural-networks — visual mathematical intuition.
- Stanford CS224N — https://web.stanford.edu/class/cs224n/ — NLP curriculum; access to individual materials varies.
- Stanford CS231n — https://cs231n.stanford.edu/schedule.html — CV curriculum; some recordings are restricted to enrolled students.
- TensorFlow.js — https://www.tensorflow.org/js — browser training/inference documentation.
- Transformers.js — https://huggingface.co/docs/transformers.js/index — selected pretrained model browser inference.
- Pyodide — https://pyodide.org/en/stable/ — Python/WASM and supported packages.
- YouTube embed rules — https://support.google.com/youtube/answer/171780 and https://developers.google.com/youtube/player_parameters.

## 16 — Curriculum registry and track ownership
Each track has a separate planning document. The list below is a proposed content backlog, not a claim that lessons are already authored. For every lesson write the notes first, then add a visualization if it supports the objective. Reuse the same lesson ID in navigation, graph, quizzes and lab links.

### AI-01 — Mathematical Foundations
- Track specification: [[AI-Academy/Tracks/AI-01-Mathematical-Foundations]]
- Prerequisites: No formal ML prerequisite; algebra and basic Python helpful.
- Cross-links: OL-08 Mathematics; OL-07 Graph Theory.
- `AI-01-L01` **Scalars, vectors and tensors:** Shapes, axes, broadcasting, dtype. Learning aid: Tensor shape inspector.
- `AI-01-L02` **Vector geometry:** Dot product, norms, angles, projections. Learning aid: Drag vectors and show projections.
- `AI-01-L03` **Matrices and linear maps:** Basis, rank, determinant, composition. Learning aid: Transform a 2D grid.
- `AI-01-L04` **Linear systems:** Elimination, least squares, rank deficiency. Learning aid: Solve small systems with row operations.
- `AI-01-L05` **Eigenvalues and eigenvectors:** Invariant directions, diagonalization limits. Learning aid: Transform vectors and display invariant axes.
- `AI-01-L06` **SVD and PCA:** Singular values, low-rank approximation, centering. Learning aid: Reconstruct a small matrix at selected rank.
- `AI-01-L07` **Single-variable calculus:** Limits, derivatives, local slope. Learning aid: Tangent line and finite differences.
- `AI-01-L08` **Multivariate calculus:** Partial derivatives, gradients, Jacobian, Hessian. Learning aid: Contour and gradient field.
- `AI-01-L09` **Chain rule:** Composition, derivative paths. Learning aid: Computational graph derivative trace.
- `AI-01-L10` **Probability:** Sample spaces, conditional probability, independence. Learning aid: Editable probability tree.
- `AI-01-L11` **Bayes theorem:** Prior, likelihood, evidence, posterior. Learning aid: Diagnostic test base-rate example.
- `AI-01-L12` **Random variables:** Discrete and continuous, expectation, variance. Learning aid: Seeded sampling distribution.
- `AI-01-L13` **Common distributions:** Bernoulli, binomial, Gaussian, uniform, Poisson. Learning aid: Overlay distributions and histogram.
- `AI-01-L14` **Statistical inference:** Sampling error, confidence intervals, hypothesis tests. Learning aid: Repeated sampling coverage demo.
- `AI-01-L15` **Information theory:** Entropy, cross entropy, KL divergence. Learning aid: Probability slider with entropy graph.
- `AI-01-L16` **Optimization:** Convexity, gradient descent, learning rate, constraints. Learning aid: Loss surface with real iterative updates.
- `AI-01-L17` **Numerical stability:** Floating point, log-sum-exp, overflow, conditioning. Learning aid: Compare stable and naive softmax.
- `AI-01-L18` **Similarity and distance:** Euclidean, Manhattan, cosine, Mahalanobis intuition. Learning aid: Compare points under different metrics.
- Release gate: review canonical notes and numerical fixtures before publishing this track; pending advanced demos must be labelled.

### AI-02 — Artificial Intelligence
- Track specification: [[AI-Academy/Tracks/AI-02-Artificial-Intelligence]]
- Prerequisites: Basic discrete mathematics and algorithms.
- Cross-links: OL-06 Algorithms; OL-07 Graph Theory.
- `AI-02-L01` **AI taxonomy:** Symbolic AI, statistical learning, search, agents. Learning aid: Concept map with linked examples.
- `AI-02-L02` **Intelligent agents:** Observations, actions, environment, objectives. Learning aid: Grid-world agent stepper.
- `AI-02-L03` **State-space search:** States, actions, cost, goal, frontier. Learning aid: Search tree and frontier inspector.
- `AI-02-L04` **Uninformed search:** BFS, DFS, uniform-cost search. Learning aid: Use OL-06 trace adapter.
- `AI-02-L05` **Heuristic search:** A*, greedy best-first, admissibility and consistency. Learning aid: Adjust heuristic and compare expansions.
- `AI-02-L06` **Constraint satisfaction:** Variables, domains, constraints, propagation. Learning aid: Map coloring and backtracking.
- `AI-02-L07` **Game trees:** Minimax, alpha-beta pruning. Learning aid: Small deterministic game tree.
- `AI-02-L08` **Knowledge representation:** Facts, rules, predicates, ontologies. Learning aid: Rule and relation editor.
- `AI-02-L09` **Propositional logic:** Truth assignments, satisfiability, inference. Learning aid: Truth table and formula evaluator.
- `AI-02-L10` **First-order logic:** Quantifiers, unification, limitations. Learning aid: Small symbolic examples with explicit scope.
- `AI-02-L11` **Rule-based systems:** Forward and backward chaining. Learning aid: Trace rule firings on toy facts.
- `AI-02-L12` **Planning:** Preconditions, effects, goal states. Learning aid: Toy blocks-world planner.
- `AI-02-L13` **Uncertainty and decisions:** Expected utility, Bayesian reasoning. Learning aid: Simple decision tree.
- `AI-02-L14` **Bayesian networks:** Conditional independence, inference. Learning aid: Small DAG probability calculator.
- `AI-02-L15` **Multi-agent systems:** Cooperation, conflict, simple coordination. Learning aid: Two-agent toy simulation.
- `AI-02-L16` **AI ethics and limitations:** Fairness, accountability, privacy, human oversight. Learning aid: Case-based checklist and discussion.
- Release gate: review canonical notes and numerical fixtures before publishing this track; pending advanced demos must be labelled.

### AI-03 — Machine Learning
- Track specification: [[AI-Academy/Tracks/AI-03-Machine-Learning]]
- Prerequisites: AI-01 core math; Python basics.
- Cross-links: OL-08 Mathematics; AI-09 Data Science.
- `AI-03-L01` **ML problem formulation:** Features, labels, targets, baselines. Learning aid: Choose task and metric for examples.
- `AI-03-L02` **Dataset splitting:** Train, validation, test, temporal and group splits. Learning aid: Split timeline and leakage detector.
- `AI-03-L03` **Linear regression:** Least squares, MSE, regularization. Learning aid: Editable scatterplot and fitted line.
- `AI-03-L04` **Polynomial regression:** Basis expansion, underfit, overfit. Learning aid: Change degree and observe held-out error.
- `AI-03-L05` **Logistic regression:** Logits, sigmoid, BCE, decision threshold. Learning aid: Binary decision boundary and ROC.
- `AI-03-L06` **k-nearest neighbors:** Distance, k, scaling, tie rules. Learning aid: Point classification with visible neighbors.
- `AI-03-L07` **Naive Bayes:** Conditional independence, smoothing, log probabilities. Learning aid: Toy text classification trace.
- `AI-03-L08` **Decision trees:** Impurity, information gain, split selection. Learning aid: Editable dataset and tree construction.
- `AI-03-L09` **Random forests:** Bootstrap, random features, aggregation. Learning aid: Compare small seeded trees.
- `AI-03-L10` **Boosting:** Residual fitting, AdaBoost intuition, gradient boosting. Learning aid: Stagewise predictions and errors.
- `AI-03-L11` **Support vector machines:** Margin, support vectors, kernels, C. Learning aid: Small 2D margin demonstration.
- `AI-03-L12` **k-means clustering:** Centroids, assignment, inertia, initialization. Learning aid: Animate assignments and centroid updates.
- `AI-03-L13` **Hierarchical clustering:** Linkage, distance, dendrogram. Learning aid: Merge clusters step by step.
- `AI-03-L14` **DBSCAN:** Density, epsilon, min samples, noise. Learning aid: Interactive cluster expansion.
- `AI-03-L15` **Dimensionality reduction:** PCA, t-SNE/UMAP intuition and caveats. Learning aid: PCA live; other projections precomputed and labelled.
- `AI-03-L16` **Regularization:** L1, L2, bias-variance. Learning aid: Coefficient shrinkage and held-out curves.
- `AI-03-L17` **Cross-validation:** Folds, stratification, grouped/time-aware variants. Learning aid: Visual folds with separate test set.
- `AI-03-L18` **Classification metrics:** Confusion matrix, precision, recall, F1, ROC, PR. Learning aid: Adjust threshold; handle undefined metrics.
- `AI-03-L19` **Regression metrics:** MAE, MSE, RMSE, R², residuals. Learning aid: Compare models and outlier effects.
- `AI-03-L20` **Hyperparameter selection:** Grid/random search, validation discipline. Learning aid: Small deterministic sweep and leaderboard.
- `AI-03-L21` **Interpretability:** Permutation importance, partial dependence, SHAP intuition. Learning aid: Toy feature perturbation; no causal claims.
- `AI-03-L22` **Calibration and imbalance:** Reliability, class weights, resampling leakage. Learning aid: Calibration plot and class distribution.
- Release gate: review canonical notes and numerical fixtures before publishing this track; pending advanced demos must be labelled.

### AI-04 — Deep Learning
- Track specification: [[AI-Academy/Tracks/AI-04-Deep-Learning]]
- Prerequisites: AI-01 gradients and matrix algebra; AI-03 loss and validation.
- Cross-links: AI-06 CV; AI-05 NLP; AI-07 LLMs.
- `AI-04-L01` **Perceptron and neurons:** Weighted sum, bias, activation. Learning aid: Editable neuron calculator.
- `AI-04-L02` **Multilayer networks:** Dense layers, shape, parameter count. Learning aid: Build small network and inspect tensors.
- `AI-04-L03` **Activation functions:** Sigmoid, tanh, ReLU, GELU, softmax. Learning aid: Compare functions and derivatives.
- `AI-04-L04` **Forward propagation:** Layer outputs, logits, prediction. Learning aid: Step through a tiny deterministic network.
- `AI-04-L05` **Loss functions:** MSE, BCE, categorical CE. Learning aid: Compute loss for supplied predictions.
- `AI-04-L06` **Backpropagation:** Chain rule, local gradients, accumulation. Learning aid: Scalar graph with reverse pass.
- `AI-04-L07` **Optimizers:** SGD, momentum, RMSProp, Adam. Learning aid: Compare seeded 2D optimization paths.
- `AI-04-L08` **Initialization:** Variance propagation, Xavier, He. Learning aid: Activation histograms across layers.
- `AI-04-L09` **Training loops:** Batch, epoch, shuffle, validation, checkpoints. Learning aid: Small browser-trained MLP.
- `AI-04-L10` **Regularization:** Dropout, weight decay, early stopping. Learning aid: Train/validation curves and eval mode.
- `AI-04-L11` **Normalization:** Batch norm, layer norm, train/eval distinction. Learning aid: Inspect small tensor statistics.
- `AI-04-L12` **Convolutional networks:** Kernels, padding, stride, channels. Learning aid: Sliding kernel and feature maps.
- `AI-04-L13` **Pooling and receptive fields:** Max/average pooling, receptive field growth. Learning aid: Highlight contributing pixels.
- `AI-04-L14` **Residual networks:** Skip connections, identity, gradient paths. Learning aid: Residual block computation trace.
- `AI-04-L15` **Recurrent networks:** Hidden states, BPTT, vanishing gradients. Learning aid: Unroll small sequence network.
- `AI-04-L16` **LSTM and GRU:** Gates, memory, state update. Learning aid: Interactive gate values.
- `AI-04-L17` **Attention foundations:** Q/K/V, scaled dot products, masks. Learning aid: Attention matrix and weighted sum.
- `AI-04-L18` **Transformers:** Multihead attention, residuals, normalization, FFN. Learning aid: Trace a tiny labelled block.
- `AI-04-L19` **Autoencoders:** Bottleneck, reconstruction, representation. Learning aid: Train tiny autoencoder on toy vectors.
- `AI-04-L20` **Training diagnostics:** Gradient norms, NaN, imbalance, data leakage. Learning aid: Troubleshooting experiment gallery.
- Release gate: review canonical notes and numerical fixtures before publishing this track; pending advanced demos must be labelled.

### AI-05 — Natural Language Processing
- Track specification: [[AI-Academy/Tracks/AI-05-Natural-Language-Processing]]
- Prerequisites: AI-03 basics; AI-04 for neural topics.
- Cross-links: AI-07 generative models.
- `AI-05-L01` **Text and Unicode:** Code points, graphemes, normalization, scripts. Learning aid: Inspect English and Bangla text safely.
- `AI-05-L02` **Text preprocessing:** Case, punctuation, normalization, stopwords. Learning aid: Editable pipeline with before/after.
- `AI-05-L03` **Tokenization:** Word, character, subword, whitespace limitations. Learning aid: Compare token sequences.
- `AI-05-L04` **BPE and WordPiece:** Merge rules, vocabulary, unknown tokens. Learning aid: Train tiny BPE and trace merges.
- `AI-05-L05` **N-grams:** Counts, conditional probabilities, smoothing. Learning aid: Build tiny language model.
- `AI-05-L06` **Bag of words and TF-IDF:** Vocabulary, counts, weights, document frequency. Learning aid: Sparse matrix visualizer.
- `AI-05-L07` **Word embeddings:** Distributional semantics, vector similarity. Learning aid: Compare fixed toy embeddings.
- `AI-05-L08` **Word2Vec and GloVe:** CBOW, skip-gram, co-occurrence. Learning aid: Toy objective and training trace.
- `AI-05-L09` **Text classification:** Sentiment, labels, evaluation, bias. Learning aid: Train a small local classifier.
- `AI-05-L10` **Sequence labeling:** BIO tags, token alignment, NER. Learning aid: Span editor and per-token metrics.
- `AI-05-L11` **Language modeling:** Next-token prediction, perplexity. Learning aid: Small n-gram distribution.
- `AI-05-L12` **Sequence-to-sequence:** Encoder-decoder, teacher forcing. Learning aid: Toy sequence alignment.
- `AI-05-L13` **Attention in NLP:** Alignment, queries, keys, values. Learning aid: Tiny cross-attention example.
- `AI-05-L14` **Transformer encoders:** Bidirectional context, masked objectives. Learning aid: Mask and token representation diagram.
- `AI-05-L15` **Machine translation:** Alignment, decoding, BLEU limitations. Learning aid: Small illustrative decoding tree.
- `AI-05-L16` **Text retrieval:** Lexical ranking, BM25, dense vectors. Learning aid: Rank a local corpus.
- `AI-05-L17` **Question answering:** Extractive vs generative, answer spans. Learning aid: Local document span exercise.
- `AI-05-L18` **Multilingual NLP:** Script, segmentation, evaluation, low-resource bias. Learning aid: English/Bangla token and normalization demos.
- `AI-05-L19` **NLP evaluation:** Macro/micro F1, span scoring, hallucination checks. Learning aid: Compute metrics on labelled examples.
- Release gate: review canonical notes and numerical fixtures before publishing this track; pending advanced demos must be labelled.

### AI-06 — Computer Vision
- Track specification: [[AI-Academy/Tracks/AI-06-Computer-Vision]]
- Prerequisites: AI-01 matrix algebra; AI-04 for deep models.
- Cross-links: OL-11 AI-04 Deep Learning; possible image utilities.
- `AI-06-L01` **Digital images:** Pixels, channels, color spaces, bit depth. Learning aid: Pixel grid and RGB/HSV inspector.
- `AI-06-L02` **Image transforms:** Resize, crop, rotate, interpolation. Learning aid: Before/after preview and coordinate mapping.
- `AI-06-L03` **Histograms and contrast:** Intensity, normalization, equalization. Learning aid: Interactive histogram.
- `AI-06-L04` **Convolution and filtering:** Kernel, correlation, padding, stride. Learning aid: Editable 3x3 filter and pixel calculation.
- `AI-06-L05` **Edges and gradients:** Sobel, gradient magnitude, thresholding. Learning aid: Overlay computed gradient map.
- `AI-06-L06` **Morphology:** Erosion, dilation, opening, closing. Learning aid: Binary mask and structuring element.
- `AI-06-L07` **Thresholding and segmentation:** Global/adaptive threshold, connected components. Learning aid: Adjust threshold on synthetic image.
- `AI-06-L08` **Feature descriptors:** Corners, local patches, feature matching. Learning aid: Toy matching and ambiguity.
- `AI-06-L09` **Geometric vision:** Homography, perspective, calibration intuition. Learning aid: Transform a checkerboard.
- `AI-06-L10` **CNN classifiers:** Feature maps, logits, accuracy. Learning aid: Small model inference or deterministic toy.
- `AI-06-L11` **Object detection:** Boxes, IoU, confidence, NMS. Learning aid: Draw boxes and compute IoU/NMS.
- `AI-06-L12` **Semantic segmentation:** Class masks, IoU, Dice. Learning aid: Compare masks and metrics.
- `AI-06-L13` **Instance segmentation:** Separate object masks and evaluation. Learning aid: Inspect labelled toy objects.
- `AI-06-L14` **Tracking:** Association, motion, identity switches. Learning aid: Synthetic moving objects.
- `AI-06-L15` **Vision transformers:** Patch embeddings, position, attention. Learning aid: Patch grid to token trace.
- `AI-06-L16` **Generative vision:** Autoencoder, GAN, diffusion concepts. Learning aid: Toy denoising and latent diagrams.
- `AI-06-L17` **Data augmentation:** Flips, crops, color jitter, label transforms. Learning aid: Preview image and mask alignment.
- `AI-06-L18` **Remote sensing vision:** Multispectral imagery, NDWI, temporal/spatial split. Learning aid: Synthetic raster and erosion research example.
- `AI-06-L19` **Evaluation and failure analysis:** mAP definitions, IoU thresholds, class imbalance. Learning aid: Compute small fixtures and inspect errors.
- Release gate: review canonical notes and numerical fixtures before publishing this track; pending advanced demos must be labelled.

### AI-07 — Generative AI & LLMs
- Track specification: [[AI-Academy/Tracks/AI-07-Generative-AI-and-LLMs]]
- Prerequisites: AI-04 attention; AI-05 tokenization.
- Cross-links: AI-05 NLP; AI-11 Engineering.
- `AI-07-L01` **Generative modeling:** Discriminative vs generative, likelihood, sampling. Learning aid: Toy probability distribution.
- `AI-07-L02` **Language model architecture:** Decoder-only, encoder-only, encoder-decoder. Learning aid: Compare block diagrams.
- `AI-07-L03` **Tokenization and context:** Vocabulary, special tokens, context length. Learning aid: Token inspector with model version.
- `AI-07-L04` **Self-attention:** Q/K/V, scale, softmax, masks. Learning aid: Compute tiny attention matrix.
- `AI-07-L05` **Multihead attention:** Head dimensions, concat, projection. Learning aid: Compare independently computed heads.
- `AI-07-L06` **Positional methods:** Sinusoidal, learned, rotary intuition. Learning aid: Plot positions and rotations.
- `AI-07-L07` **Autoregressive decoding:** Causal masks, next-token logits, KV cache. Learning aid: Token-by-token trace and cache shapes.
- `AI-07-L08` **Sampling:** Temperature, top-k, top-p, greedy. Learning aid: Interactive probability distribution with seeded sample.
- `AI-07-L09` **Embeddings and vector search:** Cosine, dot product, normalized retrieval. Learning aid: Rank local toy documents.
- `AI-07-L10` **RAG pipeline:** Chunk, embed, retrieve, rerank, generate, cite. Learning aid: Local evidence retrieval; simulated generation labelled.
- `AI-07-L11` **Prompt engineering:** Task, context, constraints, examples, evaluation. Learning aid: Template builder and test cases.
- `AI-07-L12` **Tool calling and agents:** Schemas, planner/executor, permissions, failure. Learning aid: Deterministic mock tool trace.
- `AI-07-L13` **Fine-tuning and adaptation:** SFT, LoRA, preference optimization concepts. Learning aid: Parameter count and adapter diagrams.
- `AI-07-L14` **Quantization:** Precision, scale, zero point, error. Learning aid: Quantize small tensor with error graph.
- `AI-07-L15` **Diffusion:** Noise schedule, denoising, conditioning. Learning aid: Toy 1D/2D noise process, not actual image synthesis.
- `AI-07-L16` **GANs and VAEs:** Adversarial objectives, latent distributions. Learning aid: Toy objective and latent map.
- `AI-07-L17` **LLM evaluation:** Task metrics, human review, contamination, safety. Learning aid: Evaluation rubric and local test records.
- `AI-07-L18` **Multimodal models:** Text/image/audio embeddings and fusion. Learning aid: Shape and modality alignment visualizer.
- `AI-07-L19` **Local models:** Download consent, memory, licence, runtime compatibility. Learning aid: Optional verified small-model inference.
- `AI-07-L20` **Responsible deployment:** Prompt injection, privacy, unsafe output, uncertainty. Learning aid: Simulated defense and validation checklist.
- Release gate: review canonical notes and numerical fixtures before publishing this track; pending advanced demos must be labelled.

### AI-08 — Reinforcement Learning
- Track specification: [[AI-Academy/Tracks/AI-08-Reinforcement-Learning]]
- Prerequisites: AI-01 probability; AI-03 learning basics.
- Cross-links: OL-06 Algorithms; AI-04 Deep Learning.
- `AI-08-L01` **Agent-environment loop:** State, action, reward, policy, trajectory. Learning aid: Editable grid world.
- `AI-08-L02` **Markov decision processes:** Transition probabilities, rewards, discount. Learning aid: Small transition graph.
- `AI-08-L03` **Returns and value functions:** Discounted return, V and Q. Learning aid: Calculate trajectory returns.
- `AI-08-L04` **Bellman equations:** Expectation and optimality. Learning aid: One-state and grid backups.
- `AI-08-L05` **Dynamic programming:** Policy evaluation, improvement, value iteration. Learning aid: Animate value table updates.
- `AI-08-L06` **Multi-armed bandits:** Exploration, exploitation, regret. Learning aid: Seeded bandit reward history.
- `AI-08-L07` **Monte Carlo methods:** Episode returns, first/every visit. Learning aid: Trace toy trajectories.
- `AI-08-L08` **Temporal difference:** TD target, error, bootstrapping. Learning aid: Stepwise update table.
- `AI-08-L09` **SARSA:** On-policy control, epsilon greedy. Learning aid: Grid learning trace.
- `AI-08-L10` **Q-learning:** Off-policy target and terminal handling. Learning aid: Compare Q-table updates.
- `AI-08-L11` **Deep Q networks:** Replay buffer, target network, stability. Learning aid: Toy replay/target diagram; optional tiny agent.
- `AI-08-L12` **Policy gradients:** Log probability, reward weighting. Learning aid: Two-action toy gradient.
- `AI-08-L13` **Actor-critic:** Policy and value, advantage. Learning aid: Illustrative small update trace.
- `AI-08-L14` **Reward design:** Reward shaping, specification gaming. Learning aid: Grid-world failure cases.
- `AI-08-L15` **Evaluation:** Multiple seeds, uncertainty, environment separation. Learning aid: Learning curves with seed bands.
- `AI-08-L16` **Offline and model-based RL:** Dataset coverage, dynamics models, planning. Learning aid: Toy counterexample and model rollouts.
- Release gate: review canonical notes and numerical fixtures before publishing this track; pending advanced demos must be labelled.

### AI-09 — Data Science & Data Visualization
- Track specification: [[AI-Academy/Tracks/AI-09-Data-Science]]
- Prerequisites: Basic statistics and spreadsheet/Python literacy.
- Cross-links: AI-01 math; OL-08 Mathematics.
- `AI-09-L01` **Data types and schemas:** Numeric, categorical, dates, missing values. Learning aid: CSV schema inspector.
- `AI-09-L02` **Data collection:** Sampling, consent, provenance, measurement. Learning aid: Dataset card builder.
- `AI-09-L03` **Data cleaning:** Missingness, duplicates, inconsistent values. Learning aid: Preview transformations and audit log.
- `AI-09-L04` **Exploratory analysis:** Summary stats, distributions, relationships. Learning aid: Interactive histogram and scatterplot.
- `AI-09-L05` **Data visualization:** Encodings, axes, scales, perceptual accuracy. Learning aid: Chart selector with warnings.
- `AI-09-L06` **Feature engineering:** Encoding, scaling, interactions, lag features. Learning aid: Fit on train only and transform holdout.
- `AI-09-L07` **Outliers:** Robust statistics, detection, contextual interpretation. Learning aid: Compare IQR and z-score.
- `AI-09-L08` **Imbalanced data:** Class prevalence, sampling, weighting. Learning aid: Distribution and split comparison.
- `AI-09-L09` **Time series:** Trend, seasonality, lag, temporal split. Learning aid: Rolling plot and leakage demo.
- `AI-09-L10` **Geospatial data:** Coordinate systems, raster/vector, spatial leakage. Learning aid: Toy spatial blocks and map view.
- `AI-09-L11` **Data pipelines:** Reproducible transformations, fit/transform. Learning aid: Pipeline DAG and step inspection.
- `AI-09-L12` **Statistical comparison:** Effect sizes, intervals, tests, assumptions. Learning aid: Sampling distribution and interval demo.
- `AI-09-L13` **Experiment design:** Randomization, confounding, causal limits. Learning aid: Synthetic A/B experiment.
- `AI-09-L14` **Dataset documentation:** Data cards, limitations, licences. Learning aid: Markdown dataset card export.
- `AI-09-L15` **Data quality testing:** Ranges, schema, missingness, drift. Learning aid: Run checks on local dataset.
- `AI-09-L16` **Reporting:** Narrative, chart captions, reproducibility. Learning aid: Export report with provenance.
- Release gate: review canonical notes and numerical fixtures before publishing this track; pending advanced demos must be labelled.

### AI-10 — Graph Machine Learning & GNNs
- Track specification: [[AI-Academy/Tracks/AI-10-Graph-Machine-Learning]]
- Prerequisites: OL-07 graph basics; AI-01 matrices; AI-04 neural networks.
- Cross-links: OL-07 Graph Theory and OL-06 graph algorithms.
- `AI-10-L01` **Graph representations:** Adjacency list/matrix, directed/weighted graph. Learning aid: Graph editor with linked matrix.
- `AI-10-L02` **Node and edge features:** Feature matrices, edge attributes, labels. Learning aid: Inspect graph tensor shapes.
- `AI-10-L03` **Graph statistics:** Degree, connectivity, clustering, centrality. Learning aid: Use graph core and show metrics.
- `AI-10-L04` **Graph tasks:** Node classification, link prediction, graph classification. Learning aid: Choose labelled task and split.
- `AI-10-L05` **Graph embeddings:** Random walks, DeepWalk/node2vec intuition. Learning aid: Seeded walk and toy embedding view.
- `AI-10-L06` **Message passing:** Neighborhood aggregation, update, readout. Learning aid: Animate real aggregation on small graph.
- `AI-10-L07` **Graph convolution:** Normalized adjacency, self loops, linear transform. Learning aid: Compute GCN layer by hand and code.
- `AI-10-L08` **GraphSAGE:** Sample and aggregate neighborhoods. Learning aid: Seeded sample and update trace.
- `AI-10-L09` **Graph attention:** Edge attention, neighborhood softmax. Learning aid: Compute normalized weights per node.
- `AI-10-L10` **Graph pooling:** Mean/sum/max readout, graph representation. Learning aid: Compare graph-level embeddings.
- `AI-10-L11` **Oversmoothing:** Repeated propagation, feature convergence. Learning aid: Graph layer depth and similarity plot.
- `AI-10-L12` **Graph transformers:** Global attention, graph positional structure. Learning aid: Toy attention with structural bias.
- `AI-10-L13` **Knowledge graphs:** Entities, relations, triples, link prediction. Learning aid: Edit triples and inspect relation types.
- `AI-10-L14` **Temporal and heterogeneous graphs:** Types, time, event ordering. Learning aid: Typed graph and event timeline.
- `AI-10-L15` **Graph evaluation:** Transductive/inductive, leakage, negative sampling. Learning aid: Split viewer with forbidden edges.
- `AI-10-L16` **Graph applications:** Citation networks, transport, molecular graphs. Learning aid: Small synthetic project scenarios.
- Release gate: review canonical notes and numerical fixtures before publishing this track; pending advanced demos must be labelled.

### AI-11 — AI Engineering & MLOps
- Track specification: [[AI-Academy/Tracks/AI-11-AI-Engineering-and-MLOps]]
- Prerequisites: AI-03 model lifecycle; basic software engineering.
- Cross-links: OpenLab platform engineering conventions.
- `AI-11-L01` **Project architecture:** Data, training, inference, evaluation, interfaces. Learning aid: Editable pipeline diagram.
- `AI-11-L02` **Experiment tracking:** Run IDs, seeds, params, metrics, artifacts. Learning aid: Local experiment registry.
- `AI-11-L03` **Model registry:** Version, digest, provenance, approval. Learning aid: Model-card workflow mock.
- `AI-11-L04` **Packaging and environments:** Dependency pinning, reproducibility, containers. Learning aid: Generate configuration examples, not deploy.
- `AI-11-L05` **Serving patterns:** Batch, online, streaming, latency and throughput. Learning aid: Queue and request simulation.
- `AI-11-L06` **Inference optimization:** Batching, caching, quantization, profiling. Learning aid: Synthetic benchmark explorer.
- `AI-11-L07` **Deployment:** CI/CD, canary, rollback, infrastructure. Learning aid: Architecture and release checklist.
- `AI-11-L08` **Monitoring:** Drift, quality, latency, errors. Learning aid: Synthetic monitoring dashboard.
- `AI-11-L09` **Data/model validation:** Schema, regression tests, evaluation gates. Learning aid: Local validation runner.
- `AI-11-L10` **Observability:** Logs, metrics, traces, privacy. Learning aid: Trace a simulated request.
- `AI-11-L11` **RAG engineering:** Index versions, retrieval eval, caching. Learning aid: Local retrieval experiment.
- `AI-11-L12` **Security and privacy:** Threat model, prompt injection, data isolation. Learning aid: Review simulated scenarios.
- `AI-11-L13` **Cost planning:** Tokens, throughput, compute assumptions. Learning aid: User-supplied cost calculator.
- `AI-11-L14` **Edge/browser AI:** WASM, WebGPU, model downloads, memory. Learning aid: Runtime capability and model inspector.
- `AI-11-L15` **Governance:** Model cards, licences, risk review, human oversight. Learning aid: Export checklist and evidence.
- `AI-11-L16` **Production incidents:** Rollback, degraded mode, postmortem. Learning aid: Scenario-based troubleshooting.
- Release gate: review canonical notes and numerical fixtures before publishing this track; pending advanced demos must be labelled.

### AI-12 — AI Research & Projects
- Track specification: [[AI-Academy/Tracks/AI-12-Research-and-Projects]]
- Prerequisites: AI-03 evaluation; AI-09 data provenance.
- Cross-links: All AI tracks and domain labs.
- `AI-12-L01` **Research questions:** Problem, hypothesis, scope, measurable outcome. Learning aid: Question refinement worksheet.
- `AI-12-L02` **Literature search:** Search terms, inclusion rules, citations. Learning aid: Local bibliography and search log.
- `AI-12-L03` **Paper reading:** Problem, method, datasets, results, limitations. Learning aid: Structured paper note template.
- `AI-12-L04` **Reproducibility:** Seeds, code, data, versions, hardware. Learning aid: Experiment reproducibility checklist.
- `AI-12-L05` **Baselines:** Simple models, fair comparisons, ablations. Learning aid: Baseline plan builder.
- `AI-12-L06` **Experimental design:** Splits, controls, metrics, sample size. Learning aid: Split and experiment matrix.
- `AI-12-L07` **Ablation studies:** Isolate components, control confounders. Learning aid: Ablation table with user-provided results.
- `AI-12-L08` **Error analysis:** Failure categories, slices, qualitative examples. Learning aid: Local error taxonomy.
- `AI-12-L09` **Uncertainty:** Confidence intervals, multiple seeds, test limitations. Learning aid: Seed summary and interval chart.
- `AI-12-L10` **Reporting results:** Tables, plots, effect sizes, honest claims. Learning aid: Export results with source metadata.
- `AI-12-L11` **Research ethics:** Consent, privacy, licence, risks, authorship. Learning aid: Research review worksheet.
- `AI-12-L12` **AI project planning:** Requirements, architecture, datasets, milestones. Learning aid: Project brief and prompt builder.
- `AI-12-L13` **Portfolio projects:** ML, NLP, CV, RAG and GNN projects. Learning aid: Project cards with acceptance criteria.
- `AI-12-L14` **Remote sensing case study:** Bankline change, spatial-temporal validation, erosion forecasts. Learning aid: Synthetic spatial-temporal split and project plan.
- `AI-12-L15` **Paper implementation:** Reimplement small methods, compare expected outputs. Learning aid: Traceability checklist.
- `AI-12-L16` **Publication preparation:** Abstract, methods, limitations, references. Learning aid: Markdown outline with evidence gaps.
- Release gate: review canonical notes and numerical fixtures before publishing this track; pending advanced demos must be labelled.

## 17 — Delivery stages and release boundaries
- P0: academy landing, note renderer, lesson manifest, source registry, navigation, local annotations and Markdown export.
- P0 content: author a reviewed starter set of notes for math, AI overview, ML and deep learning. A proposed curriculum entry is not a published lesson.
- P1: gradient descent, regression, classification, clustering, matrix transforms, attention, convolution, graph aggregation; one verified engine per selected lab.
- P1: prerequisite graph, practice quizzes, glossary, bookmarked learning paths and local project/prompt templates.
- P2: expand all twelve tracks with original notes, reviewed references and worked problems before expanding visualization count.
- P2: optional curated videos, dataset import, comparison workspace and research templates.
- P3: optional browser Python, tiny neural network training and selected model inference after runtime/size/licence validation.
- P4: advanced ML, GNN, RL, multimodal and MLOps labs; heavy workflows remain explanatory or external if client-side infeasible.
- Deliver independently by track and lesson; do not block the Academy launch on all curriculum topics.
- Do not bundle all code, model weights, videos or images into the initial route.
- Never mark an unfinished track complete. Show authored/reviewed/published counts separately from planned lessons.

## 18 — Acceptance test registry
### Content and navigation
- [ ] Lesson ID stable across rebuilds; duplicate rejected.
- [ ] Missing prerequisite ID detected with actionable file reference.
- [ ] Prerequisite cycle rejected; related-edge cycles allowed.
- [ ] Draft lesson hidden from public catalog or clearly draft in author preview.
- [ ] Math renders and source remains copyable; invalid expression gives readable fallback.
- [ ] Internal anchors, browser back, deep link and route alias work after refresh.
- [ ] Resource links and title/author metadata checked; unavailable video fallback works.
- [ ] Notes remain readable with network disabled after required files are locally available.
- [ ] Search result does not load full model runtime or expose private notes to remote services.
### Interaction and algorithms
- [ ] Fixed inputs produce expected fixture outputs in section 13.
- [ ] Step forward/back yields same state at same trace index.
- [ ] Pause/resume preserves state; reset cancels current job and clears stale events.
- [ ] Updating inputs invalidates trace with explicit recompute; previous job cannot mutate new state.
- [ ] Invalid shape, NaN, overflow and zero-denominator cases handled explicitly.
- [ ] Metrics use documented denominators and actual prediction arrays.
- [ ] Seeded fixtures reproducible within stated backend tolerance.
- [ ] Train/test split and preprocessing leakage tests pass.
- [ ] Graph attention mask, CNN kernel output and RL terminal semantics independently checked.
### Data and privacy
- [ ] Note autosave persists through reload; quota failure offers export.
- [ ] Private notes never embedded in share URL or sent to third-party endpoints.
- [ ] Export/import roundtrip preserves note IDs, tags, timestamps and content.
- [ ] Duplicate import prompts for merge/replace; invalid schema rejected.
- [ ] Deleted annotations do not reappear after reload.
- [ ] No external video request before click-to-load; fallback link works offline as a saved reference.
- [ ] Optional model download shows size and origin; cancellation and cache clearing tested.
- [ ] Unsafe raw HTML, script URL, malformed import and dangerous path rejected.
### Accessibility and performance
- [ ] Keyboard users can reach lesson navigation, controls, graphs via list and notes editor.
- [ ] Screen reader gets meaningful chart summary and current animation step.
- [ ] Focus visible in both themes; contrast verified against real backgrounds.
- [ ] Reduced-motion mode changes state without movement; no flashing effects.
- [ ] Mobile width 360px has no unintended horizontal page overflow.
- [ ] Long equations and code scroll in labelled regions without trapping focus.
- [ ] Main route loads without ML/Python model runtime; measure actual bundle output.
- [ ] Worker cancellation, stale event rejection and resource disposal verified.
- [ ] Low-memory/unsupported WebGPU path shows fallback or a clear unsupported message.
- [ ] Actual performance and accessibility outcomes reported separately from targets.

## 19 — Visual reference regeneration prompts
### Desktop notes-first reference (16:9)
Create a high-resolution realistic web application screenshot for OpenLab OL-11 AI Academy. Dark navy scientific instrument style, compact 64px header, precise 4–8px corners, restrained blue accents, no people. Left navigation shows 12 AI tracks and selected Deep Learning / Backpropagation. Center is a readable textbook article, not a dashboard grid: headline, intuitive explanation, equation, worked numerical example, tiny computational graph, code excerpt and inline experiment link. Right rail shows lesson contents, prerequisites, related concepts and personal notes. Include clearly labelled Read / Explore / Practice tabs. Avoid invented scientific claims, fake benchmark data and excessive decoration. Use large enough typography and whitespace. Treat diagram values as illustrative until verified.
### Interactive attention reference (16:9)
Same design language, left chapter nav, center token sequence and computed-looking attention heatmap with explicit row/column axes, right Q/K/V tensor inspector, bottom step timeline, math and pseudocode; label mock values illustrative. Include a visible link back to the written lesson and a static reading fallback.
### Knowledge graph reference (16:9)
Same app with track-level concept graph, selected Gradient Descent node, labelled prerequisite arrows, filter controls and accessible list toggle. Right inspector links derivatives, loss, optimizers and backpropagation. No illegible giant hairball or decorative fake network.
### Mobile and light theme references
Generate a single-column lesson reader at 390px width, collapsible contents, horizontally scrollable formula/code block, inline experiment and explicit personal note action. Generate desktop light theme with same layout and restrained scientific colors; maintain contrast and typography rather than invent new branding.

## 20 — Coding agent instructions
- Read this master and existing platform contracts before editing. Inspect package manifests, router and design tokens; report conflicts before proceeding.
- Treat the twelve track files as proposals, not instruction to generate hundreds of shallow placeholders.
- Begin by implementing P0 with the sample lesson and a small reviewed content set; build real navigation and local note export.
- Use the template for new notes and write them as original learning resources with verified source records.
- Produce an implementation plan, route map, manifest schema, component ownership and test plan before large code edits.
- Do not silently install new dependencies or edit unrelated modules. Record proposed dependency, licence, version and rationale.
- Keep scientific logic and rendering separate. Numerical model and animation events must be testable without a browser.
- Prefer SVG/CSS for small diagrams and accessible charts; defer GPU/Canvas/3D until needed.
- Test real behavior instead of claiming successful implementation from screenshots.
- Report feature readiness, content readiness, test execution, unresolved scientific questions, source/licence status, and remaining tasks separately.
- Never create fake lesson counts, fake citations, fake model output or false progress indicators.
- End each implementation phase with changed files, actual checks, failures and exact next work.

## 21 — Next authoring sequence
- First complete [[AI-Academy/Tracks/AI-01-Mathematical-Foundations]] and [[AI-Academy/Tracks/AI-03-Machine-Learning]] detailed content plans.
- Then AI-04 Deep Learning, AI-05 NLP, AI-06 Computer Vision and AI-07 Generative AI.
- Follow with AI-10 Graph ML alongside OL-07, then AI-02, AI-08, AI-09, AI-11 and AI-12 as interests dictate.
- Use [[AI-Academy/Templates/AI-Lesson-Template]] for note authoring and [[AI-Academy/Examples/Gradient-Descent]] as a worked example.
- Preserve the parent ID and previous archive; no actual code, full dataset download, external video embed validation or implementation tests have been performed.
