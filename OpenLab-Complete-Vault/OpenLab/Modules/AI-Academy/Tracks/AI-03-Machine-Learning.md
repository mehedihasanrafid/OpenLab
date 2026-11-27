# AI-03 — Machine Learning

**Parent:** [[../../OL-11-Machine-Learning]]
**Status:** Detailed implementation proposal; independent review and software implementation pending.
**Scope:** Frontend-only, notes-first learning and small reproducible experiments.
**Prerequisites:** AI-01 mathematical foundations and introductory Python; cross-link AI-09 for data science.
**Authoring contract:** [[../Templates/AI-Lesson-Template]]; preserve canonical lesson IDs.

## 01. Mission and priorities

- Build an original, searchable ML textbook, not a gallery of animations.
- Teach model assumptions, derivations, manual calculation, algorithms, Python implementation and evaluation together.
- Reading and exporting local lessons must work without a model runtime, network connection or account once the required assets have been cached.
- Each lab runs small bounded examples; no claim of production-scale training.
- Teach data leakage, reproducibility and honest uncertainty before leaderboard optimization.
- A diagram is not a trained model. Every numeric chart must name its actual source or simulation.
- No paid API, backend, secrets or cloud account is required.
- Preserve existing OpenLab CSS tokens, module registry and navigation.
- Do not rewrite platform files outside the assigned ownership without agreement.
- Publish a lesson only after technical review, source checking, accessible alternatives and test evidence.

## 02. Routes and content model

All routes below are relative to the Academy's existing AI-03 track route; inspect the parent router before choosing the exact prefix.

| Route | Purpose |
|---|---|
| `/` | Track overview, prerequisites, progress and ordered curriculum |
| `/notes` | Searchable lesson list with topic and review filters |
| `/notes/:lessonSlug` | Canonical lesson reader and embedded labs |
| `/labs` | Lab directory by task type |
| `/labs/:labSlug` | Full-screen interactive experiment |
| `/datasets` | Local dataset library and import preview |
| `/datasets/:datasetId` | Profile, split and schema inspector |
| `/compare` | Reproducible comparison of compatible models |
| `/evaluation` | Confusion, curves, residuals and calibration |
| `/python` | Optional isolated Python/NumPy/scikit-learn environment |
| `/graph` | Filtered view of shared Academy knowledge graph |
| `/research` | Experiment plans, reports and local prompt exports |
| `/review` | Exercises, bookmarks, revision queue |
| `/sources` | Resource metadata and attribution |

Unknown slugs show an accessible not-found panel; do not silently redirect to an unrelated lesson.
Deep links restore validated input presets, not raw private datasets in URL parameters.

## 03. Notes authoring and publication

- Use one canonical Markdown file per lesson, with stable ID, slug, level, objectives, prerequisites and review status.
- Begin with a definition, intuition, one worked problem and an explanation of where the model is useful.
- Define all notation, dimensions, units, assumptions and optimization conventions before deriving equations.
- Include algorithm pseudocode and a from-scratch Python example with exact expected output.
- Distinguish NumPy reference code from optional scikit-learn API implementations and browser-native TypeScript code.
- Record training conditions, datasets, seeds, metric definitions and failure modes.
- Include at least one conceptual, numerical and implementation exercise with separate answers.
- Explain common interview traps, real-world trade-offs and related chapters; no invented citations.
- Provide a static illustration or accessible table even when animation is available.
- Include optional video resources and why they help; lessons must stand alone.
- Personal annotations are stored separately from canonical content and exported on request.
- Markdown renderer must disable untrusted HTML and executable content; use trusted registered lab IDs rather than arbitrary embedded scripts.
- Render TeX with KaTeX, accessible math markup and plain-text descriptions of complex formulas.
- Copy code preserves indentation; download notes includes equations and references.
- Search indexes titles, glossary, objectives and text; load a lightweight index first.
- Status taxonomy: planned, draft, technically reviewed, published; only actual reviewer evidence advances status.

## 04. Shared lesson page and responsive design

- Desktop header uses shared 64px shell; compact breadcrumbs show OpenLab / AI Academy / ML / chapter.
- Left curriculum navigation 224px when space permits; main notes column target 70–85 characters per line.
- Right outline 240–280px only on wide viewports; collapse before reducing readability.
- Use 16px body, 14px controls, 24–32px chapter titles, 8px card corners and 4–6px controls.
- Lab workspace uses central SVG/Canvas, right inspector up to 320px and collapsible bottom trace/results area.
- Under 900px collapse inspector and lesson navigation; below 600px stack charts and controls.
- Controls on touch devices target 44px; no hover-only interaction.
- Use shared CSS variables for surfaces, text, focus and states; class colors have text/shape alternatives.
- Use blue for predicted series, teal for training data, amber for validation, purple for test; additionally vary marker shape and legend text.
- Distinguish raw samples, decision boundaries, uncertainty bands and learned parameters using labels.
- Provide accessible chart tables, axis units, missing-value explanations and descriptive captions.
- Make notes readable in light and dark themes; honor reduced motion and keyboard preferences.
- Inline labs start paused; never autoplay while the learner is reading.

## 05. Learning graph and navigation

- Each lesson node owns stable ID, title, stage, estimated prerequisites and related labs.
- Use directed prerequisite edges and separate undirected related-concept edges.
- Validate graph references; prohibit cycles in strict prerequisites, not in related links.
- Provide graph filtering by topic, stage and review state; use the existing Academy graph.
- Explain graph edges in the side inspector; no suggestion that all earlier lessons are compulsory.
- Search results link to canonical notes; use aliases for common terms such as KNN/k-NN.
- Record completion as personal reading/practice progress, not verified expertise.
- Suggested learning paths: foundations → supervised → unsupervised → evaluation → research.
- Cross-link OL-06 algorithm traces, AI-01 mathematics, AI-04 neural networks, AI-09 data science and AI-12 research.

## 06. Individual chapter contracts

The following 22 IDs are preserved from the original curriculum. Each is a specification, not a finished lesson; sample notes are linked at the end.

### AI-03-L01 — ML problem formulation

**Planned note:** `notes/ml-problem-formulation.md`  
**Lab ID:** `ml-ml-problem-formulation`  
**Prerequisite references:** AI-01-L12; AI-09 data profiling (resolve any descriptive references to existing canonical IDs during authoring).

**Theory and note objective**
- Identify the prediction unit, observation time, features, target, deployment population and decision cost; distinguish supervised, unsupervised and other learning settings.
- Define the input/output types and include the mathematical convention below in the original explanation.
- Core equation: `Risk R(f)=E[L(Y,f(X))]; empirical risk is the sample average of loss.`.
- Explain the following limitation in prose and illustrate a failure case: Explain why high accuracy on an imbalanced dataset can be misleading; distinguish causal and predictive claims.

