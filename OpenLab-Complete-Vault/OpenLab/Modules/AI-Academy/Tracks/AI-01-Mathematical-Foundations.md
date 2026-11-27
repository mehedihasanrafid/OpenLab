# AI-01 — Mathematical Foundations for Artificial Intelligence

**Parent:** [[../../OL-11-Machine-Learning]] · [[../../../OpenLab]]
**Status:** Detailed implementation specification; three original sample notes authored in this increment. Full curriculum and application not implemented.
**Identity:** Preserve AI-01 and AI-01-L01…L18; do not rename existing routes or track files.
**Audience:** Undergraduate CSE, aspiring AI engineers, and research learners.
**Language:** English canonical content; optional Bangla glossary later.
**Cross-links:** OL-08 Mathematics for general-purpose plotting; OL-07 Graph Theory; OL-06 Algorithms; AI-03 ML, AI-04 DL, AI-05 NLP and AI-07 LLMs.

## 01 — Instruction to the implementation agent
- Read the Academy master, platform architecture, shared UI/UX design system and this file before editing.
- Inspect the repository and report existing framework, routes, tokens and content pipeline. Existing conventions win unless an explicit migration is approved.
- Build an educational textbook first; no empty chapter pages masquerading as complete content.
- Keep notes and experiments useful independently; optional media must not block reading.
- Preserve all existing IDs and files outside the track ownership boundary.
- Use pure TypeScript computation; React is the presentation layer.
- Prefer native SVG and small numerical routines for simple labs; introduce audited numerical libraries for general decompositions and solvers.
- Do not claim a naive demonstration solver is production-grade numerical software.
- Never use an AI API to fabricate formulas, references, data, quiz answers or computed results.
- All generated lesson content is draft until technical review. A checked code fixture does not certify a full lesson.
- Keep all actual lesson source in Markdown with structured frontmatter and immutable canonical IDs.
- Separate notes content from local personal annotations.
- Respect existing theme tokens; no arbitrary hardcoded palette in individual lessons.
- Do not require login, subscription, secrets or backend for core functionality.

## 02 — Product scope and staging
| Stage | Deliverable | Gate |
|---|---|---|
| M0 | Track manifest, reader, content schema, source registry | Stable lesson IDs; missing content labelled |
| M1 | Original notes for L01–L05 and L07–L10; three pilot labs | Review math and fixtures before publish |
| M2 | Remaining foundational notes L06 and L11–L18; additional labs | All 18 lessons reviewed or explicit draft |
| M3 | Practice bank, concept graph, formula index and exports | Links, answer keys, local storage tested |
| M4 | Advanced optional Python runtime and richer plots | Runtime compatibility, memory and accessibility tested |
- Prioritize mathematical correctness and explanatory depth over visual polish.
- Ship only routes with meaningful content; expose future chapters as planned, not broken navigation.
- Do not equate a lesson's reading-complete flag with mastery.
- No requirement to recreate all existing third-party videos; link curated material.
- Publish offline notes first and improve labs incrementally.

## 03 — Navigation and screen contracts
- Use parent routes `/labs/ai-academy/tracks/:track`, `/learn/:lesson`, `/labs/:lab` relative to Academy root; preserve actual router convention.
- Track landing: overview, 18 chapter cards, prerequisite path, resume, review status, notes count and lab availability.
- Chapter reader: left chapter navigator, central readable article, optional right table of contents and note panel.
- Chapter header: breadcrumb, lesson ID, title, difficulty, reviewed/draft status, estimated reading time if editorially assigned.
- Section anchors stable and shareable; avoid duplicate heading slugs.
- Lab workspace: central plot, input inspector, explanation panel, optional step timeline.
- Formula library: filter by symbol, concept, chapter and application; show assumptions and notation alongside formula.
- Practice workspace: reveal hints, attempt, explain answer, retry; no forced public scoring.
- Knowledge graph: prerequisite arrows only for prerequisites; distinct related-concept edges; list alternative.
- Personal notes: scoped by lesson/section, local only, export Markdown and JSON; include delete confirmation.
- Search: title, headings, body, glossary, symbols and aliases; no network dependency.
- Resource panel: official course links and click-to-load embeds with an external link fallback.

## 04 — Notes authoring contract
- Use [[../Templates/AI-Lesson-Template]] and preserve canonical IDs.
- Begin with 3–5 measurable objectives and explicit prerequisites.
- Include beginner intuition, formal theory, engineering implementation, and application context.
- Define symbols before equations: vectors bold lower-case, matrices bold uppercase, indices zero-based in code and explicitly stated in math.
- Include derivation steps, not merely the final formula; identify assumptions and domains.
- Provide a worked example with every intermediate value relevant to the concept.
- Add one counterexample, boundary case or failure scenario.
- Include an original accessible diagram or a precise diagram specification when useful.
- Reference live labs by ID; state whether computed, illustrative, or planned.
- Include short runnable Python/NumPy example with expected outputs and execution status; use pseudocode for unsupported environments.
- Offer library implementation only when meaningful; never claim untested snippets executed.
- Connect each concept to at least one AI application and describe the limitations of the analogy.
- Provide conceptual question, numerical problem, code task and separate explanatory answer key.
- Include a concise formula summary and flashcards; add source records and revision history.
- Use original prose; link external courses instead of reproducing copyrighted chapters or transcripts.
- Do not publish unreviewed solutions as authoritative; mark draft and note missing checks.

## 05 — Shared notation and mathematical precision
- Real vectors are column vectors by default in derivations; implementation arrays may represent row batches.
- Shape convention for ML inputs: X has n samples and d features; row-major notation for examples.
- Use `@` for NumPy matrix multiplication and `*` for elementwise operations.
- Define whether variance is population (denominator n) or sample (n−1).
- Define log base: natural log gives nats, base two gives bits.
- Specify derivative direction, differentiability and parameter domain.
- Never claim a probability density is a point probability.
- Do not conflate inverse, pseudoinverse and least-squares solver.
- Distinguish exact mathematical equality from floating-point approximate comparison.
- Define units where present; most introductory numerical demonstrations are dimensionless.
- Show rounding only in rendering; preserve full precision in computational state.
- Provide math source copy and accessible verbal descriptions for important equations.

