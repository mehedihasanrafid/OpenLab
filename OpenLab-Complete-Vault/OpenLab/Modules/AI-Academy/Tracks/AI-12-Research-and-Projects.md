# AI-12 — AI Research & Projects

**Parent:** [[../../OL-11-Machine-Learning]]
**Status:** Curriculum and implementation planning draft. Full lesson notes and individual lab specs are not yet authored.
**Prerequisites:** AI-03 evaluation; AI-09 data provenance
**Cross-links:** All AI tracks and domain labs

## Learning design
- Every row represents a stable proposed lesson ID; split broad topics into chapters only with a recorded redirect and graph update.
- Follow [[../Templates/AI-Lesson-Template]] for all written content. Notes are the release priority.
- Start each lesson with a clear definition and a worked example. Include formal assumptions, source records and limitations.
- Prefer real numerical computation where indicated; label diagram-only or precomputed views.
- Use one primary objective per lesson; include related topics through cross-links, not repeated definitions.

## Curriculum backlog
| Lesson ID | Topic | Required note coverage | Proposed interactive learning aid |
|---|---|---|---|
| AI-12-L01 | Research questions | Problem, hypothesis, scope, measurable outcome | Question refinement worksheet |
| AI-12-L02 | Literature search | Search terms, inclusion rules, citations | Local bibliography and search log |
| AI-12-L03 | Paper reading | Problem, method, datasets, results, limitations | Structured paper note template |
| AI-12-L04 | Reproducibility | Seeds, code, data, versions, hardware | Experiment reproducibility checklist |
| AI-12-L05 | Baselines | Simple models, fair comparisons, ablations | Baseline plan builder |
| AI-12-L06 | Experimental design | Splits, controls, metrics, sample size | Split and experiment matrix |
| AI-12-L07 | Ablation studies | Isolate components, control confounders | Ablation table with user-provided results |
| AI-12-L08 | Error analysis | Failure categories, slices, qualitative examples | Local error taxonomy |
| AI-12-L09 | Uncertainty | Confidence intervals, multiple seeds, test limitations | Seed summary and interval chart |
| AI-12-L10 | Reporting results | Tables, plots, effect sizes, honest claims | Export results with source metadata |
| AI-12-L11 | Research ethics | Consent, privacy, licence, risks, authorship | Research review worksheet |
| AI-12-L12 | AI project planning | Requirements, architecture, datasets, milestones | Project brief and prompt builder |
| AI-12-L13 | Portfolio projects | ML, NLP, CV, RAG and GNN projects | Project cards with acceptance criteria |
| AI-12-L14 | Remote sensing case study | Bankline change, spatial-temporal validation, erosion forecasts | Synthetic spatial-temporal split and project plan |
| AI-12-L15 | Paper implementation | Reimplement small methods, compare expected outputs | Traceability checklist |
| AI-12-L16 | Publication preparation | Abstract, methods, limitations, references | Markdown outline with evidence gaps |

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