**Interactive lab specification**
- Use a scenario card editor with feature/target selectors, task type, metric and baseline. Show target availability at prediction time and reject using outcome columns as features.
- Generate a toy dataset and compare constant mean, majority class and shuffled baseline; no fitted estimator required.
- Display the current input, computed state and explanation together; separate actual observations from inferred interpretation.
- Expose reset and example presets; where an iterative model is used, provide step, pause, restart and bounded trace playback.

**Worked example and verification**
- For labels [0,0,0,1], majority baseline predicts 0 and accuracy is 0.75.
- Write an original manual derivation and runnable example for this fixture; assert the result independently before release.
- Add a malformed-input and degenerate-input test relevant to the model; show actionable errors instead of misleading numeric output.
- Supply a plain-text/table equivalent and a practice question that asks the learner to predict the next state.


### AI-03-L02 — Dataset splitting

**Planned note:** `notes/dataset-splitting.md`  
**Lab ID:** `ml-dataset-splitting`  
**Prerequisite references:** AI-03-L01 (resolve any descriptive references to existing canonical IDs during authoring).

**Theory and note objective**
- Separate model fitting, validation decisions and final testing; distinguish IID, group and chronological assumptions.
- Define the input/output types and include the mathematical convention below in the original explanation.
- Core equation: `Train∩test=∅ by row ID; for strict forecast splits max(train target time)<min(test prediction time).`.
- Explain the following limitation in prose and illustrate a failure case: No guarantee that random row splits generalize to new river reaches, subjects or time periods.

**Interactive lab specification**
- Show sortable rows on timelines and group bands, paint partitions, reveal leakage examples via feature timestamp and duplicate IDs.
- Seeded shuffle for IID; group assignment is atomic; chronological split requires ordering and optional embargo; fit transforms only on training.
- Display the current input, computed state and explanation together; separate actual observations from inferred interpretation.
- Expose reset and example presets; where an iterative model is used, provide step, pause, restart and bounded trace playback.

**Worked example and verification**
- For dates 1..10, train 1..6, validation 7..8, test 9..10; a training row dated 9 must fail.
- Write an original manual derivation and runnable example for this fixture; assert the result independently before release.
- Add a malformed-input and degenerate-input test relevant to the model; show actionable errors instead of misleading numeric output.
- Supply a plain-text/table equivalent and a practice question that asks the learner to predict the next state.


### AI-03-L03 — Linear regression

**Planned note:** `notes/linear-regression.md`  
**Lab ID:** `ml-linear-regression`  
**Prerequisite references:** AI-01-L04 (resolve any descriptive references to existing canonical IDs during authoring).

**Theory and note objective**
- Fit an intercept and slopes by least squares; explain residuals, conditional means and extrapolation.
- Define the input/output types and include the mathematical convention below in the original explanation.
- Core equation: `yhat=b+w*x; MSE=mean((y-yhat)^2); w=cov(x,y)/var(x) for one feature.`.
- Explain the following limitation in prose and illustrate a failure case: Correlation is not causation; normal residuals are not required for computing OLS estimates; inference assumptions separate.

**Interactive lab specification**
- Editable scatter, residual stems, fitted line, loss contour, coefficient sliders and optional gradient-descent steps; separate train/test symbols.
- Closed form for 1D nonconstant x; multi-feature least squares via QR/SVD in optional Python; expose rank deficiency.
- Display the current input, computed state and explanation together; separate actual observations from inferred interpretation.
- Expose reset and example presets; where an iterative model is used, provide step, pause, restart and bounded trace playback.

**Worked example and verification**
- x=[0,1,2], y=[1,3,5] gives w=2,b=1,MSE=0.
- Write an original manual derivation and runnable example for this fixture; assert the result independently before release.
- Add a malformed-input and degenerate-input test relevant to the model; show actionable errors instead of misleading numeric output.
- Supply a plain-text/table equivalent and a practice question that asks the learner to predict the next state.


### AI-03-L04 — Polynomial regression

**Planned note:** `notes/polynomial-regression.md`  
**Lab ID:** `ml-polynomial-regression`  
**Prerequisite references:** AI-03-L03 (resolve any descriptive references to existing canonical IDs during authoring).

**Theory and note objective**
- Explain basis expansion and model capacity; compare held-out and training error with fixed samples.
- Define the input/output types and include the mathematical convention below in the original explanation.
- Core equation: `phi_d(x)=[1,x,...,x^d]; optimize squared error over coefficients.`.
- Explain the following limitation in prose and illustrate a failure case: Higher degree need not improve generalization; basis scaling affects stability.

**Interactive lab specification**
- Degree slider 0..8, noise control, train/test points, error-vs-degree chart and extrapolation warning.
- Fit scaled polynomial features via stable QR/SVD; cap degree and warn on rank/condition issues; never use held-out targets to fit.
- Display the current input, computed state and explanation together; separate actual observations from inferred interpretation.
- Expose reset and example presets; where an iterative model is used, provide step, pause, restart and bounded trace playback.

**Worked example and verification**
- For y=x² on x=-1,0,1, degree 2 interpolates exactly; degree 0 predicts 2/3.
- Write an original manual derivation and runnable example for this fixture; assert the result independently before release.
- Add a malformed-input and degenerate-input test relevant to the model; show actionable errors instead of misleading numeric output.
- Supply a plain-text/table equivalent and a practice question that asks the learner to predict the next state.


### AI-03-L05 — Logistic regression

**Planned note:** `notes/logistic-regression.md`  
**Lab ID:** `ml-logistic-regression`  
**Prerequisite references:** AI-03-L03; AI-01 information theory (resolve any descriptive references to existing canonical IDs during authoring).

**Theory and note objective**
- Explain log odds, probabilistic outputs, binary cross-entropy and classification threshold.
- Define the input/output types and include the mathematical convention below in the original explanation.
- Core equation: `p=sigmoid(w·x+b); BCE=mean(softplus(z)-y*z).`.
- Explain the following limitation in prose and illustrate a failure case: Linear boundary in feature space; separability can cause unregularized weights to grow; probabilities may be miscalibrated.

**Interactive lab specification**
- 2D points, decision boundary, probability heatmap, learning rate and threshold controls, per-epoch loss chart.
- Stable sigmoid/softplus, batch gradient descent with regularization optional; threshold changes predictions not training weights.
- Display the current input, computed state and explanation together; separate actual observations from inferred interpretation.
- Expose reset and example presets; where an iterative model is used, provide step, pause, restart and bounded trace playback.