## 06 — Curriculum and prerequisite graph
- All 18 existing lesson IDs remain stable. Each is a chapter with section-level anchors.
- Prerequisites below are proposed directed edges; foundational algebra is a diagnostic assumption rather than a new mandatory track.
- Permit browsing advanced chapters without completing prerequisites; show recommended links instead of locks.
- Use L01–L18 shorthand only within this file; manifest stores full `AI-01-Lxx` IDs.
- Every chapter below specifies required content, a deterministic fixture, lab contract, boundary behavior and practice scope.
- The 18 lab concepts are planned; implementation must mark them individually according to actual status.


### AI-01-L01 — Scalars, vectors and tensors
- Prerequisites: none.
- Canonical lab: `AI-01-LAB-01`.
- Required theory and note sections:
  - Scalar rank zero.
  - vector, matrix and tensor shapes.
  - axis semantics.
  - dtype.
  - indexing.
  - reshape versus transpose.
  - trailing-axis broadcasting.
  - batch dimensions.
- Worked-example acceptance fixture: A=[[1,2,3],[4,5,6]] plus b=[10,20,30] gives [[11,22,33],[14,25,36]]. A shape (2,3) cannot broadcast with (2,).
- Interactive specification: Tensor shape inspector: show axes, shape, selected coordinates, broadcasting alignment, elementwise output and matrix product as separate tabs.
- Boundary and error behavior: Reject incompatible shapes; no implicit flattening; distinguish tensor rank from matrix rank.
- Practice task: Trace a (2,1,3) plus (4,3) broadcast to (2,4,3); explain which indices repeat.
- Source registry starting point: `NUMPY`; cite exact relevant chapter or documentation section in the finished lesson.
- Include a derivation or proof sketch appropriate to the learning level; state assumptions explicitly.
- Include at least one engineering application with a concrete tensor shape, data example or computation.
- Provide a numerical trace or table fallback for the interactive diagram; keyboard edits must reproduce the visual result.
- Add a conceptual question and separately revealed solution; check the example against an independent implementation.
- Authoring status: planned unless linked to an explicitly authored sample note below.

### AI-01-L02 — Vector geometry
- Prerequisites: L01.
- Canonical lab: `AI-01-LAB-02`.
- Required theory and note sections:
  - Dot product.
  - L1/L2/Lp norms.
  - angle.
  - unit vectors.
  - orthogonality.
  - scalar and vector projection.
  - Cauchy–Schwarz.
  - cosine similarity.
- Worked-example acceptance fixture: a=(3,4), b=(4,0): dot=12, norms=5 and 4, cosine=0.6, projection=(3,0).
- Interactive specification: Two editable vectors with grid, arrowheads, angle arc and dashed projection; chart cosine versus angle.
- Boundary and error behavior: Zero-vector angle and cosine undefined; clamp tiny floating error before arccos, not arbitrary invalid input.
- Practice task: Find projection of (2,3) on (1,1); explain why cosine does not depend on positive scaling.
- Source registry starting point: `MML`; cite exact relevant chapter or documentation section in the finished lesson.
- Include a derivation or proof sketch appropriate to the learning level; state assumptions explicitly.
- Include at least one engineering application with a concrete tensor shape, data example or computation.
- Provide a numerical trace or table fallback for the interactive diagram; keyboard edits must reproduce the visual result.
- Add a conceptual question and separately revealed solution; check the example against an independent implementation.
- Authoring status: planned unless linked to an explicitly authored sample note below.

### AI-01-L03 — Matrices and linear maps
- Prerequisites: L01,L02.
- Canonical lab: `AI-01-LAB-03`.
- Required theory and note sections:
  - Matrix multiplication.
  - linear maps.
  - basis.
  - column space.
  - rank.
  - determinant.
  - inverse.
  - composition order.
  - orthogonal transformations.
- Worked-example acceptance fixture: A=[[2,1],[0,1]], x=(1,2) gives (4,2), det=2. A=[[1,2],[2,4]] has rank 1.
- Interactive specification: Editable 2x2 matrix maps grid and unit square; show basis arrows, determinant and area; apply sequential transforms.
- Boundary and error behavior: Do not imply every square matrix invertible; show orientation reversal and collapsed grid for singular matrices.
- Practice task: Compose a rotation and nonuniform scale in both orders; compare results.
- Source registry starting point: `MIT-LA`; cite exact relevant chapter or documentation section in the finished lesson.
- Include a derivation or proof sketch appropriate to the learning level; state assumptions explicitly.
- Include at least one engineering application with a concrete tensor shape, data example or computation.
- Provide a numerical trace or table fallback for the interactive diagram; keyboard edits must reproduce the visual result.
- Add a conceptual question and separately revealed solution; check the example against an independent implementation.
- Authoring status: planned unless linked to an explicitly authored sample note below.

### AI-01-L04 — Linear systems and least squares
- Prerequisites: L03.
- Canonical lab: `AI-01-LAB-04`.
- Required theory and note sections:
  - Ax=b.
  - Gaussian elimination with pivoting.
  - consistency.
  - rank.
  - residual.
  - overdetermined systems.
  - least-squares objective.
  - QR versus normal equations.
- Worked-example acceptance fixture: [[2,1],[1,-1]] x=[5,1] gives x=(2,1). Fit intercept-only data [1,2,6]: prediction 3, residuals [-2,-1,3].
- Interactive specification: Row operation trace with augmented matrix; second tab displays 2D line fit and residuals.
- Boundary and error behavior: Detect inconsistent and underdetermined systems separately; avoid inverse and normal equations as default production solver.
- Practice task: Construct two parallel inconsistent equations and two coincident equations; distinguish solutions.
- Source registry starting point: `MIT-LA`; cite exact relevant chapter or documentation section in the finished lesson.
- Include a derivation or proof sketch appropriate to the learning level; state assumptions explicitly.
- Include at least one engineering application with a concrete tensor shape, data example or computation.
- Provide a numerical trace or table fallback for the interactive diagram; keyboard edits must reproduce the visual result.
- Add a conceptual question and separately revealed solution; check the example against an independent implementation.
- Authoring status: planned unless linked to an explicitly authored sample note below.

### AI-01-L05 — Eigenvalues and eigenvectors
- Prerequisites: L03,L04.
- Canonical lab: `AI-01-LAB-05`.
- Required theory and note sections:
  - Characteristic equation.
  - eigenspaces.
  - real/complex eigenvalues.
  - multiplicity.
  - diagonalization.
  - spectral radius.
  - symmetric matrices.
