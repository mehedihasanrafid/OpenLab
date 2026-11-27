# Current checkpoint and roadmap

**Checkpoint:** After AI-07, 2026-11-27. Documentation only. This file supersedes older historical next-step instructions in the original master note.

## Current progress

- Platform architecture, shared design system and coding handoff: detailed proposals available.
- Parent modules: 6 of 15 detailed; 9 initial drafts remain.
- AI tracks: 6 of 12 detailed; 6 initial drafts remain.
- 36 original educational notes. They cover selected concepts, not the entire curriculum. The 214 proposed lesson topics in the initial Academy plan are not all authored.
- All 15 selected parent IDs and all 12 AI IDs preserved. Candidate OL-16–OL-30 ideas are not approved scope.
- No frontend implementation, deployment or browser acceptance testing yet.

## Parent modules

| ID | Document | Status | Lines |
|---|---|---|---:|
| OL-01 | [[Modules/OL-01-Periodic-Table]] | Detailed proposal | 812 |
| OL-02 | [[Modules/OL-02-Universal-Converter]] | Detailed proposal | 697 |
| OL-03 | [[Modules/OL-03-Electronics-Toolbox]] | Detailed proposal | 913 |
| OL-04 | [[Modules/OL-04-Solar-System]] | Detailed proposal | 853 |
| OL-05 | [[Modules/OL-05-Physics-Lab]] | Initial draft | 60 |
| OL-06 | [[Modules/OL-06-Algorithms]] | Detailed proposal | 983 |
| OL-07 | [[Modules/OL-07-Graph-Theory]] | Initial draft | 60 |
| OL-08 | [[Modules/OL-08-Mathematics]] | Initial draft | 60 |
| OL-09 | [[Modules/OL-09-Digital-Logic]] | Initial draft | 60 |
| OL-10 | [[Modules/OL-10-Number-Systems]] | Initial draft | 60 |
| OL-11 | [[Modules/OL-11-Machine-Learning]] | Detailed proposal | 696 |
| OL-12 | [[Modules/OL-12-Molecular-Explorer]] | Initial draft | 60 |
| OL-13 | [[Modules/OL-13-PC-Hardware]] | Initial draft | 60 |
| OL-14 | [[Modules/OL-14-Networking]] | Initial draft | 60 |
| OL-15 | [[Modules/OL-15-Design-Studio]] | Initial draft | 60 |

## AI Academy tracks

| ID | Document | Status | Lines |
|---|---|---|---:|
| AI-01 | [[Modules/AI-Academy/Tracks/AI-01-Mathematical-Foundations]] | Detailed proposal | 805 |
| AI-02 | [[Modules/AI-Academy/Tracks/AI-02-Artificial-Intelligence]] | Initial draft | 53 |
| AI-03 | [[Modules/AI-Academy/Tracks/AI-03-Machine-Learning]] | Detailed proposal | 880 |
| AI-04 | [[Modules/AI-Academy/Tracks/AI-04-Deep-Learning]] | Detailed proposal | 664 |
| AI-05 | [[Modules/AI-Academy/Tracks/AI-05-Natural-Language-Processing]] | Detailed proposal | 853 |
| AI-06 | [[Modules/AI-Academy/Tracks/AI-06-Computer-Vision]] | Detailed proposal | 698 |
| AI-07 | [[Modules/AI-Academy/Tracks/AI-07-Generative-AI-and-LLMs]] | Detailed proposal | 813 |
| AI-08 | [[Modules/AI-Academy/Tracks/AI-08-Reinforcement-Learning]] | Initial draft | 53 |
| AI-09 | [[Modules/AI-Academy/Tracks/AI-09-Data-Science]] | Initial draft | 53 |
| AI-10 | [[Modules/AI-Academy/Tracks/AI-10-Graph-Machine-Learning]] | Initial draft | 53 |
| AI-11 | [[Modules/AI-Academy/Tracks/AI-11-AI-Engineering-and-MLOps]] | Initial draft | 53 |
| AI-12 | [[Modules/AI-Academy/Tracks/AI-12-Research-and-Projects]] | Initial draft | 53 |

## Next detailed documentation sequence

The first two items follow the last agreed next steps. The remainder is a proposed order, adjustable by the owner. A checkbox means the detailed specification has been prepared, not that software or all lessons are complete.

- [ ] **OL-07 Graph Theory — NEXT.** Graph editor, theoretical notes, representations, graph properties, algorithms, traces, layouts and shared interfaces. Link OL-06.
- [ ] **AI-10 Graph Machine Learning & GNNs.** Graph embeddings, message passing, GCN, GAT, GraphSAGE, graph transformers, knowledge graphs, GraphRAG, evaluation; original notes and interactive labs.
- [ ] AI-08 Reinforcement Learning. MDP, Bellman equations, value/policy iteration, Q-learning, SARSA, policy gradients, actor-critic, exploration and gridworld.
- [ ] AI-09 Data Science. Data quality, EDA, transformations, features, missingness, reproducible pipelines and visual analytics.
- [ ] AI-11 AI Engineering & MLOps. Model packaging, serving, monitoring, experiments, versioning, local models, resource profiling, deployment simulations.
- [ ] AI-12 Research & Projects. Paper reading, literature review, experiment design, reproducibility, evaluation, ablation and report writing.
- [ ] AI-02 Artificial Intelligence. Classical search, logic, reasoning, planning, constraints and knowledge representation; reuse algorithm studio.
- [ ] OL-05 Physics Laboratory (deferred, not removed).
- [ ] OL-08 Mathematical Visualization Studio (reuse Academy math engines).
- [ ] OL-09 Digital Logic Simulator.
- [ ] OL-10 Number System & Binary Playground.
- [ ] OL-12 Molecular Explorer.
- [ ] OL-13 PC Hardware Laboratory.
- [ ] OL-14 Networking Playground.
- [ ] OL-15 UI/UX Design Engineering Studio.

## After specifications

1. Review and freeze platform MVP and one module's release scope.
2. Verify data licences, dependencies and numerical fixtures; review and correct notes. Establish a scientific content review workflow.
3. Implement shell, routing, theme tokens and shared primitives; build a single vertical slice before expanding.
4. Implement module-by-module and keep documentation aligned. Author missing AI lessons in parallel only when file ownership is explicit.
5. Run local unit tests, integration tests, accessibility checks, mobile/device tests, performance checks and static deployment verification.
6. Release only features passing their gates. Keep unimplemented modules discoverable as planned, with honest status indicators.

## Checkpoint template for future updates

- Date and current target:
- Files changed / added:
- Completed scope (documentation / implementation / verification separately):
- Tests actually executed and result:
- Unresolved risks or decisions:
- Previous archive filename:
- New archive filename and verified integrity:
- Next single task:
