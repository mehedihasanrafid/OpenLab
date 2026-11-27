# AI-02 — Artificial Intelligence

**Parent:** [[../../OL-11-Machine-Learning]]
**Status:** Curriculum and implementation planning draft. Full lesson notes and individual lab specs are not yet authored.
**Prerequisites:** Basic discrete mathematics and algorithms
**Cross-links:** OL-06 Algorithms; OL-07 Graph Theory

## Learning design
- Every row represents a stable proposed lesson ID; split broad topics into chapters only with a recorded redirect and graph update.
- Follow [[../Templates/AI-Lesson-Template]] for all written content. Notes are the release priority.
- Start each lesson with a clear definition and a worked example. Include formal assumptions, source records and limitations.
- Prefer real numerical computation where indicated; label diagram-only or precomputed views.
- Use one primary objective per lesson; include related topics through cross-links, not repeated definitions.

## Curriculum backlog
| Lesson ID | Topic | Required note coverage | Proposed interactive learning aid |
|---|---|---|---|
| AI-02-L01 | AI taxonomy | Symbolic AI, statistical learning, search, agents | Concept map with linked examples |
| AI-02-L02 | Intelligent agents | Observations, actions, environment, objectives | Grid-world agent stepper |
| AI-02-L03 | State-space search | States, actions, cost, goal, frontier | Search tree and frontier inspector |
| AI-02-L04 | Uninformed search | BFS, DFS, uniform-cost search | Use OL-06 trace adapter |
| AI-02-L05 | Heuristic search | A*, greedy best-first, admissibility and consistency | Adjust heuristic and compare expansions |
| AI-02-L06 | Constraint satisfaction | Variables, domains, constraints, propagation | Map coloring and backtracking |
| AI-02-L07 | Game trees | Minimax, alpha-beta pruning | Small deterministic game tree |
| AI-02-L08 | Knowledge representation | Facts, rules, predicates, ontologies | Rule and relation editor |
| AI-02-L09 | Propositional logic | Truth assignments, satisfiability, inference | Truth table and formula evaluator |
| AI-02-L10 | First-order logic | Quantifiers, unification, limitations | Small symbolic examples with explicit scope |
| AI-02-L11 | Rule-based systems | Forward and backward chaining | Trace rule firings on toy facts |
| AI-02-L12 | Planning | Preconditions, effects, goal states | Toy blocks-world planner |
| AI-02-L13 | Uncertainty and decisions | Expected utility, Bayesian reasoning | Simple decision tree |
| AI-02-L14 | Bayesian networks | Conditional independence, inference | Small DAG probability calculator |
| AI-02-L15 | Multi-agent systems | Cooperation, conflict, simple coordination | Two-agent toy simulation |
| AI-02-L16 | AI ethics and limitations | Fairness, accountability, privacy, human oversight | Case-based checklist and discussion |

## Implementation handoff
1. Read the academy master, OpenLab architecture and shared design system. Inspect the existing code and identify track-owned files.
2. Finalize source/licence records and lesson prerequisite IDs. Write original Markdown notes with checked equations, a worked example and code or pseudocode when relevant.
3. Review the notes for technical correctness and create practice questions with explanations. Keep unreviewed content marked draft.
4. Select the first three high-value visualizations; specify inputs, outputs, model assumptions, trace events and known-answer fixtures.
5. Implement numerical engines separately from React components and use the common lab shell. Avoid adding heavy dependencies for simple diagrams.
6. Add accessible static fallback and reduced-motion mode. Ensure code, math, metrics and animation state agree.
7. Verify export and local annotations, deep links, navigation, responsive layout and offline text behavior.
8. Report files changed, tests actually run, source verification, missing lessons, known limitations and remaining tasks.

## Review checklist
- [ ] Lesson source records verified; no copied unlicensed text or assets.
- [ ] Each lesson has prerequisites, clear objectives, technical explanation, worked example and limitations.
- [ ] Equations and code agree with numerical fixtures; untested code labelled.
- [ ] Visualizations linked to actual notes and evidence; illustrative mode clearly labelled.
- [ ] Interactive lab controls operate on real state; no fake training or placeholder metrics.
- [ ] Reading, navigation, practice and personal notes usable without optional model downloads.
- [ ] Keyboard, mobile and reduced-motion checks executed and documented.
- [ ] Detailed track scope approved before a full coding agent implementation.