- Worked-example acceptance fixture: A=diag(3,1): eigenvalues 3,1 and standard axes; [[1,1],[0,1]] has only one independent eigenvector.
- Interactive specification: Matrix editor shows transformed vector, invariant lines and eigenvalue labels; real 2D case with explicit complex status.
- Boundary and error behavior: Eigenvectors are nonzero; sign and scale arbitrary; repeated eigenvalues need not give a full basis.
- Practice task: Analyze 90-degree rotation: no real eigenvector, complex eigenvalues ±i.
- Source registry starting point: `MIT-LA`; cite exact relevant chapter or documentation section in the finished lesson.
- Include a derivation or proof sketch appropriate to the learning level; state assumptions explicitly.
- Include at least one engineering application with a concrete tensor shape, data example or computation.
- Provide a numerical trace or table fallback for the interactive diagram; keyboard edits must reproduce the visual result.
- Add a conceptual question and separately revealed solution; check the example against an independent implementation.
- Authoring status: planned unless linked to an explicitly authored sample note below.

### AI-01-L06 — SVD and PCA
- Prerequisites: L03,L05,L12.
- Canonical lab: `AI-01-LAB-06`.
- Required theory and note sections:
  - Thin SVD.
  - singular values.
  - orthonormal factors.
  - rank-k approximation.
  - Frobenius residual.
  - centered PCA.
  - explained variance and projection.
- Worked-example acceptance fixture: diag(3,1) rank-1 reconstruction diag(3,0), Frobenius error=1. Center [[1,0],[3,0]] to [[-1,0],[1,0]].
- Interactive specification: Rank slider reconstructs small matrix/image; PCA scatter with axes, projection and variance table.
- Boundary and error behavior: Center PCA; standardization optional and changes objective; handle zero total variance and sign ambiguity.
- Practice task: Compare reconstruction errors at ranks 0,1,2; derive sample covariance for two centered points.
- Source registry starting point: `NUMPY-SVD`; cite exact relevant chapter or documentation section in the finished lesson.
- Include a derivation or proof sketch appropriate to the learning level; state assumptions explicitly.
- Include at least one engineering application with a concrete tensor shape, data example or computation.
- Provide a numerical trace or table fallback for the interactive diagram; keyboard edits must reproduce the visual result.
- Add a conceptual question and separately revealed solution; check the example against an independent implementation.
- Authoring status: planned unless linked to an explicitly authored sample note below.

### AI-01-L07 — Single-variable calculus
- Prerequisites: none.
- Canonical lab: `AI-01-LAB-07`.
- Required theory and note sections:
  - Functions.
  - limits.
  - continuity.
  - derivative as limit.
  - product/quotient rules.
  - differentiability.
  - integral as accumulation.
  - Taylor approximation.
- Worked-example acceptance fixture: f(x)=x² at x=3 has derivative 6; central difference with h=0.1 yields 6 in exact arithmetic. Integral x from 0 to 2 equals 2.
- Interactive specification: Tangent/secant graph, adjustable h, error plot, piecewise absolute-value cusp and Riemann sum.
- Boundary and error behavior: Show cancellation for tiny h; do not assign a unique derivative at a cusp.
- Practice task: Derive derivative of x³ and compare forward and central differences at x=2.
- Source registry starting point: `MML`; cite exact relevant chapter or documentation section in the finished lesson.
- Include a derivation or proof sketch appropriate to the learning level; state assumptions explicitly.
- Include at least one engineering application with a concrete tensor shape, data example or computation.
- Provide a numerical trace or table fallback for the interactive diagram; keyboard edits must reproduce the visual result.
- Add a conceptual question and separately revealed solution; check the example against an independent implementation.
- Authoring status: planned unless linked to an explicitly authored sample note below.

### AI-01-L08 — Multivariate calculus
- Prerequisites: L02,L07.
- Canonical lab: `AI-01-LAB-08`.
- Required theory and note sections:
  - Partial derivatives.
  - gradient.
  - directional derivative.
  - Jacobian.
  - Hessian.
  - level sets.
  - second-order Taylor model.
  - stationary points.
- Worked-example acceptance fixture: f=x²+3y² at (1,2): gradient=(2,12), Hessian=diag(2,6); direction (1,0) derivative 2.
- Interactive specification: 2D contour with gradient arrows; optional 3D surface; Jacobian shape inspector and Hessian eigenvalues.
- Boundary and error behavior: Gradient is steepest ascent under Euclidean metric; normalize direction for directional derivative.
- Practice task: Find and classify stationary point of x²−y²; inspect indefinite Hessian.
- Source registry starting point: `MML`; cite exact relevant chapter or documentation section in the finished lesson.
- Include a derivation or proof sketch appropriate to the learning level; state assumptions explicitly.
- Include at least one engineering application with a concrete tensor shape, data example or computation.
- Provide a numerical trace or table fallback for the interactive diagram; keyboard edits must reproduce the visual result.
- Add a conceptual question and separately revealed solution; check the example against an independent implementation.
- Authoring status: planned unless linked to an explicitly authored sample note below.

### AI-01-L09 — Chain rule and autodiff
- Prerequisites: L07,L08.
- Canonical lab: `AI-01-LAB-09`.
- Required theory and note sections:
  - Composition.
  - scalar and multivariate chain rule.
  - computational DAG.
  - forward/reverse mode.
  - accumulation at shared nodes.
  - backpropagation.
- Worked-example acceptance fixture: z=(xy+x)² at x=2,y=3: z=64, dz/dx=64, dz/dy=32.
- Interactive specification: Editable safe operator DAG; forward pass values then reverse adjoints; highlight accumulation at fan-out.
- Boundary and error behavior: No arbitrary eval; reject cycles; define domain and derivative behavior for each operator.
- Practice task: Use a shared intermediate twice; show why gradients must add rather than overwrite.
- Source registry starting point: `MML`; cite exact relevant chapter or documentation section in the finished lesson.
- Include a derivation or proof sketch appropriate to the learning level; state assumptions explicitly.
- Include at least one engineering application with a concrete tensor shape, data example or computation.
- Provide a numerical trace or table fallback for the interactive diagram; keyboard edits must reproduce the visual result.
- Add a conceptual question and separately revealed solution; check the example against an independent implementation.
- Authoring status: planned unless linked to an explicitly authored sample note below.

