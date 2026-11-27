# AI-10 — Graph Machine Learning & GNNs

**Parent:** [[../../OL-11-Machine-Learning]]
**Status:** Curriculum and implementation planning draft. Full lesson notes and individual lab specs are not yet authored.
**Prerequisites:** OL-07 graph basics; AI-01 matrices; AI-04 neural networks
**Cross-links:** OL-07 Graph Theory and OL-06 graph algorithms

## Learning design
- Every row represents a stable proposed lesson ID; split broad topics into chapters only with a recorded redirect and graph update.
- Follow [[../Templates/AI-Lesson-Template]] for all written content. Notes are the release priority.
- Start each lesson with a clear definition and a worked example. Include formal assumptions, source records and limitations.
- Prefer real numerical computation where indicated; label diagram-only or precomputed views.
- Use one primary objective per lesson; include related topics through cross-links, not repeated definitions.

## Curriculum backlog
| Lesson ID | Topic | Required note coverage | Proposed interactive learning aid |
|---|---|---|---|
| AI-10-L01 | Graph representations | Adjacency list/matrix, directed/weighted graph | Graph editor with linked matrix |
| AI-10-L02 | Node and edge features | Feature matrices, edge attributes, labels | Inspect graph tensor shapes |
| AI-10-L03 | Graph statistics | Degree, connectivity, clustering, centrality | Use graph core and show metrics |
| AI-10-L04 | Graph tasks | Node classification, link prediction, graph classification | Choose labelled task and split |
| AI-10-L05 | Graph embeddings | Random walks, DeepWalk/node2vec intuition | Seeded walk and toy embedding view |
| AI-10-L06 | Message passing | Neighborhood aggregation, update, readout | Animate real aggregation on small graph |
| AI-10-L07 | Graph convolution | Normalized adjacency, self loops, linear transform | Compute GCN layer by hand and code |
| AI-10-L08 | GraphSAGE | Sample and aggregate neighborhoods | Seeded sample and update trace |
| AI-10-L09 | Graph attention | Edge attention, neighborhood softmax | Compute normalized weights per node |
| AI-10-L10 | Graph pooling | Mean/sum/max readout, graph representation | Compare graph-level embeddings |
| AI-10-L11 | Oversmoothing | Repeated propagation, feature convergence | Graph layer depth and similarity plot |
| AI-10-L12 | Graph transformers | Global attention, graph positional structure | Toy attention with structural bias |
| AI-10-L13 | Knowledge graphs | Entities, relations, triples, link prediction | Edit triples and inspect relation types |
| AI-10-L14 | Temporal and heterogeneous graphs | Types, time, event ordering | Typed graph and event timeline |
| AI-10-L15 | Graph evaluation | Transductive/inductive, leakage, negative sampling | Split viewer with forbidden edges |
| AI-10-L16 | Graph applications | Citation networks, transport, molecular graphs | Small synthetic project scenarios |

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
