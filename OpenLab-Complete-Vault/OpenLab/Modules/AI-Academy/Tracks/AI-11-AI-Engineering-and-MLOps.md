# AI-11 — AI Engineering & MLOps

**Parent:** [[../../OL-11-Machine-Learning]]
**Status:** Curriculum and implementation planning draft. Full lesson notes and individual lab specs are not yet authored.
**Prerequisites:** AI-03 model lifecycle; basic software engineering
**Cross-links:** OpenLab platform engineering conventions

## Learning design
- Every row represents a stable proposed lesson ID; split broad topics into chapters only with a recorded redirect and graph update.
- Follow [[../Templates/AI-Lesson-Template]] for all written content. Notes are the release priority.
- Start each lesson with a clear definition and a worked example. Include formal assumptions, source records and limitations.
- Prefer real numerical computation where indicated; label diagram-only or precomputed views.
- Use one primary objective per lesson; include related topics through cross-links, not repeated definitions.

## Curriculum backlog
| Lesson ID | Topic | Required note coverage | Proposed interactive learning aid |
|---|---|---|---|
| AI-11-L01 | Project architecture | Data, training, inference, evaluation, interfaces | Editable pipeline diagram |
| AI-11-L02 | Experiment tracking | Run IDs, seeds, params, metrics, artifacts | Local experiment registry |
| AI-11-L03 | Model registry | Version, digest, provenance, approval | Model-card workflow mock |
| AI-11-L04 | Packaging and environments | Dependency pinning, reproducibility, containers | Generate configuration examples, not deploy |
| AI-11-L05 | Serving patterns | Batch, online, streaming, latency and throughput | Queue and request simulation |
| AI-11-L06 | Inference optimization | Batching, caching, quantization, profiling | Synthetic benchmark explorer |
| AI-11-L07 | Deployment | CI/CD, canary, rollback, infrastructure | Architecture and release checklist |
| AI-11-L08 | Monitoring | Drift, quality, latency, errors | Synthetic monitoring dashboard |
| AI-11-L09 | Data/model validation | Schema, regression tests, evaluation gates | Local validation runner |
| AI-11-L10 | Observability | Logs, metrics, traces, privacy | Trace a simulated request |
| AI-11-L11 | RAG engineering | Index versions, retrieval eval, caching | Local retrieval experiment |
| AI-11-L12 | Security and privacy | Threat model, prompt injection, data isolation | Review simulated scenarios |
| AI-11-L13 | Cost planning | Tokens, throughput, compute assumptions | User-supplied cost calculator |
| AI-11-L14 | Edge/browser AI | WASM, WebGPU, model downloads, memory | Runtime capability and model inspector |
| AI-11-L15 | Governance | Model cards, licences, risk review, human oversight | Export checklist and evidence |
| AI-11-L16 | Production incidents | Rollback, degraded mode, postmortem | Scenario-based troubleshooting |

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
