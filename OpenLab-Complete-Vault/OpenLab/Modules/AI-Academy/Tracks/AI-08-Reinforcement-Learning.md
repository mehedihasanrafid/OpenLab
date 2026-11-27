# AI-08 — Reinforcement Learning

**Parent:** [[../../OL-11-Machine-Learning]]
**Status:** Curriculum and implementation planning draft. Full lesson notes and individual lab specs are not yet authored.
**Prerequisites:** AI-01 probability; AI-03 learning basics
**Cross-links:** OL-06 Algorithms; AI-04 Deep Learning

## Learning design
- Every row represents a stable proposed lesson ID; split broad topics into chapters only with a recorded redirect and graph update.
- Follow [[../Templates/AI-Lesson-Template]] for all written content. Notes are the release priority.
- Start each lesson with a clear definition and a worked example. Include formal assumptions, source records and limitations.
- Prefer real numerical computation where indicated; label diagram-only or precomputed views.
- Use one primary objective per lesson; include related topics through cross-links, not repeated definitions.

## Curriculum backlog
| Lesson ID | Topic | Required note coverage | Proposed interactive learning aid |
|---|---|---|---|
| AI-08-L01 | Agent-environment loop | State, action, reward, policy, trajectory | Editable grid world |
| AI-08-L02 | Markov decision processes | Transition probabilities, rewards, discount | Small transition graph |
| AI-08-L03 | Returns and value functions | Discounted return, V and Q | Calculate trajectory returns |
| AI-08-L04 | Bellman equations | Expectation and optimality | One-state and grid backups |
| AI-08-L05 | Dynamic programming | Policy evaluation, improvement, value iteration | Animate value table updates |
| AI-08-L06 | Multi-armed bandits | Exploration, exploitation, regret | Seeded bandit reward history |
| AI-08-L07 | Monte Carlo methods | Episode returns, first/every visit | Trace toy trajectories |
| AI-08-L08 | Temporal difference | TD target, error, bootstrapping | Stepwise update table |
| AI-08-L09 | SARSA | On-policy control, epsilon greedy | Grid learning trace |
| AI-08-L10 | Q-learning | Off-policy target and terminal handling | Compare Q-table updates |
| AI-08-L11 | Deep Q networks | Replay buffer, target network, stability | Toy replay/target diagram; optional tiny agent |
| AI-08-L12 | Policy gradients | Log probability, reward weighting | Two-action toy gradient |
| AI-08-L13 | Actor-critic | Policy and value, advantage | Illustrative small update trace |
| AI-08-L14 | Reward design | Reward shaping, specification gaming | Grid-world failure cases |
| AI-08-L15 | Evaluation | Multiple seeds, uncertainty, environment separation | Learning curves with seed bands |
| AI-08-L16 | Offline and model-based RL | Dataset coverage, dynamics models, planning | Toy counterexample and model rollouts |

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