**Worked example and verification**
- At z=0, p=0.5 and loss=ln(2) for either binary label.
- Write an original manual derivation and runnable example for this fixture; assert the result independently before release.
- Add a malformed-input and degenerate-input test relevant to the model; show actionable errors instead of misleading numeric output.
- Supply a plain-text/table equivalent and a practice question that asks the learner to predict the next state.


### AI-03-L06 — K-nearest neighbors

**Planned note:** `notes/k-nearest-neighbors.md`  
**Lab ID:** `ml-k-nearest-neighbors`  
**Prerequisite references:** AI-01-L18 (resolve any descriptive references to existing canonical IDs during authoring).

**Theory and note objective**
- Explain instance-based classification/regression and metric scaling.
- Define the input/output types and include the mathematical convention below in the original explanation.
- Core equation: `d(x,z)=sqrt(sum((x_i-z_i)^2)); majority vote or neighbor mean.`.
- Explain the following limitation in prose and illustrate a failure case: High-dimensional distances can become uninformative; training time is not the same as query cost.

**Interactive lab specification**
- Clickable query point, distance rings, sorted neighbor table, k slider, metric selector, scaling toggle.
- Stable order by distance then row ID; explicit class tie policy; reject k>training count; fit scaling on train only.
- Display the current input, computed state and explanation together; separate actual observations from inferred interpretation.
- Expose reset and example presets; where an iterative model is used, provide step, pause, restart and bounded trace playback.

**Worked example and verification**
- Training x=[0,2,5], labels=[A,A,B], query=4,k=1 predicts B; k=3 predicts A.
- Write an original manual derivation and runnable example for this fixture; assert the result independently before release.
- Add a malformed-input and degenerate-input test relevant to the model; show actionable errors instead of misleading numeric output.
- Supply a plain-text/table equivalent and a practice question that asks the learner to predict the next state.


### AI-03-L07 — Naive Bayes

**Planned note:** `notes/naive-bayes.md`  
**Lab ID:** `ml-naive-bayes`  
**Prerequisite references:** AI-01 Bayes theorem (resolve any descriptive references to existing canonical IDs during authoring).

**Theory and note objective**
- Explain posterior odds, conditional independence, Gaussian and multinomial variants.
- Define the input/output types and include the mathematical convention below in the original explanation.
- Core equation: `log score_c=log P(c)+sum_j log P(x_j given c); Laplace smoothing (count+alpha)/(total+alpha*V).`.
- Explain the following limitation in prose and illustrate a failure case: Independence is a modeling assumption; posterior probabilities need not be calibrated.

**Interactive lab specification**
- Show token counts, class priors, likelihoods, log-score ledger and normalized posterior for a toy bag of words.
- Build vocabulary on train only; define unknown token policy; log-sum-exp normalization; smooth positive alpha.
- Display the current input, computed state and explanation together; separate actual observations from inferred interpretation.
- Expose reset and example presets; where an iterative model is used, provide step, pause, restart and bounded trace playback.

**Worked example and verification**
- Equal priors and likelihoods 0.75 vs 0.25 for one token yield posteriors 0.75 and 0.25.
- Write an original manual derivation and runnable example for this fixture; assert the result independently before release.
- Add a malformed-input and degenerate-input test relevant to the model; show actionable errors instead of misleading numeric output.
- Supply a plain-text/table equivalent and a practice question that asks the learner to predict the next state.


### AI-03-L08 — Decision trees

**Planned note:** `notes/decision-trees.md`  
**Lab ID:** `ml-decision-trees`  
**Prerequisite references:** AI-03-L05 (resolve any descriptive references to existing canonical IDs during authoring).

**Theory and note objective**
- Explain greedy threshold splits, impurity, depth, leaves, pruning and variance.
- Define the input/output types and include the mathematical convention below in the original explanation.
- Core equation: `Gini=1-sum(p_c²); gain=I(parent)-weighted child impurity.`.
- Explain the following limitation in prose and illustrate a failure case: Greedy trees are not globally optimal; small data changes can change structure.

**Interactive lab specification**
- Editable point table, candidate threshold ruler, impurity bars, animated tree branches and leaf predictions.
- Evaluate midpoints of distinct finite feature values; deterministic tie break; enforce min leaf samples; classification first, regression later.
- Display the current input, computed state and explanation together; separate actual observations from inferred interpretation.
- Expose reset and example presets; where an iterative model is used, provide step, pause, restart and bounded trace playback.

**Worked example and verification**
- Labels [0,0,1,1] with x=[1,2,3,4], split x<=2.5 has Gini gain 0.5.
- Write an original manual derivation and runnable example for this fixture; assert the result independently before release.
- Add a malformed-input and degenerate-input test relevant to the model; show actionable errors instead of misleading numeric output.
- Supply a plain-text/table equivalent and a practice question that asks the learner to predict the next state.


### AI-03-L09 — Random forests

**Planned note:** `notes/random-forests.md`  
**Lab ID:** `ml-random-forests`  
**Prerequisite references:** AI-03-L08 (resolve any descriptive references to existing canonical IDs during authoring).

**Theory and note objective**
- Explain bootstrap samples, random feature subsets, aggregation, out-of-bag estimation.
- Define the input/output types and include the mathematical convention below in the original explanation.
- Core equation: `Classifier probability is mean of tree class probabilities for aligned class labels.`.
- Explain the following limitation in prose and illustrate a failure case: Do not confuse hard vote with probability averaging; OOB coverage may be absent in small forests.

**Interactive lab specification**
- Show resampled row IDs, selected features, several miniature trees, votes/probabilities and OOB coverage.
- Use seeded independent tree streams, capped forest size; OOB prediction uses only trees excluding that row.
- Display the current input, computed state and explanation together; separate actual observations from inferred interpretation.
- Expose reset and example presets; where an iterative model is used, provide step, pause, restart and bounded trace playback.

**Worked example and verification**
- Three trees predicting class-1 probabilities [0.2,0.7,0.9] average 0.6.
- Write an original manual derivation and runnable example for this fixture; assert the result independently before release.
- Add a malformed-input and degenerate-input test relevant to the model; show actionable errors instead of misleading numeric output.
- Supply a plain-text/table equivalent and a practice question that asks the learner to predict the next state.


### AI-03-L10 — Boosting

**Planned note:** `notes/boosting.md`  
**Lab ID:** `ml-boosting`  
**Prerequisite references:** AI-03-L08 (resolve any descriptive references to existing canonical IDs during authoring).

**Theory and note objective**
- Teach stagewise additive models and distinguish AdaBoost from gradient boosting.
- Define the input/output types and include the mathematical convention below in the original explanation.
- Core equation: `For squared-error boosting F_m=F_(m-1)+eta*h_m; fit h to residual y-F.`.
- Explain the following limitation in prose and illustrate a failure case: Boosting variants differ; never present a generic residual update as the exact XGBoost algorithm.