### AI-01-L10 — Probability
- Prerequisites: none.
- Canonical lab: `AI-01-LAB-10`.
- Required theory and note sections:
  - Sample space.
  - events.
  - axioms.
  - complement.
  - union.
  - inclusion-exclusion.
  - conditional probability.
  - independence.
  - total probability.
- Worked-example acceptance fixture: P(A)=0.4, P(B)=0.5, P(A∩B)=0.2 implies independence and P(A∪B)=0.7.
- Interactive specification: Venn diagram and probability tree with branch weights; exact versus seeded frequency mode.
- Boundary and error behavior: Conditional probability undefined when conditioning event has probability zero; disjoint not generally independent.
- Practice task: For a fair die calculate P(even|greater than 3).
- Source registry starting point: `MML`; cite exact relevant chapter or documentation section in the finished lesson.
- Include a derivation or proof sketch appropriate to the learning level; state assumptions explicitly.
- Include at least one engineering application with a concrete tensor shape, data example or computation.
- Provide a numerical trace or table fallback for the interactive diagram; keyboard edits must reproduce the visual result.
- Add a conceptual question and separately revealed solution; check the example against an independent implementation.
- Authoring status: planned unless linked to an explicitly authored sample note below.

### AI-01-L11 — Bayes theorem
- Prerequisites: L10.
- Canonical lab: `AI-01-LAB-11`.
- Required theory and note sections:
  - Prior.
  - likelihood.
  - evidence.
  - posterior.
  - odds.
  - base-rate effect.
  - discrete hypothesis normalization.
  - conditional dependence.
- Worked-example acceptance fixture: Prevalence 1%, sensitivity 90%, false positive rate 5%: P(condition|positive)=0.009/0.0585≈0.153846.
- Interactive specification: Editable 10,000-person frequency tree and posterior bar; change prevalence and sensitivity.
- Boundary and error behavior: Distinguish P(A|B) from P(B|A); hypothetical teaching example, not clinical advice.
- Practice task: Compute posterior for prevalence 10% with same likelihoods; explain difference.
- Source registry starting point: `MML`; cite exact relevant chapter or documentation section in the finished lesson.
- Include a derivation or proof sketch appropriate to the learning level; state assumptions explicitly.
- Include at least one engineering application with a concrete tensor shape, data example or computation.
- Provide a numerical trace or table fallback for the interactive diagram; keyboard edits must reproduce the visual result.
- Add a conceptual question and separately revealed solution; check the example against an independent implementation.
- Authoring status: planned unless linked to an explicitly authored sample note below.

### AI-01-L12 — Random variables and expectation
- Prerequisites: L10.
- Canonical lab: `AI-01-LAB-12`.
- Required theory and note sections:
  - Discrete/continuous variables.
  - PMF/PDF/CDF.
  - expectation.
  - moments.
  - variance.
  - covariance.
  - correlation.
  - law of large numbers.
- Worked-example acceptance fixture: Fair die E[X]=3.5, Var(X)=35/12; covariance of X and 2X is 2Var(X).
- Interactive specification: Seeded die sampler and running mean; exact PMF, histogram and sample variance.
- Boundary and error behavior: PDF height is not probability; sample variance denominator n−1 versus population n.
- Practice task: Compute expectation and variance of Bernoulli(p=0.3).
- Source registry starting point: `MML`; cite exact relevant chapter or documentation section in the finished lesson.
- Include a derivation or proof sketch appropriate to the learning level; state assumptions explicitly.
- Include at least one engineering application with a concrete tensor shape, data example or computation.
- Provide a numerical trace or table fallback for the interactive diagram; keyboard edits must reproduce the visual result.
- Add a conceptual question and separately revealed solution; check the example against an independent implementation.
- Authoring status: planned unless linked to an explicitly authored sample note below.

### AI-01-L13 — Common distributions
- Prerequisites: L12.
- Canonical lab: `AI-01-LAB-13`.
- Required theory and note sections:
  - Bernoulli, binomial, categorical, uniform, normal, Poisson, exponential.
  - parameter domains, support, CDF and sampling.
- Worked-example acceptance fixture: Binomial n=2,p=0.5 yields PMF [0.25,0.5,0.25]. Normal μ=0,σ=1 has density at zero 1/sqrt(2π).
- Interactive specification: Parameter sliders, PMF/PDF/CDF plots, seeded samples, histogram with density normalization.
- Boundary and error behavior: Separate continuous density from discrete mass; reject σ≤0, λ<0 and noninteger counts.
- Practice task: Compare Bernoulli versus binomial and exponential versus Poisson use cases.
- Source registry starting point: `MML`; cite exact relevant chapter or documentation section in the finished lesson.
- Include a derivation or proof sketch appropriate to the learning level; state assumptions explicitly.
- Include at least one engineering application with a concrete tensor shape, data example or computation.
- Provide a numerical trace or table fallback for the interactive diagram; keyboard edits must reproduce the visual result.
- Add a conceptual question and separately revealed solution; check the example against an independent implementation.
- Authoring status: planned unless linked to an explicitly authored sample note below.

### AI-01-L14 — Statistical inference
- Prerequisites: L12,L13.
- Canonical lab: `AI-01-LAB-14`.
- Required theory and note sections:
  - Population versus sample.
  - estimator bias/variance.
  - sampling distributions.
  - CLT.
  - confidence intervals.
  - hypothesis testing.
  - p-values.
  - multiple comparisons.
  - effect size.
  - bootstrap.
- Worked-example acceptance fixture: For known σ=2,n=100, mean=10, normal z 95% CI approx [9.608,10.392] under stated assumptions.
- Interactive specification: Repeated seeded samples and intervals against known population mean; optional bootstrap percentile demo.
- Boundary and error behavior: A realized frequentist CI is not a posterior probability; p-value is not P(null true); correlated samples invalidate naive SE.
- Practice task: Explain why spatially correlated observations should not be treated as independent replicates.
- Source registry starting point: `MML`; cite exact relevant chapter or documentation section in the finished lesson.
- Include a derivation or proof sketch appropriate to the learning level; state assumptions explicitly.
- Include at least one engineering application with a concrete tensor shape, data example or computation.
- Provide a numerical trace or table fallback for the interactive diagram; keyboard edits must reproduce the visual result.
- Add a conceptual question and separately revealed solution; check the example against an independent implementation.
- Authoring status: planned unless linked to an explicitly authored sample note below.

