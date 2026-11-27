# AI-09 — Data Science & Data Visualization

**Parent:** [[../../OL-11-Machine-Learning]]
**Status:** Curriculum and implementation planning draft. Full lesson notes and individual lab specs are not yet authored.
**Prerequisites:** Basic statistics and spreadsheet/Python literacy
**Cross-links:** AI-01 math; OL-08 Mathematics

## Learning design
- Every row represents a stable proposed lesson ID; split broad topics into chapters only with a recorded redirect and graph update.
- Follow [[../Templates/AI-Lesson-Template]] for all written content. Notes are the release priority.
- Start each lesson with a clear definition and a worked example. Include formal assumptions, source records and limitations.
- Prefer real numerical computation where indicated; label diagram-only or precomputed views.
- Use one primary objective per lesson; include related topics through cross-links, not repeated definitions.

## Curriculum backlog
| Lesson ID | Topic | Required note coverage | Proposed interactive learning aid |
|---|---|---|---|
| AI-09-L01 | Data types and schemas | Numeric, categorical, dates, missing values | CSV schema inspector |
| AI-09-L02 | Data collection | Sampling, consent, provenance, measurement | Dataset card builder |
| AI-09-L03 | Data cleaning | Missingness, duplicates, inconsistent values | Preview transformations and audit log |
| AI-09-L04 | Exploratory analysis | Summary stats, distributions, relationships | Interactive histogram and scatterplot |
| AI-09-L05 | Data visualization | Encodings, axes, scales, perceptual accuracy | Chart selector with warnings |
| AI-09-L06 | Feature engineering | Encoding, scaling, interactions, lag features | Fit on train only and transform holdout |
| AI-09-L07 | Outliers | Robust statistics, detection, contextual interpretation | Compare IQR and z-score |
| AI-09-L08 | Imbalanced data | Class prevalence, sampling, weighting | Distribution and split comparison |
| AI-09-L09 | Time series | Trend, seasonality, lag, temporal split | Rolling plot and leakage demo |
| AI-09-L10 | Geospatial data | Coordinate systems, raster/vector, spatial leakage | Toy spatial blocks and map view |
| AI-09-L11 | Data pipelines | Reproducible transformations, fit/transform | Pipeline DAG and step inspection |
| AI-09-L12 | Statistical comparison | Effect sizes, intervals, tests, assumptions | Sampling distribution and interval demo |
| AI-09-L13 | Experiment design | Randomization, confounding, causal limits | Synthetic A/B experiment |
| AI-09-L14 | Dataset documentation | Data cards, limitations, licences | Markdown dataset card export |
| AI-09-L15 | Data quality testing | Ranges, schema, missingness, drift | Run checks on local dataset |
| AI-09-L16 | Reporting | Narrative, chart captions, reproducibility | Export report with provenance |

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