**Interactive lab specification**
- Show residual scatter, weak tree at current stage, additive predictions and validation loss.
- Implement shallow regression trees for squared-error boosting first; separate AdaBoost variant and clearly label objective.
- Display the current input, computed state and explanation together; separate actual observations from inferred interpretation.
- Expose reset and example presets; where an iterative model is used, provide step, pause, restart and bounded trace playback.

**Worked example and verification**
- Initial prediction 2 for targets [1,3], perfect residual learner [-1,1] with eta=0.5 gives [1.5,2.5].
- Write an original manual derivation and runnable example for this fixture; assert the result independently before release.
- Add a malformed-input and degenerate-input test relevant to the model; show actionable errors instead of misleading numeric output.
- Supply a plain-text/table equivalent and a practice question that asks the learner to predict the next state.


### AI-03-L11 — Support vector machines

**Planned note:** `notes/support-vector-machines.md`  
**Lab ID:** `ml-support-vector-machines`  
**Prerequisite references:** AI-03-L05; AI-01 optimization (resolve any descriptive references to existing canonical IDs during authoring).

**Theory and note objective**
- Explain maximum margin, support vectors, soft margins and kernels.
- Define the input/output types and include the mathematical convention below in the original explanation.
- Core equation: `Linear objective 0.5*norm(w)²+C*sum(max(0,1-y_i*(w·x_i+b))); y in {-1,+1}.`.
- Explain the following limitation in prose and illustrate a failure case: C convention depends on objective scaling; probability estimates need a separate calibration procedure.

**Interactive lab specification**
- Draw margin lines, support candidates, C control and hinge-loss contributions; kernel intuition separately.
- Use small linear hinge optimizer; exact SVC optional via Python adapter; do not label arbitrary points exact support vectors.
- Display the current input, computed state and explanation together; separate actual observations from inferred interpretation.
- Expose reset and example presets; where an iterative model is used, provide step, pause, restart and bounded trace playback.

**Worked example and verification**
- For w=1,b=0,x=2,y=1 hinge loss=0; x=0.5,y=1 gives 0.5.
- Write an original manual derivation and runnable example for this fixture; assert the result independently before release.
- Add a malformed-input and degenerate-input test relevant to the model; show actionable errors instead of misleading numeric output.
- Supply a plain-text/table equivalent and a practice question that asks the learner to predict the next state.


### AI-03-L12 — K-means clustering

**Planned note:** `notes/k-means-clustering.md`  
**Lab ID:** `ml-k-means-clustering`  
**Prerequisite references:** AI-01 vector geometry (resolve any descriptive references to existing canonical IDs during authoring).

**Theory and note objective**
- Teach alternating assignments and centroid means, inertia and initialization sensitivity.
- Define the input/output types and include the mathematical convention below in the original explanation.
- Core equation: `J=sum_i norm(x_i-mu_(c_i))².`.
- Explain the following limitation in prose and illustrate a failure case: Clusters are not class labels; spherical-distance assumptions and scale matter.

**Interactive lab specification**
- Editable 2D points and centroids, assignment colors, step through assign/update, inertia chart and restart seed.
- Lloyd steps; deterministic ties; define empty-cluster reseed and record it; cap iterations; optional k-means++.
- Display the current input, computed state and explanation together; separate actual observations from inferred interpretation.
- Expose reset and example presets; where an iterative model is used, provide step, pause, restart and bounded trace playback.

**Worked example and verification**
- Points [0,2,8,10] initial centers [0,10] converge to [1,9], inertia 4.
- Write an original manual derivation and runnable example for this fixture; assert the result independently before release.
- Add a malformed-input and degenerate-input test relevant to the model; show actionable errors instead of misleading numeric output.
- Supply a plain-text/table equivalent and a practice question that asks the learner to predict the next state.


### AI-03-L13 — Hierarchical clustering

**Planned note:** `notes/hierarchical-clustering.md`  
**Lab ID:** `ml-hierarchical-clustering`  
**Prerequisite references:** AI-03-L12 (resolve any descriptive references to existing canonical IDs during authoring).

**Theory and note objective**
- Explain agglomeration, single/complete/average linkage and cut levels.
- Define the input/output types and include the mathematical convention below in the original explanation.
- Core equation: `Single=min pair distance; complete=max; average=mean pair distance.`.
- Explain the following limitation in prose and illustrate a failure case: Dendrogram branch order is not a ranking; Ward requires Euclidean variance interpretation and separate implementation.

**Interactive lab specification**
- Distance matrix, highlight merge pair, animate dendrogram and horizontal cut line.
- Small n; deterministic pair tie order; recompute linkages from members; return merge heights and stable cluster IDs.
- Display the current input, computed state and explanation together; separate actual observations from inferred interpretation.
- Expose reset and example presets; where an iterative model is used, provide step, pause, restart and bounded trace playback.

**Worked example and verification**
- Points [0,2,7] single-linkage merge heights 2 and 5.
- Write an original manual derivation and runnable example for this fixture; assert the result independently before release.
- Add a malformed-input and degenerate-input test relevant to the model; show actionable errors instead of misleading numeric output.
- Supply a plain-text/table equivalent and a practice question that asks the learner to predict the next state.


### AI-03-L14 — DBSCAN

**Planned note:** `notes/dbscan.md`  
**Lab ID:** `ml-dbscan`  
**Prerequisite references:** AI-03-L12 (resolve any descriptive references to existing canonical IDs during authoring).

**Theory and note objective**
- Explain core, border and noise points, density reachability and epsilon sensitivity.
- Define the input/output types and include the mathematical convention below in the original explanation.
- Core equation: `Core if count of points within epsilon (including self) >= minSamples.`.
- Explain the following limitation in prose and illustrate a failure case: Density varies across datasets; arbitrary cluster IDs cannot be compared numerically.

**Interactive lab specification**
- Radius circle around active point, core/border/noise shape labels, expansion queue and cluster assignments.
- Neighbor search brute force for small n; seeded stable traversal; noise can become border; document border ambiguity.
- Display the current input, computed state and explanation together; separate actual observations from inferred interpretation.
- Expose reset and example presets; where an iterative model is used, provide step, pause, restart and bounded trace playback.

**Worked example and verification**
- Points [0,0.1,0.2,5], eps=0.15,minSamples=2: first three one cluster, 5 noise.
- Write an original manual derivation and runnable example for this fixture; assert the result independently before release.
- Add a malformed-input and degenerate-input test relevant to the model; show actionable errors instead of misleading numeric output.
- Supply a plain-text/table equivalent and a practice question that asks the learner to predict the next state.


### AI-03-L15 — Dimensionality reduction