### AI-01-L15 — Information theory
- Prerequisites: L10,L12.
- Canonical lab: `AI-01-LAB-15`.
- Required theory and note sections:
  - Surprisal.
  - entropy.
  - joint/conditional entropy.
  - cross entropy.
  - KL divergence.
  - mutual information.
  - log base and units.
- Worked-example acceptance fixture: p=(0.5,0.5) entropy=1 bit; p=(1,0) entropy=0; KL(p||p)=0; q=(1,0) with p=(0.5,0.5) gives infinite KL.
- Interactive specification: Editable probability simplex, entropy curve, cross-entropy bars and KL asymmetry comparison.
- Boundary and error behavior: Implement 0 log 0 as zero by limit; positive p with zero q produces infinity as mathematical status, not generic error.
- Practice task: Compare cross entropy for p=(0.8,0.2), q=(0.5,0.5) and q=p.
- Source registry starting point: `MML`; cite exact relevant chapter or documentation section in the finished lesson.
- Include a derivation or proof sketch appropriate to the learning level; state assumptions explicitly.
- Include at least one engineering application with a concrete tensor shape, data example or computation.
- Provide a numerical trace or table fallback for the interactive diagram; keyboard edits must reproduce the visual result.
- Add a conceptual question and separately revealed solution; check the example against an independent implementation.
- Authoring status: planned unless linked to an explicitly authored sample note below.

### AI-01-L16 — Mathematical optimization
- Prerequisites: L08,L09.
- Canonical lab: `AI-01-LAB-16`.
- Required theory and note sections:
  - Objectives.
  - convexity.
  - local/global minima.
  - stationary points.
  - gradient descent.
  - SGD.
  - momentum.
  - adaptive methods.
  - constraints.
  - regularization.
- Worked-example acceptance fixture: f(w)=(w−3)², w0=0, η=0.1 gives w1=0.6 and f=5.76; η=1 oscillates for this quadratic.
- Interactive specification: Loss landscape, iterative path, learning rate controls, step trace and convergence comparison.
- Boundary and error behavior: No universal convergence guarantee; distinguish batch gradient and stochastic estimate; cap iterations.
- Practice task: Derive convergence range for fixed-step gradient descent on f=(w−3)².
- Source registry starting point: `GOOGLE`; cite exact relevant chapter or documentation section in the finished lesson.
- Include a derivation or proof sketch appropriate to the learning level; state assumptions explicitly.
- Include at least one engineering application with a concrete tensor shape, data example or computation.
- Provide a numerical trace or table fallback for the interactive diagram; keyboard edits must reproduce the visual result.
- Add a conceptual question and separately revealed solution; check the example against an independent implementation.
- Authoring status: planned unless linked to an explicitly authored sample note below.

### AI-01-L17 — Numerical stability
- Prerequisites: L01,L07,L15.
- Canonical lab: `AI-01-LAB-17`.
- Required theory and note sections:
  - Floating-point representation.
  - cancellation.
  - overflow/underflow.
  - conditioning.
  - tolerance.
  - stable softmax/log-sum-exp.
  - gradient checks.
  - scaling.
- Worked-example acceptance fixture: softmax([1000,1001])≈[0.2689414214,0.7310585786] after subtracting max; naive exponentials overflow in binary64.
- Interactive specification: Side-by-side naive/stable arithmetic with intermediate exponentials and error status; finite-difference step sweep.
- Boundary and error behavior: Never silently replace overflow with zero; exact equality is not general numerical comparison.
- Practice task: Derive invariance of softmax to common shifts; explain why clipping changes distribution.
- Source registry starting point: `NUMPY`; cite exact relevant chapter or documentation section in the finished lesson.
- Include a derivation or proof sketch appropriate to the learning level; state assumptions explicitly.
- Include at least one engineering application with a concrete tensor shape, data example or computation.
- Provide a numerical trace or table fallback for the interactive diagram; keyboard edits must reproduce the visual result.
- Add a conceptual question and separately revealed solution; check the example against an independent implementation.
- Authoring status: planned unless linked to an explicitly authored sample note below.

### AI-01-L18 — Similarity and distance
- Prerequisites: L02,L03,L12.
- Canonical lab: `AI-01-LAB-18`.
- Required theory and note sections:
  - Euclidean.
  - Manhattan.
  - Minkowski.
  - cosine similarity/distance.
  - metric axioms.
  - Mahalanobis distance.
  - scaling.
  - nearest neighbors.
- Worked-example acceptance fixture: a=(1,0),b=(0,1): L1=2,L2=√2, cosine=0. For covariance diag(4,1), displacement (2,1) Mahalanobis distance=√2.
- Interactive specification: Editable point cloud, query point, metric selector, ranked nearest neighbors and unit balls.
- Boundary and error behavior: 1−cosine is not generally a metric; singular covariance needs explicit policy; zero norms invalid.
- Practice task: Find nearest neighbor under L1 and L2 for a constructed dataset with different winners.
- Source registry starting point: `MML`; cite exact relevant chapter or documentation section in the finished lesson.
- Include a derivation or proof sketch appropriate to the learning level; state assumptions explicitly.
- Include at least one engineering application with a concrete tensor shape, data example or computation.
- Provide a numerical trace or table fallback for the interactive diagram; keyboard edits must reproduce the visual result.
- Add a conceptual question and separately revealed solution; check the example against an independent implementation.
- Authoring status: planned unless linked to an explicitly authored sample note below.