**Planned note:** `notes/dimensionality-reduction.md`  
**Lab ID:** `ml-dimensionality-reduction`  
**Prerequisite references:** AI-01 SVD/PCA (resolve any descriptive references to existing canonical IDs during authoring).

**Theory and note objective**
- Teach PCA, explained variance and projection; distinguish nonlinear visualization algorithms.
- Define the input/output types and include the mathematical convention below in the original explanation.
- Core equation: `Centered X; covariance X^T X/(n-1); principal directions are eigenvectors; Z=X_centered W.`.
- Explain the following limitation in prose and illustrate a failure case: Eigenvector sign arbitrary; t-SNE/UMAP plots do not preserve all global distances.

**Interactive lab specification**
- Rotate projection axes, show centered scatter, eigenvectors, scree and reconstruction residuals.
- Implement symmetric 2x2 covariance eigen solution with zero-variance handling; general PCA optional Python; t-SNE/UMAP labeled precomputed initially.
- Display the current input, computed state and explanation together; separate actual observations from inferred interpretation.
- Expose reset and example presets; where an iterative model is used, provide step, pause, restart and bounded trace playback.

**Worked example and verification**
- Points [(-1,0),(0,0),(1,0)] have first variance 1 and second 0 with sample covariance.
- Write an original manual derivation and runnable example for this fixture; assert the result independently before release.
- Add a malformed-input and degenerate-input test relevant to the model; show actionable errors instead of misleading numeric output.
- Supply a plain-text/table equivalent and a practice question that asks the learner to predict the next state.


### AI-03-L16 — Regularization

**Planned note:** `notes/regularization.md`  
**Lab ID:** `ml-regularization`  
**Prerequisite references:** AI-03-L03 (resolve any descriptive references to existing canonical IDs during authoring).

**Theory and note objective**
- Explain penalties, bias-variance and model selection on validation data.
- Define the input/output types and include the mathematical convention below in the original explanation.
- Core equation: `J=MSE+lambda*sum(w²) for ridge convention here; L1 uses sum(abs(w)); intercept unpenalized.`.
- Explain the following limitation in prose and illustrate a failure case: Regularization strength is not comparable across differently scaled objectives; test never selects lambda.

**Interactive lab specification**
- Coefficient path, loss contours, training/validation error vs lambda and zero-coefficient indicator.
- Ridge solve with scaling; L1 proximal gradient optional; normalize loss consistently and disclose library convention.
- Display the current input, computed state and explanation together; separate actual observations from inferred interpretation.
- Expose reset and example presets; where an iterative model is used, provide step, pause, restart and bounded trace playback.

**Worked example and verification**
- For centered x=[-1,1], y=[-2,2], lambda=1 in mean MSE convention gives ridge slope 1.
- Write an original manual derivation and runnable example for this fixture; assert the result independently before release.
- Add a malformed-input and degenerate-input test relevant to the model; show actionable errors instead of misleading numeric output.
- Supply a plain-text/table equivalent and a practice question that asks the learner to predict the next state.


### AI-03-L17 — Cross-validation

**Planned note:** `notes/cross-validation.md`  
**Lab ID:** `ml-cross-validation`  
**Prerequisite references:** AI-03-L02 (resolve any descriptive references to existing canonical IDs during authoring).

**Theory and note objective**
- Explain folds, stratification, groups, time-aware splits and nested CV.
- Define the input/output types and include the mathematical convention below in the original explanation.
- Core equation: `CV score=mean of fold scores; record spread and individual sizes.`.
- Explain the following limitation in prose and illustrate a failure case: Fold scores are dependent; naive standard errors may be misleading.

**Interactive lab specification**
- Color fold grid, animated fit/transform/score stages, final test lock, grouped or chronological view.
- Construct folds from training pool only; refit pipeline per fold; stratification failure when minority count too small.
- Display the current input, computed state and explanation together; separate actual observations from inferred interpretation.
- Expose reset and example presets; where an iterative model is used, provide step, pause, restart and bounded trace playback.

**Worked example and verification**
- For 6 rows, 3 equal IID folds each validates 2 and trains 4, each row validates once.
- Write an original manual derivation and runnable example for this fixture; assert the result independently before release.
- Add a malformed-input and degenerate-input test relevant to the model; show actionable errors instead of misleading numeric output.
- Supply a plain-text/table equivalent and a practice question that asks the learner to predict the next state.


### AI-03-L18 — Classification metrics

**Planned note:** `notes/classification-metrics.md`  
**Lab ID:** `ml-classification-metrics`  
**Prerequisite references:** AI-03-L05 (resolve any descriptive references to existing canonical IDs during authoring).

**Theory and note objective**
- Distinguish confusion matrix, precision, recall, F1, specificity, ROC-AUC and average precision.
- Define the input/output types and include the mathematical convention below in the original explanation.
- Core equation: `Precision=TP/(TP+FP); recall=TP/(TP+FN); F1=2TP/(2TP+FP+FN).`.
- Explain the following limitation in prose and illustrate a failure case: ROC-AUC and AP are threshold-independent summaries but depend on the score ranking/data; accuracy can hide rare positives.

**Interactive lab specification**
- Threshold slider, sorted score table, linked confusion matrix, ROC/PR charts and operating point cost.
- Group equal scores for curves; explicit positive label; undefined denominators display N/A; AUC by pairwise ranking or trapezoid ROC.
- Display the current input, computed state and explanation together; separate actual observations from inferred interpretation.
- Expose reset and example presets; where an iterative model is used, provide step, pause, restart and bounded trace playback.

**Worked example and verification**
- TP=2,FP=1,FN=1,TN=2 gives precision=recall=F1=2/3.
- Write an original manual derivation and runnable example for this fixture; assert the result independently before release.
- Add a malformed-input and degenerate-input test relevant to the model; show actionable errors instead of misleading numeric output.
- Supply a plain-text/table equivalent and a practice question that asks the learner to predict the next state.


### AI-03-L19 — Regression metrics

**Planned note:** `notes/regression-metrics.md`  
**Lab ID:** `ml-regression-metrics`  
**Prerequisite references:** AI-03-L03 (resolve any descriptive references to existing canonical IDs during authoring).

**Theory and note objective**
- Explain absolute vs squared error, residuals, R² and baseline comparison.
- Define the input/output types and include the mathematical convention below in the original explanation.
- Core equation: `MAE=mean(abs(e)); RMSE=sqrt(mean(e²)); R²=1-SSE/SST.`.
- Explain the following limitation in prose and illustrate a failure case: Negative R² is possible; compare only appropriate target scales and evaluation sets.