## 07 — UI/UX and layout
- Adopt OpenLab tokens and the existing 4–8 px corner geometry; no new global design system.
- Desktop header 64 px; left chapter navigation approximately 240 px; right inspector 280–320 px when available.
- Reader main text max width 76ch; 16–18 px body, comfortable line height around 1.65, responsive equation containers.
- Use semantic heading levels and a sticky table of contents only where it does not obscure content.
- At 1280 px show three regions if room; below 1024 collapse inspector; below 768 use a single-column reader and drawer chapter index.
- At 320 CSS px avoid page-wide overflow; long matrices/code may scroll inside labelled regions.
- Charts should use legible axis labels, explicit domain, units, grid and legend; zero line visually distinguishable.
- Plot palette: input, transformed result, selected point, error/residual and reference curve use distinct token roles plus shapes or line styles.
- No red/green-only semantics; always add text or patterns.
- Sliders accompanied by editable numeric fields, min/max and step; no precision dragging required.
- Tooltips available on focus as well as pointer; avoid hover-only mathematical details.
- Code pane offers copy, language selector and expected output; no fake run button.
- On mobile show plot first for labs, controls below, explanation accordion and reset easily reachable.
- For notes, keep content first; videos and labs should never auto-start.
- Use shared light, dark and system theme; optional high-contrast visual overrides.
- Visual animation 120–240 ms for state transitions; algorithm playback rate independently configurable.
- Reduce-motion mode replaces interpolated movement with state changes; preserve scientific semantics.

## 08 — Interactive visualization design
- Every graph is generated from validated inputs and numerical output, except explicitly labelled conceptual diagrams.
- Choose SVG for editable vector diagrams and small graphs; Canvas for dense sample scatter or heatmaps only if needed.
- For a surface, offer a 2D contour alternative with equal scientific data; 3D is optional and lazy loaded.
- Use a coordinate transform shared by input handles, axis labels, overlays and hit-testing.
- Render axes and captions in the same coordinate convention; never reverse sign without labels.
- Plot sampling domain is independent of optimization range; show points that leave current viewport with a warning or explicit auto-fit action.
- Line chart gaps represent undefined function regions; do not join across poles or discontinuities.
- Distinguish actual sampled points, interpolated display curves, and analytically computed curves.
- Histogram bins: expose count or density normalization and bin width.
- For probability models show support and tail truncation; finite plot does not imply bounded distribution.
- For matrix heatmaps show numeric cell values on focus and use a diverging scale if signed.
- For PCA show centered coordinates, eigenvectors and explained variance; handle axis sign ambiguity.
- For optimization show current iteration, objective, gradient, step norm, termination reason and path.
- For chain rule show node values, local derivatives, adjoints and accumulation; graph must be acyclic.
- Animation timeline should represent genuine state transitions; no interpolation that claims an intermediate mathematical computation occurred.
- Provide play/pause, step, back, scrub and reset only where a trace exists; static interactive graphs use live controls without redundant playback.
- Use a deterministic seed for stochastic experiments and expose it in export.
- Add a plain table or text output for each core visual; accessibility never depends on reading pixels.
- Provide an explanation keyed to the current state, not a generic repeated caption.

## 09 — Computation contracts
```ts
export type NumericStatus = 'ok' | 'invalid-input' | 'undefined' | 'overflow' | 'singular' | 'iteration-limit' | 'cancelled';
export type NumericResult<T> =
  | { status: 'ok'; value: T; warnings: string[] }
  | { status: Exclude<NumericStatus, 'ok'>; message: string; partial?: T };
export interface MathLabInput { labId: string; schemaVersion: 1; seed?: number; parameters: Record<string, unknown> }
export interface TraceEvent<S> { index: number; kind: string; state: S; explanation: string; codeLine?: string }
export interface MathLabEngine<I, O, S> {
  validate(input: I): string[];
  compute(input: I): NumericResult<O>;
  trace?(input: I): Iterable<TraceEvent<S>>;
}
```
- Define concrete typed inputs per lab; never pass unvalidated unknown data to engine.
- No React imports in `engine/`; no DOM or network calls in numerical routines.
- NumericStatus undefined includes mathematically undefined results, not merely missing data.
- Information-theory infinite values may use a separate tagged mathematical result, distinct from hardware overflow.
- Serialize only finite JSON numeric values; encode mathematical infinity as a tagged status.
- Implement absolute plus relative tolerance: abs(a−b) ≤ atol + rtol·max(abs(a),abs(b)).
- Document tolerance by algorithm and scale; default illustrative double precision tests 1e-9 absolute/relative where suitable.
- Scale-aware tolerances for rank/singularity; avoid fixed determinant threshold as a general rank test.
- Use pivoting for small elimination demos; robust QR/SVD library for general least squares.
- Stable softmax subtracts maximum; reject all nonfinite logits unless explicitly supporting extended-real semantics.
- Stable log-sum-exp computes max + log(sum(exp(x−max))) with empty-array policy.
- SVD/PCA tests compare reconstruction, orthogonality and explained variance rather than exact eigenvector signs.
- Sampling uses seeded PRNG, not Math.random for reproducible fixtures; document generator and seed normalization.
- Use bounded loops, explicit iteration caps, cancellation checkpoints and result status.
- Do not execute user expressions through eval or Function; allowlist operators/functions and parse bounded AST.

## 10 — Content manifest and local persistence
```ts
interface MathLessonRecord {
  id: string; trackId: 'AI-01'; slug: string; title: string;
  version: string; reviewState: 'draft' | 'reviewed' | 'published';
  prerequisites: string[]; related: string[]; labIds: string[];
  sourceIds: string[]; tags: string[]; objectives: string[];
}
interface MathAnnotation {
  id: string; lessonId: string; sectionId: string; body: string;
  updatedAt: string; lessonVersion: string;
}
```
- Manifest built from validated Markdown frontmatter; canonical lesson ID is the join key.
- Keep source records with stable IDs, URLs, author, title, checked date, reuse status and relevant section.
- Build index of headings, glossary aliases, formula keywords and lab links at build time.
- Store annotations in parent IndexedDB namespace; no competing database per track.
- Debounce autosave; handle quota errors and report last saved state.
- Store bookmarks and preferences locally; provide explicit reset per track.
- Export lesson Markdown with original ID and citations; personal annotations as a separate optional section.
- Export experiment JSON with schema version, units, seed, input and engine version; CSV for tabular data.
- Import validate schema, size and fields; treat user Markdown as untrusted and sanitize rendered content.
- Use file paths only from known manifest entries; never allow traversal via imported slugs.
- Preserve user content on migration; failed migration must offer export/recovery rather than silent deletion.

## 11 — Code examples and Python sandbox
- Canonical examples are Python 3 with small NumPy arrays where justified; exact package versions recorded when tested.
- Use explicit seeds and deterministic fixtures. Keep pseudocode independent of framework.
- Simple examples also have equivalent pure TypeScript engine tests.
- Optional Pyodide runtime loaded only on user request; display download/runtime status and cancel action.
- Do not claim arbitrary CPython packages or GPU frameworks run in browser.
- Separate trusted bundled examples from user code; arbitrary Python execution is optional and isolated in worker with resource limits.
- Never expose application secrets, private annotation data or unrestricted host callbacks to sandbox code.
- Disable or document network capabilities; remote package installation is opt-in, not automatic.
- Set time and output limits; terminate worker for runaway execution and allow restart.
- Code examples remain copyable even if runtime unavailable; show expected output and external execution instructions.

## 12 — Curated videos and reading references
- Use official course pages and verified video URLs; do not invent video IDs, durations or chapters.
- Include 0–2 high-quality resources per section where appropriate, rather than stuffing pages with irrelevant media.
- Store provider, creator, title, URL, teaching purpose, difficulty, checked date, embed availability and optional verified timestamps.
- Click-to-load third-party embed; explain external network/privacy dependency.
- Provide direct external link if embedding disabled or blocked; never require video to complete lesson.
- Do not download, mirror, or transcribe copyrighted videos without permission.
- Review links periodically in maintenance; broken links leave original notes intact.
- Initial reference registry (links checked 2026-11-27 for these course/documentation landing pages; specific videos and reuse terms require verification):
| ID | Source | Use |
|---|---|---|
| MML | [Mathematics for Machine Learning — Deisenroth, Faisal, Ong](https://doi.org/10.1017/9781108679930) | Core theoretical reading; chapters 2–7 |
| MIT-LA | [MIT OCW 18.06SC Linear Algebra](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/) | Linear algebra lectures and problems |
| MIT-VIDEO | [MIT OCW 18.06 video lectures](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/video_galleries/video-lectures/) | Candidate curated lecture library |
| GOOGLE | [Google ML Crash Course exercises](https://developers.google.com/machine-learning/crash-course/exercises) | Applied ML and gradient descent exercises |
| NUMPY | [NumPy broadcasting](https://numpy.org/doc/stable/user/basics.broadcasting.html) | Array semantics; add exact numeric API docs as needed |
| NUMPY-SVD | [NumPy SVD documentation](https://numpy.org/doc/stable/reference/generated/numpy.linalg.svd.html) | Decomposition API behavior |
- These are reference pointers, not licenses to copy their material. Add specialized sources for inference, information theory and numerical analysis before publication.

## 13 — Proposed file ownership and layout
Adapt to existing repository; do not create duplicate shell, router or persistence services.
```text
apps/web/src/features/ai-academy/tracks/math-foundations/
  index.ts
  manifest.ts
  pages/TrackOverviewPage.tsx
  components/MathChapterNav.tsx
  components/FormulaCard.tsx
  components/MathLabShell.tsx
  components/MatrixInput.tsx
  components/VectorInput.tsx
  components/NumericInput.tsx
  components/TraceControls.tsx
  components/ResultTable.tsx
  components/PlotLegend.tsx
  engine/types.ts
  engine/validation.ts
  engine/numeric.ts
  engine/linearAlgebra.ts
  engine/calculus.ts
  engine/autodiff.ts
  engine/probability.ts
  engine/distributions.ts
  engine/information.ts
  engine/optimization.ts
  engine/distance.ts
  labs/tensors/
  labs/vector-geometry/
  labs/linear-maps/
  labs/linear-systems/
  labs/eigen/
  labs/pca/
  labs/calculus/
  labs/gradients/
  labs/autodiff/
  labs/probability/
  labs/bayes/
  labs/random-variables/
  labs/distributions/
  labs/inference/
  labs/information/
  labs/optimization/
  labs/numerical-stability/
  labs/distance/
  workers/math.worker.ts
  tests/fixtures/
content/lessons/ai-01/
  chapter-01-tensors.md
  ... chapter-18-distance.md
```
- Each lab folder owns its input schema, engine adapter, view, static fallback, fixtures and CSS Module.
- Use existing Academy reader and navigation; track components only extend those contracts.
- Shared mathematical engines may move to common utilities after two actual consumers exist; avoid speculative abstraction.
- OL-08 can reuse pure engines, but AI-01 owns learning narrative and prerequisite mapping.
- Keep graph theory algorithms in OL-07 and algorithm playback infrastructure in OL-06 where already implemented.

## 14 — Performance, privacy and accessibility budgets
- Reading page must not import 3D libraries, ML runtimes or Python at initial load.
- Pilot matrices max 8×8 for general editor, 2×2 for visual linear map; tensor examples max 4096 displayed elements, with pagination.
- Default plots ≤1000 points per curve; sampling lab ≤10000 samples on main thread only if measured responsive, otherwise worker.
- Default trace cap 1000 events; optimization max 5000 iterations per run, adjustable only within tested bounds.
- Do not update React state once per sample or animation frame unnecessarily; batch and throttle.
- Cancel outdated computations when input changes; ignore stale results by run ID.
- Resize observer and animation frame cleanup on unmount; dispose GPU resources where used.
- Performance budgets proposed: reader interaction target under 100 ms for normal controls on modest laptop; actual device measurement required.
- Keyboard navigate all inputs, tabs, playback and graph alternatives; no focus trap in charts.
- Announce meaningful results and errors, not every animation frame; reduced-motion preference honored.
- Verify contrast against actual tokens, responsive reflow, 200% zoom, screen-reader names and touch targets.
- No analytics, external embeds, or model/runtime downloads without explicit policy and user awareness.

## 15 — Numerical and functional test matrix
| ID | Test | Expected |
|---|---|---|
| T01 | scalar shape | rank 0, size 1 |
| T02 | broadcast (2,3)+(3,) | (2,3) exact values |
| T03 | broadcast (2,3)+(2,) | invalid |
| T04 | reshape incompatible size | invalid |
| T05 | vector dot (3,4)·(4,0) | 12 |
| T06 | vector cosine | 0.6 |
| T07 | zero-vector cosine | undefined |
| T08 | perpendicular vectors | dot 0 |
| T09 | linear transform fixture L03 | (4,2) |
| T10 | singular matrix | rank 1, inverse unavailable |
| T11 | negative determinant | orientation reversed |
| T12 | linear solve L04 | (2,1) |
| T13 | inconsistent system | no solution |
| T14 | underdetermined system | nonunique |
| T15 | diagonal eigen fixture | 3,1 |
| T16 | defective matrix | no full eigenbasis |
| T17 | rotation | complex eigenpair status |
| T18 | SVD reconstruction | tolerance-bounded residual |
| T19 | rank-one reconstruction fixture | Frobenius error 1 |
| T20 | PCA constant data | explained variance ratio undefined |
| T21 | central difference x² | ≈6 at x=3 |
| T22 | abs(x) at zero | no unique derivative |
| T23 | gradient fixture L08 | (2,12) |
| T24 | saddle Hessian | indefinite |
| T25 | chain rule L09 | dz/dx=64,dz/dy=32 |
| T26 | shared-node gradient | contributions sum |
| T27 | cyclic DAG | rejected |
| T28 | probability union | 0.7 |
| T29 | conditioning on zero | undefined |
| T30 | Bayes fixture | ≈0.1538461538 |
| T31 | posterior normalization | sums to 1 |
| T32 | die expectation | 3.5 |
| T33 | die variance | 35/12 |
| T34 | sample variance n=1 | undefined |
| T35 | binomial fixture | [0.25,0.5,0.25] |
| T36 | invalid distribution σ | rejected |
| T37 | seeded samples | identical trace for same seed |
| T38 | known-sigma confidence interval | [9.608,10.392] approx |
| T39 | fair binary entropy | 1 bit |
| T40 | deterministic entropy | 0 |
| T41 | KL identical distributions | 0 |
| T42 | KL support mismatch | tagged +infinity |
| T43 | gradient descent first step | w=0.6, loss=5.76 |
| T44 | quadratic η=1 | oscillation, not convergence |
| T45 | cancellation | no stale output |
| T46 | stable softmax large logits | sums to 1; finite |
| T47 | naive overflow | explicit overflow status |
| T48 | softmax shift invariance | approximate equal |
| T49 | L1/L2 fixture | 2 and sqrt(2) |
| T50 | Mahalanobis fixture | sqrt(2) |
| T51 | invalid covariance | explicit error |
| T52 | import invalid schema | no state mutation |
| T53 | malicious Markdown | sanitized |
| T54 | missing lesson ID | actionable not found |
| T55 | prerequisite cycle | manifest build fails |
| T56 | scrub backward | exact previous trace state |
| T57 | reduced motion | no nonessential transition |
| T58 | offline note | available after configured caching |
| T59 | mobile 320 px | no page overflow |
| T60 | disabled video | reading still usable |
- Implement Vitest unit tests first; integration and Playwright tests after routes exist.
- Property tests: orthogonality, shape algebra, probability normalization, nonnegative norms, monotonic CDF, stable-softmax invariance, reconstruction residual.
- For stochastic tests compare seeded repeatability and broad statistically justified tolerance, not exact unseeded values.
- Verify code in published notes independently against fixture outputs; distinguish code test from frontend test.
- Report each quality gate PASS, FAIL or NOT TESTED with actual commands and evidence.

## 16 — Image/reference regeneration prompt
Use this as a design reference, not as scientific source data:
> Create a realistic 16:9 desktop screenshot concept for OpenLab AI Academy — AI-01 Mathematics for AI. Dark navy scientific instrument theme, crisp 4–8 px corners, restrained blue accents, 64 px header, 240 px chapter navigation, readable central lesson and compact right inspector. Selected chapter Vector Geometry. Show a correctly labelled dot-product equation, two editable vector arrows on a Cartesian grid, dashed projection, angle, numerical results and a concise Python snippet. Include Theory, Experiment, Practice and Resources tabs; keep the notes prominent and avoid decorative clutter. No fabricated citations, logos of third-party courses, or claims that the screenshot is functional. Make a separate light-theme or mobile variant if requested; mobile is single-column with notes first and collapsible controls. All displayed numbers in the image are illustrative until checked.
- For optimization variant show actual concept of a contour map and descent path, iteration table and learning rate; do not depict a random curve as proven convergence.
- For tensors variant show shapes, axes and broadcasting alignment, not unreadable random symbols.
- For probability variant show a labelled tree with conditional branches and posterior; use valid example data from a reviewed fixture.

## 17 — Coding agent execution order and release checklist
1. Read current code and report file ownership and conflicts. Do not silently upgrade package versions.
2. Implement track manifest and reuse Academy shell; add planned vs draft vs reviewed states.
3. Integrate the three sample notes, existing gradient descent example and source index, maintaining canonical IDs and avoiding duplicate lesson registration.
4. Implement vector geometry, linear maps and Bayes pilot labs with pure engines and fixture tests.
5. Implement note reading, search, formula index and local annotations; validate export.
6. Add remaining chapters as original notes with reviewed numerical examples; gate published status.
7. Add labs incrementally per chapter; prioritize tensors, gradients, autodiff and numerical stability for ML/DL integration.
8. Add practice and prerequisite graph; optional videos only after metadata verified.
9. Run unit, integration, accessibility and responsive tests; test static hosting and offline behavior.
10. Return changed file list, actual test output, unresolved scientific issues and next smallest milestone.
- [ ] Original content for 18 chapters, all required sections present or explicitly not applicable.
- [ ] Reviewed math, checked sources and verified examples for each published chapter.
- [ ] Real computations, valid traces and explicit error handling for each released lab.
- [ ] Reader, labs and exports work without paid services.
- [ ] Local annotation storage and migration tested.
- [ ] Accessibility and performance checks measured on representative devices.
- [ ] No placeholder links, fake metrics or unverified video metadata in released UI.
- [ ] Known limitations and deferred functionality listed in release notes.

## 18 — Current authored sample notes
- [[../Examples/Vector-Geometry]] — L02; original draft with deterministic Python fixture.
- [[../Examples/Linear-Transformations]] — L03; original draft with deterministic Python fixture.
- [[../Examples/Bayes-Theorem]] — L11; original draft with deterministic Python fixture.
- [[../Examples/Gradient-Descent]] — earlier L16 example; preserved without modification.
- The remaining 14 chapters are not yet authored as full learning notes; all 18 chapter specifications exist.
- Sample fixtures were checked using Python in this documentation turn; no independent human technical review or frontend implementation was performed.
- Next track: AI-03 Machine Learning, unless the user chooses deeper lesson authoring first.