**Interactive lab specification**
- Editable truth/prediction pairs, residual plot, error bars, outlier slider and metric comparison.
- Calculate metrics on same rows; show target units, squared units and constant-target R² undefined policy.
- Display the current input, computed state and explanation together; separate actual observations from inferred interpretation.
- Expose reset and example presets; where an iterative model is used, provide step, pause, restart and bounded trace playback.

**Worked example and verification**
- y=[1,2,3], p=[1,2,5]: MAE=2/3,MSE=4/3,RMSE=sqrt(4/3),R²=-1.
- Write an original manual derivation and runnable example for this fixture; assert the result independently before release.
- Add a malformed-input and degenerate-input test relevant to the model; show actionable errors instead of misleading numeric output.
- Supply a plain-text/table equivalent and a practice question that asks the learner to predict the next state.


### AI-03-L20 — Hyperparameter selection

**Planned note:** `notes/hyperparameter-selection.md`  
**Lab ID:** `ml-hyperparameter-selection`  
**Prerequisite references:** AI-03-L17 (resolve any descriptive references to existing canonical IDs during authoring).

**Theory and note objective**
- Distinguish parameters learned during fitting from user-set hyperparameters; compare grid/random/nested selection.
- Define the input/output types and include the mathematical convention below in the original explanation.
- Core equation: `Select h*=argmin validation loss; test score measured after choices frozen.`.
- Explain the following limitation in prose and illustrate a failure case: Repeated validation tuning can overfit the validation set; nested CV estimates selection procedure performance.

**Interactive lab specification**
- Grid of configurations, fold metrics, ranked results, budget, cancellation and best-model card.
- Seed candidate order, cap trials, preserve validation partitions; fit fresh pipeline each trial; log errors not silently drop.
- Display the current input, computed state and explanation together; separate actual observations from inferred interpretation.
- Expose reset and example presets; where an iterative model is used, provide step, pause, restart and bounded trace playback.

**Worked example and verification**
- For validation losses [0.4,0.2,0.3], choose second candidate regardless of any test scores.
- Write an original manual derivation and runnable example for this fixture; assert the result independently before release.
- Add a malformed-input and degenerate-input test relevant to the model; show actionable errors instead of misleading numeric output.
- Supply a plain-text/table equivalent and a practice question that asks the learner to predict the next state.


### AI-03-L21 — Interpretability

**Planned note:** `notes/interpretability.md`  
**Lab ID:** `ml-interpretability`  
**Prerequisite references:** AI-03-L18 (resolve any descriptive references to existing canonical IDs during authoring).

**Theory and note objective**
- Explain global/local importance, permutation, partial dependence and SHAP intuition without causal claims.
- Define the input/output types and include the mathematical convention below in the original explanation.
- Core equation: `Permutation importance = baseline score - score with shuffled feature for higher-is-better metric.`.
- Explain the following limitation in prose and illustrate a failure case: Importance depends on model and data; correlated predictors can distort attribution.

**Interactive lab specification**
- Show repeated feature perturbations, performance deltas, correlated-feature warning and one-feature dependence plot.
- Use held-out validation rows and seeded repeated permutations; partial dependence averages predictions; no fake SHAP values.
- Display the current input, computed state and explanation together; separate actual observations from inferred interpretation.
- Expose reset and example presets; where an iterative model is used, provide step, pause, restart and bounded trace playback.

**Worked example and verification**
- Toy f(x1,x2)=x1: shuffling x2 leaves predictions and score unchanged, so importance zero.
- Write an original manual derivation and runnable example for this fixture; assert the result independently before release.
- Add a malformed-input and degenerate-input test relevant to the model; show actionable errors instead of misleading numeric output.
- Supply a plain-text/table equivalent and a practice question that asks the learner to predict the next state.


### AI-03-L22 — Calibration and imbalance

**Planned note:** `notes/calibration-and-imbalance.md`  
**Lab ID:** `ml-calibration-and-imbalance`  
**Prerequisite references:** AI-03-L18 (resolve any descriptive references to existing canonical IDs during authoring).

**Theory and note objective**
- Explain reliability, Brier score, class weighting, resampling and cost-sensitive threshold choice.
- Define the input/output types and include the mathematical convention below in the original explanation.
- Core equation: `Brier=mean((p-y)²); reliability bin compares mean p with observed positive fraction.`.
- Explain the following limitation in prose and illustrate a failure case: Discrimination does not ensure calibration; oversampling can change probability interpretation.

**Interactive lab specification**
- Reliability chart with bin counts, imbalance generator, threshold/cost table and resampling visualization.
- Handle empty bins; calibrate on separate validation or CV predictions; resample only training folds.
- Display the current input, computed state and explanation together; separate actual observations from inferred interpretation.
- Expose reset and example presets; where an iterative model is used, provide step, pause, restart and bounded trace playback.

**Worked example and verification**
- p=[0.2,0.8], y=[0,1] yields Brier=0.04.
- Write an original manual derivation and runnable example for this fixture; assert the result independently before release.
- Add a malformed-input and degenerate-input test relevant to the model; show actionable errors instead of misleading numeric output.
- Supply a plain-text/table equivalent and a practice question that asks the learner to predict the next state.


## 07. Dataset studio and validation

- Data record: immutable ID, source type, attribution, feature schema, target column, optional group and timestamp columns.
- Start with synthetic datasets and small licensed examples, never scrape personal data or silently upload user files.
- CSV importer uses a real parser supporting quoting, BOM, CRLF and missing fields; validate row and column counts before allocation.
- Preview the first 50 rows, inferred field types, missing counts and rejected cells before accepting import.
- Require explicit target and feature selection; forbid target, unique IDs and future-known outcomes as automatic features.
- Limit interactive 2D scenes to 500 points initially, local imports to 10,000 rows / 100 columns / 5 MB; adjust only after benchmark evidence.
- Missing values are distinct from zero; imputation configuration is fitted on train only and applied unchanged to validation/test.
- Scaler stores training mean and scale; zero-variance column policy must be explicit.
- Encode categories with a vocabulary learned on train; unknown category policy is documented.
- Derived columns store expression/transform identity and dependency provenance; no eval or user-supplied JS.
- Export original row identifiers with partition assignments to allow independent audit.
- Local persistence is opt-in for imported datasets; provide clear/delete/export controls and quota errors.
- For user datasets, explain that local browser storage may be cleared and is not durable backup.

## 08. Experiment protocol and leakage gates

1. Define prediction target, time horizon, unit of observation and expected deployment population.
2. Reserve final evaluation partitions before inspecting outcomes for model selection.
3. Choose random IID, stratified, grouped, temporal or spatial-block split based on deployment conditions.
4. Fit preprocessing, feature selection, resampling and estimator only on each training subset.
5. Use validation for hyperparameters, early stopping, calibration and decision threshold choice; document when separate validation partitions are needed.
6. Freeze model selection before final test evaluation; record any subsequent use of the test as exploratory.
7. Compare to simple baseline using exactly the same row IDs, features permitted at prediction time and metric convention.
8. Store per-fold counts, metrics, errors, seeds and split strategy; report missing/undefined metrics explicitly.
9. Save an experiment manifest and report; avoid claiming causal effect or guaranteed generalization.
10. If model selection is repeated extensively, use nested CV or an independent holdout to evaluate the selection process.

Spatial/temporal example: a riverbank erosion forecast demo uses synthetic reach IDs, observation seasons and next-season retreat targets. A strict split must prevent overlapping target windows and adjacent duplicated observations from crossing train/test. Include separate temporal and spatial holdout views and a combined evaluation where the data support it. All features must have availability timestamps at or before prediction. This is a teaching dataset, not a real Jamuna study or forecast; no fabricated accuracy.

## 09. Numerical and trace architecture

```ts
interface Sample { id: string; x: number[]; y?: number; group?: string; time?: number }
interface Partition { train: string[]; validation: string[]; test: string[] }
interface DatasetSnapshot { id: string; revision: number; samples: Sample[]; featureNames: string[] }
interface RunConfig { labId: string; seed: number; datasetRevision: number; params: Record<string, number | string | boolean>; partition: Partition }
interface TraceEvent { step: number; phase: string; messageKey: string; metrics: Record<string, number | null>; patch: unknown }
interface RunResult { runId: string; status: 'complete' | 'cancelled' | 'failed'; events: TraceEvent[]; warnings: string[]; model?: unknown }
```

- These are proposed contracts; adapt to the shared Academy runtime without breaking existing interfaces.
- Validate shapes, finite values, parameter ranges, row IDs and partition disjointness before computation.
- Separate pure numerical code, trace generation, chart rendering and persistence.
- Fit engine receives only training rows; evaluation engine receives frozen estimator and explicit partition.
- Use deterministic PRNG with recorded algorithm/version; seed all randomized operations including tie-break policies.
- Distinguish computed model parameters, hyperparameters and display-only controls.
- Trace event IDs and pseudocode anchors must map to actual computation operations.
- Use immutable patches or checkpoints; reconstruct state at any step without reverse numerical recomputation.
- Cap trace at 10,000 events, checkpoint periodically, coalesce for display with clear indication; never silently drop model operations.
- Training and sweeps run in workers; support cancellation, timeout, stale-response rejection using run ID and worker termination.
- Iterative runs have hard limits, divergence detection, loss/gradient finite checks and stop reasons.
- Do not equate animation speed with actual runtime benchmark; measure separately using the same hardware and methodology.
- Persist reproducibility manifest with source version, engine version and data fingerprint, not only model screenshot.

## 10. Model comparison and evaluation

- Compatible model comparisons use identical partitions, feature access and metric definitions.
- Table includes baseline, train/validation/test state, feature transformations, model parameters and seed.
- Lock final test until selection is frozen in the guided workflow; unlocking for exploration explicitly changes status.
- Threshold control updates classification decisions only, not underlying predicted probabilities.
- ROC uses descending distinct scores, includes endpoints when both classes exist and labels undefined one-class data.
- PR curve and average precision are not interchangeable with trapezoidal PR area; label integration convention.
- Regression charts show predicted vs actual, residual vs fitted, MAE, RMSE and R² with target units.
- Calibration chart shows sample counts, mean predicted probability and observed prevalence by bin; empty bins omitted or labeled.
- Show confusion matrix counts with positive label, row/column orientation and normalization choice.
- Include class balance and prevalence alongside scores; no automatic medical, hiring or financial decision recommendations.
- Compare metric uncertainty using appropriate sampling units; do not present fold standard deviation as a confidence interval.

## 11. Optional Python and libraries

- Use native TypeScript for small deterministic mathematical labs where it is transparent.
- Use optional worker-based Pyodide for verified compatible NumPy/scikit-learn examples; load only after explicit user action.
- Verify package availability, pinned versions, browser support, network size and licences at implementation; do not assume arbitrary pip packages work.
- Python code samples can always be copied for external execution even if runtime unavailable.
- Run user code only in a dedicated terminable worker; no promise of a security sandbox for untrusted third-party code.
- Do not expose application secrets, persistent private records or arbitrary host capabilities to Python execution.
- Provide stop/reset runtime, output length limit, timeout, memory warnings and dependency load state.
- Library parity tests use the same split and objective; explain differences in regularization, solver and tie-breaking conventions.
- Optional TensorFlow.js integration belongs to AI-04 for neural models; avoid forcing it into classical ML pages.

## 12. Research Studio and prompt builder

- Form fields: project title, task, prediction unit, target, horizon, dataset source, allowed features and data availability.
- Configure baseline, candidate models, split method, leakage checks, metrics, hyperparameter budget and random seeds.
- Include missing data strategy, limitations, hypotheses and external validity risks.
- Save experiment versions locally; link report to run ID and dataset fingerprint.
- Export Markdown, JSON and CSV metrics; redact sensitive example rows by default.
- Build prompts using local structured templates; no API or generated fake research result.
- Prompt types: study plan, from-scratch model, pipeline audit, research methodology, error analysis, experiment replication.
- Include exact unknowns and ask coding agent to report tests, versions, assumptions and missing evidence.
- For research note, distinguish literature citation from results; never invent papers, DOIs or empirical values.

## 13. File organization

```text
ai-academy/tracks/machine-learning/
  manifest.ts
  routes.tsx
  pages/
    TrackHome.tsx
    LessonPage.tsx
    LabPage.tsx
    DatasetStudioPage.tsx
    ComparePage.tsx
    EvaluationPage.tsx
    ResearchPage.tsx
  content/
    lesson-index.json
    notes/
    resources.json
  labs/
    registry.ts
    linear-regression/
      engine.ts
      trace.ts
      fixtures.ts
      LinearRegressionLab.tsx
      LinearRegressionLab.module.css
    logistic-regression/
    decision-tree/
    k-means/
    metrics/
  engines/
    validation.ts
    split.ts
    preprocessing.ts
    regression.ts
    classification.ts
    clustering.ts
    metrics.ts
    seeded-rng.ts
  workers/
    experiment.worker.ts
    python.worker.ts
  components/
    DatasetTable.tsx
    MetricDefinition.tsx
    DecisionBoundary.tsx
    TraceInspector.tsx
    ExperimentControls.tsx
  tests/
    engine.test.ts
    split.test.ts
    metrics.test.ts
    fixtures/
```

Use actual project root conventions (`apps/web`) and existing shell; the tree is a proposed feature subtree, not permission to create a second app. Reuse Academy note components, chart primitives, worker protocol and local storage when compatible.

## 14. Learning resource registry

- Google ML Crash Course: https://developers.google.com/machine-learning/crash-course/ — foundational lessons and exercises.
- scikit-learn user guide: https://scikit-learn.org/stable/user_guide.html — model and evaluation conventions.
- scikit-learn pitfalls: https://scikit-learn.org/stable/common_pitfalls.html — leakage and preprocessing.
- Cross-validation: https://scikit-learn.org/stable/modules/cross_validation.html — split strategies and selection discipline.
- Decision trees: https://scikit-learn.org/stable/modules/tree.html — greedy decision tree behavior.
- Google for Developers classification threshold video: https://www.youtube.com/watch?v=QM0sYbEQSkM — optional supplementary viewing.
- Resource entries must include verified title, creator, link, topic, level, date checked and rights/embedding status.
- Original links reviewed 2026-11-27; individual videos' embed playback and redistribution permissions not verified.
- No downloaded YouTube files, copied transcripts or copied textbook passages; use click-to-load official embeds or ordinary links.
- Ensure privacy notice and offline fallback; notes remain complete without videos.

## 15. Test and acceptance matrix

| ID | Required check | Expected result |
|---|---|---|
| ML-T01 | Invalid numeric input | Field error, no stale valid output |
| ML-T02 | Duplicate row IDs | Reject dataset or require explicit reconciliation |
| ML-T03 | Overlapping train/test | Reject before fitting |
| ML-T04 | Chronological leakage | Reject future training/target overlap |
| ML-T05 | Group split | Group IDs do not cross partitions |
| ML-T06 | Training-only scaling | Test extremes cannot change fitted mean |
| ML-T07 | Training-only category vocabulary | Unknown test category follows declared rule |
| ML-T08 | Train-only resampling | Validation/test row IDs unchanged |
| ML-T09 | Constant target R² | Explicit undefined or documented library convention |
| ML-T10 | No predicted positives | Precision displays undefined where appropriate |
| ML-T11 | No actual positives | Recall and ROC-AUC undefined |
| ML-T12 | Tied score ROC | Same threshold block, no artificial ordering |
| ML-T13 | Logistic extreme logits | Finite stable loss for finite representative extremes |
| ML-T14 | KNN ties | Deterministic tie policy |
| ML-T15 | KNN k too large | Validation error |
| ML-T16 | Tree no useful split | Leaf with valid prediction |
| ML-T17 | K-means empty cluster | Declared deterministic recovery |
| ML-T18 | DBSCAN all noise | Valid result, no forced cluster |
| ML-T19 | PCA zero variance | Documented zero/undefined explained ratio |
| ML-T20 | Seed repeat | Same trace for same version and data |
| ML-T21 | Worker cancellation | Return to ready state without stale response |
| ML-T22 | Trace scrub | Correct model and metrics at requested step |
| ML-T23 | Edit dataset mid-run | Old run cancelled or explicitly preserved |
| ML-T24 | Test set lock | Hyperparameter search cannot access test score |
| ML-T25 | Import malformed CSV | Actionable parser error |
| ML-T26 | Export and reimport | Same validated config and partition IDs |
| ML-T27 | Storage quota error | In-memory workflow continues with warning |
| ML-T28 | Keyboard chart controls | Every essential action available |
| ML-T29 | Reduced motion | Instant steps and accessible state descriptions |
| ML-T30 | Mobile layout | No clipped controls or mandatory horizontal page scroll |
| ML-T31 | Offline notes | Previously cached lesson loads without video/runtime |
| ML-T32 | Optional runtime unavailable | Notes and code copy remain usable |
| ML-T33 | Unsafe imported HTML | Render as inert text or sanitize |
| ML-T34 | Lesson status | Draft not mislabeled as reviewed |
| ML-T35 | Broken resource link | Graceful external link fallback |
| ML-T36 | Model comparison mismatch | Block comparisons on different evaluation rows |

All 22 per-lesson fixtures above are additional required tests. This is a planned test matrix; no frontend tests have run.

## 16. Implementation stages and ownership

- P0: content registry, lesson renderer integration, local progress, 22 reviewed note outlines, first complete notes and source registry.
- P1: write remaining core notes; implement linear regression, logistic regression, decision tree, KNN, k-means, evaluation and split labs.
- P2: implement additional classical algorithms, comparison, dataset studio and research exports.
- P3: optional Python worker, advanced algorithms, additional visualizations and curriculum extensions.
- Content agent owns lesson files, glossary and resources; numerical agent owns pure engines and fixtures; UI agent owns components and styles.
- Integrator alone changes parent registry and global shared contracts after review; avoid concurrent edits to shared files.
- Each stage must report actual tests, failed tests, deferred features, changed files, source evidence and unresolved decisions.
- Do not present unimplemented labs as functioning; link only published routes and show clearly marked planned topics.
- Keep actual educational content as highest priority; prefer complete, reviewed notes to empty polished screens.

## 17. UI reference regeneration prompt

Create a high-resolution desktop UI concept for OpenLab AI Academy / AI-03 Machine Learning. Use shared navy scientific workspace, crisp typography, restrained 4–8px radius, thin borders and blue/teal/amber data colors. Show a readable notes-first split view: left curriculum with Linear Regression selected; center textbook section with equation and an interactive scatter plot, fitted line and residual stems; right inspector with intercept, slope and training/validation/test selector; bottom real experiment trace with clearly labeled example values and links to Python code. Avoid generic SaaS revenue charts, heavy glow, or fabricated scientific claims. Produce desktop 16:9; alternate mobile variant stacks readable theory, plot, controls and code. A mockup is conceptual; numerical data must come from implementation fixtures, not image labels. Use official design tokens and verify contrast in implementation.

## 18. Sample notes and advanced backlog

- [[../Examples/ML-Linear-Regression]] — original worked OLS and metrics note.
- [[../Examples/ML-Logistic-Regression]] — stable BCE and threshold evaluation.
- [[../Examples/ML-Decision-Trees]] — Gini split with actual candidate calculations.
- [[../Examples/ML-K-Means]] — Lloyd iteration, inertia and limitations.
- [[../Examples/ML-Validation-and-Leakage]] — train-only preprocessing and temporal research protocol.
- [[../Examples/ML-Classification-Metrics]] — confusion matrix, threshold and ranking.
- Extensions (new IDs after curriculum approval): Gaussian mixture models/EM, anomaly detection, Gaussian processes, semi-supervised learning, XGBoost/LightGBM/CatBoost, time-series forecasting, feature selection, fairness and robust ML.
- Do not imply these extensions are implemented; document package/runtime limits before adding them.
- Existing chapters and IDs remain stable. Independent note review, app implementation, browser tests and complete source licensing checks are pending.
