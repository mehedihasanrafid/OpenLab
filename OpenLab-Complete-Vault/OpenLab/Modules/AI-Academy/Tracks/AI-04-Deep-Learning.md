# AI-04 — Deep Learning Academy

**Parent:** [[../../OL-11-Machine-Learning]]
**Status:** Detailed implementation proposal; lesson examples are original drafts, not an implemented application.
**Prerequisites:** AI-01 linear algebra, calculus and optimization; AI-03 loss functions and validation.
**Related:** AI-05 NLP, AI-06 CV, AI-07 LLMs, AI-11 MLOps.

## 1. Coding agent execution contract
- Read the parent Academy master, platform architecture, shared design system, and lesson template before modifying code.
- Inspect existing dependencies and conventions; do not overwrite unrelated modules or install packages without justification.
- Preserve all 20 stable lesson IDs and link routes through the Academy registry; update links rather than duplicate topics.
- Notes are the primary deliverable; every experiment must be usable from its corresponding note.
- Build original explanations at intuition, mathematical and engineering levels, with equations and worked examples.
- Do not fabricate metrics, datasets, papers, benchmark claims, pretrained weights or scientific output.
- Distinguish real execution, manually overridden values, precomputed traces and explanatory diagrams.
- Build the initial release as a static, browser-only application; no credentials, cloud execution or compulsory account.
- Keep computation independent of React; no training in rendering functions or synchronous heavy loops on the UI thread.
- Use TypeScript reference engines for small deterministic examples; optional TensorFlow.js for larger toy training.
- Provide downloadable Python examples for external execution; optional Pyodide only for verified compatible packages.
- No claim that PyTorch GPU training runs in browser; native PyTorch examples are external unless demonstrated otherwise.
- Do not fetch videos, model weights or third-party scripts until the user requests the corresponding capability.
- End every implementation stage with exact files changed, tests run, unresolved issues and PASS/FAIL/NOT TESTED status.

## 2. Release plan
- P0: lesson reader, routing, note schema, progress, bookmarks, math rendering, sources, basic numerical primitives.
- P1: L01–L06 notes and deterministic neuron, activation, forward, loss and backprop labs.
- P2: L07–L11 notes and small model trainer with optimizer, initialization and regularization controls.
- P3: L12–L16 notes and convolution, residual, recurrent and gated sequence labs.
- P4: L17–L20 attention, transformer, autoencoder and diagnostics labs; model exports.
- P5: optional pretrained demonstrations, broader research examples and accessibility/performance remediation.
- Do not display a stage as released until its notes, sources and executable tests pass; hide unfinished controls.
- The exact implementation order within a stage may adapt to existing shared Academy capabilities.

## 3. Curriculum registry (preserved original IDs)

| Lesson ID | Topic | Required note coverage | Proposed interactive learning aid |
|---|---|---|---|
| AI-04-L01 | Perceptron and neurons | Weighted sum, bias, activation | Editable neuron calculator |
| AI-04-L02 | Multilayer networks | Dense layers, shape, parameter count | Build small network and inspect tensors |
| AI-04-L03 | Activation functions | Sigmoid, tanh, ReLU, GELU, softmax | Compare functions and derivatives |
| AI-04-L04 | Forward propagation | Layer outputs, logits, prediction | Step through a tiny deterministic network |
| AI-04-L05 | Loss functions | MSE, BCE, categorical CE | Compute loss for supplied predictions |
| AI-04-L06 | Backpropagation | Chain rule, local gradients, accumulation | Scalar graph with reverse pass |
| AI-04-L07 | Optimizers | SGD, momentum, RMSProp, Adam | Compare seeded 2D optimization paths |
| AI-04-L08 | Initialization | Variance propagation, Xavier, He | Activation histograms across layers |
| AI-04-L09 | Training loops | Batch, epoch, shuffle, validation, checkpoints | Small browser-trained MLP |
| AI-04-L10 | Regularization | Dropout, weight decay, early stopping | Train/validation curves and eval mode |
| AI-04-L11 | Normalization | Batch norm, layer norm, train/eval distinction | Inspect small tensor statistics |
| AI-04-L12 | Convolutional networks | Kernels, padding, stride, channels | Sliding kernel and feature maps |
| AI-04-L13 | Pooling and receptive fields | Max/average pooling, receptive field growth | Highlight contributing pixels |
| AI-04-L14 | Residual networks | Skip connections, identity, gradient paths | Residual block computation trace |
| AI-04-L15 | Recurrent networks | Hidden states, BPTT, vanishing gradients | Unroll small sequence network |
| AI-04-L16 | LSTM and GRU | Gates, memory, state update | Interactive gate values |
| AI-04-L17 | Attention foundations | Q/K/V, scaled dot products, masks | Attention matrix and weighted sum |
| AI-04-L18 | Transformers | Multihead attention, residuals, normalization, FFN | Trace a tiny labelled block |
| AI-04-L19 | Autoencoders | Bottleneck, reconstruction, representation | Train tiny autoencoder on toy vectors |
| AI-04-L20 | Training diagnostics | Gradient norms, NaN, imbalance, data leakage | Troubleshooting experiment gallery |

## 4. Per-lesson requirements

### AI-04-L01 — Perceptrons and neurons

- **Prerequisites:** AI-01 vectors and functions.
- **Learning objective:** Compute a weighted sum, distinguish score from activation, explain linear separability.
- **Mathematical contract:** z = w·x + b; a = f(z); step(z)=1 if z≥0 else 0.
- **Required note:** derive the stated relationship with tensor shapes and explain each symbol; include a diagram of the operation.
- **Worked example:** x=[2,-1], w=[0.5,1], b=0.25; sigmoid and ReLU toggles.
- **Known-answer fixture:** z=0.25, ReLU=0.25, sigmoid≈0.5621765.
- **Laboratory ID:** `AI-04-L01-LAB` (stable; link to canonical lesson).
- **Controls:** Edit each input, weight, bias and activation; threshold convention visible.
- **Execution trace:** Multiply each term, sum, add bias, apply activation.
- **Visualization:** Label arrows with products; show signed contribution bars and threshold line.
- **Computation engine:** Pure Float64 scalar functions.
- **Limitations and debugging:** A single threshold neuron cannot solve XOR; do not call output a probability without a probabilistic model.
- **Practice and interview:** Compute AND with w=[1,1], b=-1.5; show XOR nonseparability.
- **Export:** include AI-04-L01, input configuration, trace semantics, numerical outputs and source/model assumptions; never export hidden personal data.
- **Validation:** assert the known-answer fixture against the independent Python or mathematical reference; use documented tolerances for rounded results.
- **Accessibility:** provide text/table state equivalent to the diagram, keyboard-accessible controls, explicit labels and reduced-motion step mode.
- **Publication gate:** note reviewed, actual engine implemented, fixture passed, error handling tested, sources recorded; mark each missing condition.

### AI-04-L02 — Multilayer networks

- **Prerequisites:** L01; AI-01 matrix operations.
- **Learning objective:** Calculate tensor shapes and parameter counts; compose affine and nonlinear layers.
- **Mathematical contract:** Z=XWᵀ+b, W:[out,in]; parameters=(in+1)out.
- **Required note:** derive the stated relationship with tensor shapes and explain each symbol; include a diagram of the operation.
- **Worked example:** Batch 2, architecture 2→3→1, explicit weights and biases.
- **Known-answer fixture:** 2→3→1 has 13 trainable parameters; outputs shape [2,1].
- **Laboratory ID:** `AI-04-L02-LAB` (stable; link to canonical lesson).
- **Controls:** Add/remove dense layers, choose width and activation, edit batch rows.
- **Execution trace:** Validate dimensions; allocate tensor; multiply, broadcast bias and activate.
- **Visualization:** Node graph plus tensor table; layer cards with trainable counts.
- **Computation engine:** Typed arrays and dense kernel.
- **Limitations and debugging:** Stacked affine layers without nonlinearities remain affine; shape errors must block run.
- **Practice and interview:** Count parameters of 4→8→3 (67); derive equivalent two affine layers.
- **Export:** include AI-04-L02, input configuration, trace semantics, numerical outputs and source/model assumptions; never export hidden personal data.
- **Validation:** assert the known-answer fixture against the independent Python or mathematical reference; use documented tolerances for rounded results.
- **Accessibility:** provide text/table state equivalent to the diagram, keyboard-accessible controls, explicit labels and reduced-motion step mode.
- **Publication gate:** note reviewed, actual engine implemented, fixture passed, error handling tested, sources recorded; mark each missing condition.

### AI-04-L03 — Activation functions

- **Prerequisites:** L01; AI-01 calculus.
- **Learning objective:** Explain nonlinearities, saturation and derivative conventions.
- **Mathematical contract:** sigmoid=1/(1+exp(-x)); tanh; ReLU=max(0,x); GELU=xΦ(x); softmax(z)i=exp(zi-m)/Σexp(zj-m).
- **Required note:** derive the stated relationship with tensor shapes and explain each symbol; include a diagram of the operation.
- **Worked example:** x=0; sample domain [-8,8]; logits [1000,1001].
- **Known-answer fixture:** sigmoid(0)=0.5; derivative=0.25; softmax≈[0.2689414,0.7310586].
- **Laboratory ID:** `AI-04-L03-LAB` (stable; link to canonical lesson).
- **Controls:** Select function, compare derivative, adjust x and leak slope; choose softmax axis.
- **Execution trace:** Compute scalar outputs and derivatives; stable softmax reduction.
- **Visualization:** Linked function and derivative plots; probability bar chart for softmax.
- **Computation engine:** Stable exp branches and derivative helpers.
- **Limitations and debugging:** ReLU nondifferentiable at zero: declare chosen convention; softmax is vector-valued; saturation is not universal.
- **Practice and interview:** Compare sigmoid derivatives at 0 and 8; explain softmax shift invariance.
- **Export:** include AI-04-L03, input configuration, trace semantics, numerical outputs and source/model assumptions; never export hidden personal data.
- **Validation:** assert the known-answer fixture against the independent Python or mathematical reference; use documented tolerances for rounded results.
- **Accessibility:** provide text/table state equivalent to the diagram, keyboard-accessible controls, explicit labels and reduced-motion step mode.
- **Publication gate:** note reviewed, actual engine implemented, fixture passed, error handling tested, sources recorded; mark each missing condition.

### AI-04-L04 — Forward propagation

- **Prerequisites:** L02,L03.
- **Learning objective:** Trace deterministic predictions with explicit shapes and intermediate values.
- **Mathematical contract:** h=ReLU(W1x+b1); y=W2h+b2.
- **Required note:** derive the stated relationship with tensor shapes and explain each symbol; include a diagram of the operation.
- **Worked example:** x=[1,2], W1=[[1,0],[-1,1]], b1=[0,0], W2=[[2,-1]], b2=[0.5].
- **Known-answer fixture:** h=[1,1], y=1.5.
- **Laboratory ID:** `AI-04-L04-LAB` (stable; link to canonical lesson).
- **Controls:** Edit tensors, use named presets, single-step each layer.
- **Execution trace:** Input → products → preactivation → activation → output.
- **Visualization:** Synchronize node labels and matrix cells; show logits separate from probabilities.
- **Computation engine:** Deterministic dense forward engine.
- **Limitations and debugging:** Do not apply softmax twice; batch and feature axes must be explicit.
- **Practice and interview:** Recompute with x=[2,1]; predict which hidden neuron is inactive.
- **Export:** include AI-04-L04, input configuration, trace semantics, numerical outputs and source/model assumptions; never export hidden personal data.
- **Validation:** assert the known-answer fixture against the independent Python or mathematical reference; use documented tolerances for rounded results.
- **Accessibility:** provide text/table state equivalent to the diagram, keyboard-accessible controls, explicit labels and reduced-motion step mode.
- **Publication gate:** note reviewed, actual engine implemented, fixture passed, error handling tested, sources recorded; mark each missing condition.

### AI-04-L05 — Loss functions

- **Prerequisites:** L03,L04; AI-03 regression/classification.
- **Learning objective:** Select a loss appropriate to output type and derive simple gradients.
- **Mathematical contract:** MSE=mean((yhat-y)²); BCE logits=max(z,0)-zy+log1p(exp(-abs(z))); CE=logsumexp(z)-z_target.
- **Required note:** derive the stated relationship with tensor shapes and explain each symbol; include a diagram of the operation.
- **Worked example:** Predictions [2,4], targets [1,5]; binary z=0,y=1.
- **Known-answer fixture:** MSE=1; BCE=ln(2); multiclass equal 3 logits CE=ln(3).
- **Laboratory ID:** `AI-04-L05-LAB` (stable; link to canonical lesson).
- **Controls:** Choose target, reduction, logits or probabilities, edit predictions.
- **Execution trace:** Compute per-sample loss then reduction; show local derivatives.
- **Visualization:** Prediction error bars, logit curve, categorical probability table.
- **Computation engine:** Stable scalar losses and reductions.
- **Limitations and debugging:** Avoid log(0), wrong label encoding and double softmax; mean vs sum differs.
- **Practice and interview:** Compute BCE at z=2 for labels 0 and 1; compare MSE gradient scaling.
- **Export:** include AI-04-L05, input configuration, trace semantics, numerical outputs and source/model assumptions; never export hidden personal data.
- **Validation:** assert the known-answer fixture against the independent Python or mathematical reference; use documented tolerances for rounded results.
- **Accessibility:** provide text/table state equivalent to the diagram, keyboard-accessible controls, explicit labels and reduced-motion step mode.
- **Publication gate:** note reviewed, actual engine implemented, fixture passed, error handling tested, sources recorded; mark each missing condition.

### AI-04-L06 — Backpropagation

- **Prerequisites:** L04,L05; AI-01 chain rule.
- **Learning objective:** Use reverse-mode chain rule; accumulate shared paths; verify gradients.
- **Mathematical contract:** For L=(wx+b-y)²/2: dL/dw=(wx+b-y)x; dL/db=wx+b-y.
- **Required note:** derive the stated relationship with tensor shapes and explain each symbol; include a diagram of the operation.
- **Worked example:** x=2,w=3,b=1,y=5, learning rate=0.1.
- **Known-answer fixture:** Prediction 7; L=2; dw=4, db=2; updated w=2.6,b=0.8; new loss=0.5.
- **Laboratory ID:** `AI-04-L06-LAB` (stable; link to canonical lesson).
- **Controls:** Change inputs, target, weights and rate; step forward/reverse/update separately.
- **Execution trace:** Topological forward values, reverse adjoints, accumulate contributions, then update.
- **Visualization:** DAG with local derivatives, edge arrows and accumulated gradient labels.
- **Computation engine:** Scalar DAG reverse-mode engine and central difference checker.
- **Limitations and debugging:** Never update a parameter while still computing gradients for the same backward pass; gradients can accumulate across steps.
- **Practice and interview:** Differentiate x²+x at x=3; finite differences away from nondifferentiable points.
- **Export:** include AI-04-L06, input configuration, trace semantics, numerical outputs and source/model assumptions; never export hidden personal data.
- **Validation:** assert the known-answer fixture against the independent Python or mathematical reference; use documented tolerances for rounded results.
- **Accessibility:** provide text/table state equivalent to the diagram, keyboard-accessible controls, explicit labels and reduced-motion step mode.
- **Publication gate:** note reviewed, actual engine implemented, fixture passed, error handling tested, sources recorded; mark each missing condition.

### AI-04-L07 — Optimizers

- **Prerequisites:** L06; AI-01 optimization.
- **Learning objective:** Distinguish gradients from updates and compare optimizer state.
- **Mathematical contract:** SGD θ←θ−ηg; momentum v←βv+g; Adam bias-corrected m,v with ε.
- **Required note:** derive the stated relationship with tensor shapes and explain each symbol; include a diagram of the operation.
- **Worked example:** f(x,y)=x²+5y²; start [2,1], η=0.1; SGD first.
- **Known-answer fixture:** SGD g=[4,10], next=[1.6,0], loss=2.56.
- **Laboratory ID:** `AI-04-L07-LAB` (stable; link to canonical lesson).
- **Controls:** Edit starting point, rate, β1/β2, ε; align initial states.
- **Execution trace:** Compute gradient, moment states, bias correction, parameter update.
- **Visualization:** Contour trajectories, per-step loss and update norm.
- **Computation engine:** Pure seeded optimizer state reducers.
- **Limitations and debugging:** Adam is not always superior; compare step counts and objective, not animation time.
- **Practice and interview:** Find divergence rate for 1D f(x)=5x²; contrast momentum conventions.
- **Export:** include AI-04-L07, input configuration, trace semantics, numerical outputs and source/model assumptions; never export hidden personal data.
- **Validation:** assert the known-answer fixture against the independent Python or mathematical reference; use documented tolerances for rounded results.
- **Accessibility:** provide text/table state equivalent to the diagram, keyboard-accessible controls, explicit labels and reduced-motion step mode.
- **Publication gate:** note reviewed, actual engine implemented, fixture passed, error handling tested, sources recorded; mark each missing condition.

### AI-04-L08 — Initialization

- **Prerequisites:** L02,L03.
- **Learning objective:** Measure forward activation scale and motivate variance-aware initialization.
- **Mathematical contract:** Glorot normal variance=2/(fan_in+fan_out); He normal variance=2/fan_in.
- **Required note:** derive the stated relationship with tensor shapes and explain each symbol; include a diagram of the operation.
- **Worked example:** fan_in=16, fan_out=32; seeded normal generator.
- **Known-answer fixture:** Glorot variance=1/24; He=1/8; zero bias.
- **Laboratory ID:** `AI-04-L08-LAB` (stable; link to canonical lesson).
- **Controls:** Width/depth, distribution, seed and activation selectors.
- **Execution trace:** Sample weights, forward batches, collect variance and dead-unit fraction.
- **Visualization:** Layer-by-layer activation histograms and log-scale variance chart.
- **Computation engine:** Seeded PRNG and stats; optional worker.
- **Limitations and debugging:** Finite-sample variance is not exactly theoretical; assumptions about independence and activations matter.
- **Practice and interview:** Compare deep ReLU network under 0.01 vs He scale; explain symmetry breaking.
- **Export:** include AI-04-L08, input configuration, trace semantics, numerical outputs and source/model assumptions; never export hidden personal data.
- **Validation:** assert the known-answer fixture against the independent Python or mathematical reference; use documented tolerances for rounded results.
- **Accessibility:** provide text/table state equivalent to the diagram, keyboard-accessible controls, explicit labels and reduced-motion step mode.
- **Publication gate:** note reviewed, actual engine implemented, fixture passed, error handling tested, sources recorded; mark each missing condition.

### AI-04-L09 — Training loops

- **Prerequisites:** L06,L07,L08; AI-03 validation.
- **Learning objective:** Explain epochs, mini-batches, shuffling and separation of train/eval.
- **Mathematical contract:** One update per batch; steps/epoch=ceil(N/B) if drop_last=false.
- **Required note:** derive the stated relationship with tensor shapes and explain each symbol; include a diagram of the operation.
- **Worked example:** N=10,B=4, epochs=3, fixed seed.
- **Known-answer fixture:** Batches sizes 4,4,2; 9 updates overall.
- **Laboratory ID:** `AI-04-L09-LAB` (stable; link to canonical lesson).
- **Controls:** Dataset preset, architecture, seed, batch size, epochs, pause/cancel.
- **Execution trace:** Shuffle train indices, forward, loss, backward, update, evaluate fixed validation.
- **Visualization:** Batch timeline, real metric curves, epoch and step counters.
- **Computation engine:** Small JS MLP; optional lazy TF.js runtime.
- **Limitations and debugging:** Do not use validation to fit scaler; no test feedback during selection; dropout eval off.
- **Practice and interview:** Trace 11 examples with batch 5; explain gradient accumulation semantics.
- **Export:** include AI-04-L09, input configuration, trace semantics, numerical outputs and source/model assumptions; never export hidden personal data.
- **Validation:** assert the known-answer fixture against the independent Python or mathematical reference; use documented tolerances for rounded results.
- **Accessibility:** provide text/table state equivalent to the diagram, keyboard-accessible controls, explicit labels and reduced-motion step mode.
- **Publication gate:** note reviewed, actual engine implemented, fixture passed, error handling tested, sources recorded; mark each missing condition.

### AI-04-L10 — Regularization

- **Prerequisites:** L09.
- **Learning objective:** Compare dropout, explicit L2 penalty, decoupled weight decay and early stopping.
- **Mathematical contract:** Inverted dropout a'=a·m/(1-p); L2 λ‖w‖²/2; decoupled decay θ←(1−ηλ)θ.
- **Required note:** derive the stated relationship with tensor shapes and explain each symbol; include a diagram of the operation.
- **Worked example:** a=[2,4], p=.5, mask=[1,0]; w=[3,4], λ=.2.
- **Known-answer fixture:** Train dropout=[4,0]; eval=[2,4]; L2=2.5.
- **Laboratory ID:** `AI-04-L10-LAB` (stable; link to canonical lesson).
- **Controls:** Edit mask, p, penalty, patience and seed; select optimizer.
- **Execution trace:** Apply mask or penalty, record train/eval states and checkpoint selection.
- **Visualization:** Mask overlays, weights and train/validation learning curves.
- **Computation engine:** Seeded masks and tiny model trainer.
- **Limitations and debugging:** p=1 invalid; distinguish AdamW from L2 with adaptive optimizers; don't use test for early stopping.
- **Practice and interview:** Explain why eval dropout is identity under inverted scaling.
- **Export:** include AI-04-L10, input configuration, trace semantics, numerical outputs and source/model assumptions; never export hidden personal data.
- **Validation:** assert the known-answer fixture against the independent Python or mathematical reference; use documented tolerances for rounded results.
- **Accessibility:** provide text/table state equivalent to the diagram, keyboard-accessible controls, explicit labels and reduced-motion step mode.
- **Publication gate:** note reviewed, actual engine implemented, fixture passed, error handling tested, sources recorded; mark each missing condition.

### AI-04-L11 — Normalization

- **Prerequisites:** L02,L09; AI-01 statistics.
- **Learning objective:** Compute batch and layer statistics and explain train/eval behavior.
- **Mathematical contract:** xhat=(x−μ)/sqrt(σ²+ε); y=γxhat+β.
- **Required note:** derive the stated relationship with tensor shapes and explain each symbol; include a diagram of the operation.
- **Worked example:** x=[[1,3],[5,7]], axes explicit, γ=1,β=0.
- **Known-answer fixture:** Layer means [2,6], population variances [1,1]; batch feature means [3,5], variances [4,4].
- **Laboratory ID:** `AI-04-L11-LAB` (stable; link to canonical lesson).
- **Controls:** Select axes, ε>0, γ, β, training/eval and running stats.
- **Execution trace:** Reduce means/variances; normalize; affine transform; optional running update.
- **Visualization:** Heatmaps with reduction axis highlights and per-row/feature tables.
- **Computation engine:** Float64 reductions with explicit axes.
- **Limitations and debugging:** Framework running variance conventions differ; epsilon inside sqrt; zero variance supported.
- **Practice and interview:** Compare batch size one and layer norm; compute normalized values.
- **Export:** include AI-04-L11, input configuration, trace semantics, numerical outputs and source/model assumptions; never export hidden personal data.
- **Validation:** assert the known-answer fixture against the independent Python or mathematical reference; use documented tolerances for rounded results.
- **Accessibility:** provide text/table state equivalent to the diagram, keyboard-accessible controls, explicit labels and reduced-motion step mode.
- **Publication gate:** note reviewed, actual engine implemented, fixture passed, error handling tested, sources recorded; mark each missing condition.

### AI-04-L12 — Convolutional networks

- **Prerequisites:** L02,L03.
- **Learning objective:** Compute cross-correlation output shape and receptive patch products.
- **Mathematical contract:** Hout=floor((H+2P−D(K−1)−1)/S)+1; sum over input channels and kernel cells.
- **Required note:** derive the stated relationship with tensor shapes and explain each symbol; include a diagram of the operation.
- **Worked example:** Input [[1,2,3],[4,5,6],[7,8,9]], kernel [[1,0],[0,-1]], valid stride1.
- **Known-answer fixture:** Output=[[-4,-4],[-4,-4]]; shape 2×2.
- **Laboratory ID:** `AI-04-L12-LAB` (stable; link to canonical lesson).
- **Controls:** Edit pixels, kernel, channels, padding, stride, dilation; bounds checked.
- **Execution trace:** Slide window, multiply, accumulate, add bias, activate.
- **Visualization:** Source patch, kernel grid and output cell synchronized; channel selector.
- **Computation engine:** Reference loops, optional typed-array fast path.
- **Limitations and debugging:** CNN libraries typically implement cross-correlation, not flipped mathematical convolution; specify padding policy.
- **Practice and interview:** Compute parameter count of 3→16, 3×3 with bias (448).
- **Export:** include AI-04-L12, input configuration, trace semantics, numerical outputs and source/model assumptions; never export hidden personal data.
- **Validation:** assert the known-answer fixture against the independent Python or mathematical reference; use documented tolerances for rounded results.
- **Accessibility:** provide text/table state equivalent to the diagram, keyboard-accessible controls, explicit labels and reduced-motion step mode.
- **Publication gate:** note reviewed, actual engine implemented, fixture passed, error handling tested, sources recorded; mark each missing condition.

### AI-04-L13 — Pooling and receptive fields

- **Prerequisites:** L12.
- **Learning objective:** Compute pooling outputs and trace receptive fields through layers.
- **Mathematical contract:** j_l=j_prev·s_l; r_l=r_prev+(k_l−1)d_l j_prev; start j=r=1.
- **Required note:** derive the stated relationship with tensor shapes and explain each symbol; include a diagram of the operation.
- **Worked example:** 2×2 max pool stride2 over [[1,2],[3,4]]; two 3×3 stride1 convs.
- **Known-answer fixture:** Max=4; avg=2.5; receptive field width=5.
- **Laboratory ID:** `AI-04-L13-LAB` (stable; link to canonical lesson).
- **Controls:** Pooling type, window, stride, padding, layer stack.
- **Execution trace:** Visit each patch, reduce, record argmax and coordinate mapping.
- **Visualization:** Patch highlight and source-pixel overlay; graph of receptive-field growth.
- **Computation engine:** Pooling and coordinate-propagation helpers.
- **Limitations and debugging:** Tie-breaking must be declared; average padding denominator policy explicit; theoretical vs effective field distinct.
- **Practice and interview:** Compute receptive field for 3×3 stride2 then 3×3 stride1 (7).
- **Export:** include AI-04-L13, input configuration, trace semantics, numerical outputs and source/model assumptions; never export hidden personal data.
- **Validation:** assert the known-answer fixture against the independent Python or mathematical reference; use documented tolerances for rounded results.
- **Accessibility:** provide text/table state equivalent to the diagram, keyboard-accessible controls, explicit labels and reduced-motion step mode.
- **Publication gate:** note reviewed, actual engine implemented, fixture passed, error handling tested, sources recorded; mark each missing condition.

### AI-04-L14 — Residual networks

- **Prerequisites:** L06,L12.
- **Learning objective:** Explain residual addition and gradient paths; validate compatible shapes.
- **Mathematical contract:** y=x+F(x); dy/dx=I+J_F(x).
- **Required note:** derive the stated relationship with tensor shapes and explain each symbol; include a diagram of the operation.
- **Worked example:** Scalar F(x)=2x, x=3.
- **Known-answer fixture:** y=9; derivative=3.
- **Laboratory ID:** `AI-04-L14-LAB` (stable; link to canonical lesson).
- **Controls:** Toggle skip, edit F parameters, choose projection for shape mismatch.
- **Execution trace:** Branch forward, align shapes, sum; reverse both branches.
- **Visualization:** Parallel routes and gradient contribution table.
- **Computation engine:** DAG reuse and tensor addition.
- **Limitations and debugging:** Residual connections do not guarantee absence of vanishing gradients; incompatible shapes require explicit projection.
- **Practice and interview:** For F(x)=-x compute derivative; compare identity-only case.
- **Export:** include AI-04-L14, input configuration, trace semantics, numerical outputs and source/model assumptions; never export hidden personal data.
- **Validation:** assert the known-answer fixture against the independent Python or mathematical reference; use documented tolerances for rounded results.
- **Accessibility:** provide text/table state equivalent to the diagram, keyboard-accessible controls, explicit labels and reduced-motion step mode.
- **Publication gate:** note reviewed, actual engine implemented, fixture passed, error handling tested, sources recorded; mark each missing condition.

### AI-04-L15 — Recurrent networks

- **Prerequisites:** L04,L06.
- **Learning objective:** Trace recurrent state and gradient dependence across time.
- **Mathematical contract:** h_t=tanh(Wx_t+Uh_(t−1)+b); shared parameters.
- **Required note:** derive the stated relationship with tensor shapes and explain each symbol; include a diagram of the operation.
- **Worked example:** Scalar x=[1,0], W=1,U=.5,b=0,h0=0.
- **Known-answer fixture:** h1≈.7615942; h2≈.3633995.
- **Laboratory ID:** `AI-04-L15-LAB` (stable; link to canonical lesson).
- **Controls:** Edit sequence, initial state and recurrent weight; choose truncation length.
- **Execution trace:** Unroll time, compute h_t, optional reverse BPTT trace.
- **Visualization:** Time columns, hidden state plot and shared-weight tags.
- **Computation engine:** Pure recurrent forward and bounded reverse trace.
- **Limitations and debugging:** Do not depict separate weights per timestep; truncated BPTT changes gradient.
- **Practice and interview:** Set U=0 and explain why prior inputs no longer affect h_t.
- **Export:** include AI-04-L15, input configuration, trace semantics, numerical outputs and source/model assumptions; never export hidden personal data.
- **Validation:** assert the known-answer fixture against the independent Python or mathematical reference; use documented tolerances for rounded results.
- **Accessibility:** provide text/table state equivalent to the diagram, keyboard-accessible controls, explicit labels and reduced-motion step mode.
- **Publication gate:** note reviewed, actual engine implemented, fixture passed, error handling tested, sources recorded; mark each missing condition.

### AI-04-L16 — LSTM and GRU

- **Prerequisites:** L15.
- **Learning objective:** Compute gate activations and distinguish cell and hidden state.
- **Mathematical contract:** LSTM c=f⊙cprev+i⊙g; h=o⊙tanh(c). GRU use h=(1−z)⊙n+z⊙hprev with explicit reset convention.
- **Required note:** derive the stated relationship with tensor shapes and explain each symbol; include a diagram of the operation.
- **Worked example:** LSTM f=.5,i=.5,g=.8,o=.5,cprev=1.
- **Known-answer fixture:** c=.9; h≈.3581489.
- **Laboratory ID:** `AI-04-L16-LAB` (stable; link to canonical lesson).
- **Controls:** Gate override and computed-weight modes, initial state, sequence length.
- **Execution trace:** Compute gates, candidate, cell update, hidden output; label mode.
- **Visualization:** Gate flow diagram and time-series charts.
- **Computation engine:** Scalar/short vector gates and trace.
- **Limitations and debugging:** Do not confuse GRU update conventions; override gates are illustrative, not learned predictions.
- **Practice and interview:** Find cell state when f=1,i=0 in an idealized gate-limit demo.
- **Export:** include AI-04-L16, input configuration, trace semantics, numerical outputs and source/model assumptions; never export hidden personal data.
- **Validation:** assert the known-answer fixture against the independent Python or mathematical reference; use documented tolerances for rounded results.
- **Accessibility:** provide text/table state equivalent to the diagram, keyboard-accessible controls, explicit labels and reduced-motion step mode.
- **Publication gate:** note reviewed, actual engine implemented, fixture passed, error handling tested, sources recorded; mark each missing condition.

### AI-04-L17 — Attention foundations

- **Prerequisites:** L02,L03; AI-01 matrix ops.
- **Learning objective:** Compute scaled dot-product attention, understand masks and normalization.
- **Mathematical contract:** Attention=softmax(QKᵀ/√dk+M)V; row softmax across keys.
- **Required note:** derive the stated relationship with tensor shapes and explain each symbol; include a diagram of the operation.
- **Worked example:** Q=[[1,0]], K=[[1,0],[0,1]], V=[[2,0],[0,4]], dk=2.
- **Known-answer fixture:** Weights≈[.6697615,.3302385]; output≈[1.339523,1.320954].
- **Laboratory ID:** `AI-04-L17-LAB` (stable; link to canonical lesson).
- **Controls:** Edit matrices, mask entries, dk, head selector; prevent all-masked rows or flag undefined.
- **Execution trace:** Dot products, scaling, masking, stable softmax, weighted value sum.
- **Visualization:** Aligned Q/K/V, score and weight heatmaps, output vector.
- **Computation engine:** Pure dense operations and stable masked softmax.
- **Limitations and debugging:** Attention is not automatically a faithful explanation; masks must not allow future tokens in causal mode.
- **Practice and interview:** Compute weights for equal scores; mask second key and verify output [2,0].
- **Export:** include AI-04-L17, input configuration, trace semantics, numerical outputs and source/model assumptions; never export hidden personal data.
- **Validation:** assert the known-answer fixture against the independent Python or mathematical reference; use documented tolerances for rounded results.
- **Accessibility:** provide text/table state equivalent to the diagram, keyboard-accessible controls, explicit labels and reduced-motion step mode.
- **Publication gate:** note reviewed, actual engine implemented, fixture passed, error handling tested, sources recorded; mark each missing condition.

### AI-04-L18 — Transformers

- **Prerequisites:** L11,L14,L17.
- **Learning objective:** Trace a miniature block and distinguish architecture variants.
- **Mathematical contract:** Pre-norm example u=x+MHA(LN(x)); y=u+FFN(LN(u)); heads concatenate then project.
- **Required note:** derive the stated relationship with tensor shapes and explain each symbol; include a diagram of the operation.
- **Worked example:** Sequence length 3, d_model=4, heads=2, d_ff=8; fixed weights; zero sublayers identity preset.
- **Known-answer fixture:** Identity preset y=x; attention head scores [3,3]; FFN hidden [3,8].
- **Laboratory ID:** `AI-04-L18-LAB` (stable; link to canonical lesson).
- **Controls:** Choose causal/noncausal, select head/token, toggle position and view norm order.
- **Execution trace:** Projection, split heads, attention, concat/project, residual, norm, FFN.
- **Visualization:** Layer stack, selected head heatmap, tensor shape breadcrumb.
- **Computation engine:** Compose existing engines; no pretrained model required.
- **Limitations and debugging:** Original Transformer post-norm differs from this pre-norm example; no claims of real language generation from toy weights.
- **Practice and interview:** Count projection params with/without biases; compare encoder and causal decoder.
- **Export:** include AI-04-L18, input configuration, trace semantics, numerical outputs and source/model assumptions; never export hidden personal data.
- **Validation:** assert the known-answer fixture against the independent Python or mathematical reference; use documented tolerances for rounded results.
- **Accessibility:** provide text/table state equivalent to the diagram, keyboard-accessible controls, explicit labels and reduced-motion step mode.
- **Publication gate:** note reviewed, actual engine implemented, fixture passed, error handling tested, sources recorded; mark each missing condition.

### AI-04-L19 — Autoencoders

- **Prerequisites:** L09.
- **Learning objective:** Explain bottleneck and reconstruction; distinguish representation from generation.
- **Mathematical contract:** z=f_enc(x), xhat=f_dec(z), loss=MSE(xhat,x).
- **Required note:** derive the stated relationship with tensor shapes and explain each symbol; include a diagram of the operation.
- **Worked example:** x=[1,0], identity partial encoder z=x1; decoder=[z,0].
- **Known-answer fixture:** x reconstructed exactly; x=[0,1] gives MSE=.5.
- **Laboratory ID:** `AI-04-L19-LAB` (stable; link to canonical lesson).
- **Controls:** Latent dimension, seed, noise, training budget and reconstruction sample.
- **Execution trace:** Encode, decode, compute error, optional small training.
- **Visualization:** Input/reconstruction pair, latent scatter, error map.
- **Computation engine:** Small dense trainer or optional TF.js.
- **Limitations and debugging:** Low reconstruction error is not proof of useful semantics; VAE is distinct.
- **Practice and interview:** Explain what a one-dimensional bottleneck loses on arbitrary 2D inputs.
- **Export:** include AI-04-L19, input configuration, trace semantics, numerical outputs and source/model assumptions; never export hidden personal data.
- **Validation:** assert the known-answer fixture against the independent Python or mathematical reference; use documented tolerances for rounded results.
- **Accessibility:** provide text/table state equivalent to the diagram, keyboard-accessible controls, explicit labels and reduced-motion step mode.
- **Publication gate:** note reviewed, actual engine implemented, fixture passed, error handling tested, sources recorded; mark each missing condition.

### AI-04-L20 — Training diagnostics

- **Prerequisites:** L09,L10; AI-03 validation.
- **Learning objective:** Identify divergence, leakage, overfitting, vanishing/exploding gradients and invalid data.
- **Mathematical contract:** Gradient L2 norm=sqrt(Σg²); clipping g'=g·min(1,T/‖g‖).
- **Required note:** derive the stated relationship with tensor shapes and explain each symbol; include a diagram of the operation.
- **Worked example:** g=[3,4], clip threshold=2.
- **Known-answer fixture:** Norm=5; clipped=[1.2,1.6]; new norm=2.
- **Laboratory ID:** `AI-04-L20-LAB` (stable; link to canonical lesson).
- **Controls:** Choose controlled failure case, optimizer, seed, clipping and validation strategy.
- **Execution trace:** Record event and metric, stop on nonfinite, explain candidate causes.
- **Visualization:** Loss/gradient/activation distributions; log panel, split audit.
- **Computation engine:** Metric reducers, finite guards and seeded cases.
- **Limitations and debugging:** Do not diagnose from curve alone; clipping is not a general fix; test set not for tuning.
- **Practice and interview:** Compare loss falling with val loss rising; propose controlled diagnostic experiment.
- **Export:** include AI-04-L20, input configuration, trace semantics, numerical outputs and source/model assumptions; never export hidden personal data.
- **Validation:** assert the known-answer fixture against the independent Python or mathematical reference; use documented tolerances for rounded results.
- **Accessibility:** provide text/table state equivalent to the diagram, keyboard-accessible controls, explicit labels and reduced-motion step mode.
- **Publication gate:** note reviewed, actual engine implemented, fixture passed, error handling tested, sources recorded; mark each missing condition.

## 5. Notes and content architecture
- Store each lesson in Markdown using existing AI-Lesson-Template; frontmatter includes id, trackId, slug, level, reviewState, prerequisite IDs, labIds and resourceIds.
- Support canonical cross-links between notes, with validation for orphaned references and duplicate slugs.
- The public notes are immutable at runtime; user annotations live in a separate IndexedDB record keyed by lesson ID and revision.
- Include glossary for activation, logit, parameter, gradient, tensor, batch, epoch, optimizer state, mask, head and receptive field.
- Define row-major example tensor convention; explain when framework defaults differ (NCHW versus NHWC).
- Render Markdown with a safe parser, sanitized HTML disabled by default, KaTeX for math and a code highlighter.
- Support formula copy as LaTeX, code copy and Markdown export, reading progress and text search.
- Cite sources at the relevant paragraphs; include source version/access date and license checks before bundling assets.
- Provide original diagrams, not screenshots copied from educational videos.
- Each chapter includes at least one solved numerical exercise, one code exercise, three conceptual checks and a revision summary.
- Separate public review state from user completion; reading or opening a lab is not proof of understanding.
- The six accompanying draft notes demonstrate the standard; author the remaining chapters before public release.

## 6. Routes and ownership
- `/labs/ai-academy/deep-learning` — overview and resume reading.
- `/labs/ai-academy/deep-learning/notes/:slug` — canonical note reader.
- `/labs/ai-academy/deep-learning/labs/:labId` — interactive experiment.
- `/labs/ai-academy/deep-learning/builder` — layer construction and parameter inspection.
- `/labs/ai-academy/deep-learning/training` — dataset, training and evaluation studio.
- `/labs/ai-academy/deep-learning/compare` — optimizer/model comparison.
- `/labs/ai-academy/deep-learning/diagnostics` — training failure gallery.
- `/labs/ai-academy/deep-learning/resources` — citations and video links.
- `/labs/ai-academy/deep-learning/projects` — saved experiments and prompt export.
- These route shapes are proposed; reconcile with the parent registry before implementation, preserve redirects.
- Avoid duplicate root routers and local theme providers.

## 7. UX layout specification
- Use existing OpenLab light/dark/system tokens, CSS Modules, 4–6 px control radius and 8 px panel radius.
- Desktop header height 64 px; shared platform navigation; track breadcrumb and search.
- At ≥1280 px: 224 px lesson navigation, flexible main reader, 320 px inspector where meaningful.
- Reader text max-width 76ch; mathematical displays horizontally scroll within their own region.
- Lab canvas fills available width and offers fit/reset/zoom; no clipping of critical numerical labels.
- Inspector tabs: inputs, tensors, code, metrics, explanation; only show relevant tabs.
- Below canvas: playback toolbar, event explanation, variable snapshot and reference equations.
- Provide pause, previous, next, reset, seek, speed (0.25×–4×), accessible step counter.
- Below 1024 px, collapse navigation into a drawer; inspector becomes tabs or collapsible region.
- Below 768 px, stack controls and visual output; preserve 44 px mobile touch targets.
- Light/dark color contrast targets follow shared design system; do not encode gradients or classes by color alone.
- Use positive/negative signs and magnitude legends, active-node outline, explicit masked-cell texture and labels.
- Distinguish forward activation (blue), gradients (orange), parameters (neutral), selected nodes (outline), invalid values (error text).
- All loading, invalid input, empty dataset, stopped, cancelled and completed states require meaningful status text.

## 8. Shared computation contract
```ts
type TensorShape = readonly number[];
type NumericTensor = { shape: TensorShape; values: Float64Array };
type TraceEvent = { step: number; op: string; nodeId: string; explanation: string; tensorIds: readonly string[] };
type ExperimentSpec = { id: string; lessonId: string; seed: number; engineVersion: string; config: unknown };
type RunState = 'idle' | 'running' | 'paused' | 'cancelled' | 'completed' | 'failed';
type RunResult = { runId: string; status: RunState; metrics: Record<string, number | null>; warnings: string[] };
```
- Validate positive integer dimensions, tensor size products and finite values before allocating memory.
- Explicitly check broadcasting; do not silently truncate arrays or reshape incompatible data.
- Reference math uses Float64 and stable softmax/logsumexp/sigmoid branches.
- Training backends may use Float32; compare within dtype-appropriate absolute and relative tolerance.
- NaN or infinity in parameters, loss or gradients halts training with diagnostic context, not a fake successful result.
- Trace snapshots must be immutable or reconstructed from deterministic deltas; seeking cannot mutate live training state.
- Define run IDs to ignore stale worker messages after reset/cancellation.
- Record seeded PRNG algorithm and initial parameters, not merely a seed with unknown generator.
- Backend nondeterminism must be acknowledged; do not promise cross-GPU exact reproduction.
- Dispose model, optimizer and temporary tensors; confirm memory cleanup after repeated runs.

## 9. Neural network builder
- Support input, dense, activation, dropout, flatten, small convolution, pooling and residual blocks in staged releases.
- Initially restrict to sequential dense networks and validated shape-preserving layers; DAG editor later.
- Display trainable versus nontrainable parameter counts; biases included only when enabled.
- Editing architecture invalidates old weights, traces and optimizer state; offer explicit reset.
- Presets: XOR classification, small regression, two-class 2D points and reconstruction.
- Class probabilities require compatible output activation/loss; warn on mismatched logits configuration.
- The graph is not a physical neural circuit or a biological simulation.
- Export model architecture as a validated JSON schema and educational Python skeleton; do not claim interchange compatibility until tested.

## 10. Training and evaluation studio
- Separate train, validation and held-out test data; preserve grouping/time rules from AI-03 when applicable.
- Fit preprocessing only to training partition; apply frozen transformations elsewhere.
- Default toy dataset synthetic and labelled; show seed, sample count, target definitions, split and class counts.
- Display true per-batch loss and per-epoch validation; weight epoch aggregation by sample count where appropriate.
- Preserve optimizer state, step index and exact checkpoint semantics when supporting resume.
- Early stopping selects checkpoints using validation only; show final test result after selection.
- Compare matched architectures and splits using the same initialization and step budget where feasible.
- For classification, report confusion matrix and per-class metrics; for regression, RMSE/MAE and residual plot.
- Distinguish training/evaluation mode for dropout and batch normalization.
- Allow stop and reset; user cancellation does not imply completed training.
- Import bounded CSV/JSON locally; reject inconsistent shapes, excessive dimensions and nonfinite values.
- No external model execution or uploads without an explicit future feature and permission.

## 11. Visualization and animation engine
- Use SVG for small graphs and matrices, Canvas for dense heatmaps and optional WebGL only for justified cases.
- All animation steps must be generated from actual execution events, not fixed canned output for edited inputs.
- Forward and reverse views share exact node IDs; edge gradients display contribution versus accumulated value distinctly.
- Color legend identifies sign and magnitude; attention heatmaps show row normalization and mask values.
- Animated tensor flow pauses at each major operation; user can inspect operands and result.
- Training curves use real timestamps/step counts; decimated points preserve extrema and disclose aggregation.
- Provide accessible tabular fallback for networks, heatmaps, metrics and sequence timelines.
- When a diagram is simplified (e.g. abstract transformer block), explicitly mark it as such.
- Seek uses checkpoint plus replay; large traces capped and optionally summarized without losing final result.
- Reduced-motion mode uses discrete steps without tweening; pause animation when hidden.

## 12. Performance and runtime boundaries
- Target integrated graphics and 8 GB RAM; initial lesson reader must not load ML runtimes or weights.
- Proposed initial limits: dense width ≤32, depth ≤6, batch ≤128, training samples ≤2048, max epochs ≤200.
- Reference attention sequence ≤32, embedding dimension ≤32, head count dividing model dimension.
- Reference convolution image ≤32×32, channels ≤8, kernel ≤7×7; reject invalid output dimensions.
- Limits are teaching defaults, not measured capacity; adjust after profiling with explicit user warning.
- Worker performs large trace generation and bounded training; fallback chunked execution yields to UI.
- Cap trace memory (initial 32 MB budget); show truncated state and allow export only for available trace.
- Target responsive input under 100 ms for small labs; measure on actual device, report NOT TESTED until verified.
- Optional TensorFlow.js CPU/WebGL/WebGPU support must be feature-detected; no mandatory GPU.
- Release WebGL context and tensor memory when closing lab; handle context loss with fallback.

## 13. File structure (feature-owned proposal)
```text
features/ai-academy/deep-learning/
  registry.ts
  routes.tsx
  pages/DeepLearningHome.tsx
  pages/DeepLearningLesson.tsx
  pages/DeepLearningLab.tsx
  pages/NetworkBuilderPage.tsx
  pages/TrainingStudioPage.tsx
  components/NetworkCanvas.tsx
  components/TensorInspector.tsx
  components/GradientTrace.tsx
  components/AttentionHeatmap.tsx
  components/SequenceTimeline.tsx
  components/TrainingControls.tsx
  components/DiagnosticPanel.tsx
  engines/tensor.ts
  engines/activations.ts
  engines/dense.ts
  engines/losses.ts
  engines/autodiff.ts
  engines/optimizers.ts
  engines/initializers.ts
  engines/training.ts
  engines/normalization.ts
  engines/convolution.ts
  engines/pooling.ts
  engines/recurrent.ts
  engines/attention.ts
  engines/transformer.ts
  engines/autoencoder.ts
  workers/training.worker.ts
  content/lessons/
  content/resources.json
  presets/
  tests/
```
- Reuse shared reader, theme, export and lab controls; do not fork them.
- Pages coordinate state; pure engines own math; components render typed view models.
- Keep optional adapters in separate lazy entry points; do not import TensorFlow.js from registry metadata.

## 14. Verification and test matrix
- [ ] All 20 lesson IDs resolve and every proposed lab has a registry state (draft or implemented).
- [ ] Every chapter fixture in section 4 executed against engine and independently checked reference.
- [ ] Empty/incorrect shapes, zero dimensions, oversized allocations and nonfinite input rejected.
- [ ] Sigmoid and softmax remain finite at extreme finite logits; softmax rows sum to one within tolerance.
- [ ] Cross-entropy computed from logits and label range validated; invalid targets rejected.
- [ ] Gradient check matches finite differences on smooth functions; shared node gradient accumulates.
- [ ] ReLU derivative convention at zero documented; gradient checks exclude nondifferentiable points.
- [ ] Optimizer first update verified; Adam bias correction uses correct timestep; reset clears moments.
- [ ] Dropout eval identity; batch norm running statistics unchanged in evaluation.
- [ ] Convolution padding/stride/dilation and channel summation checked against known examples.
- [ ] Pooling ties use defined policy; invalid windows rejected; residual shape mismatch detected.
- [ ] RNN uses shared weights; LSTM gate sequence and cell state fixture checked.
- [ ] Attention causal mask excludes future keys; all-masked rows rejected or explicitly defined.
- [ ] Transformer shape trace and identity residual preset verified; different heads not mixed.
- [ ] Train and validation preprocessing isolation; no test-based tuning; split fixtures checked.
- [ ] Cancel, reset and stale worker messages cannot overwrite a new run.
- [ ] Replay seek reconstructs exact same small trace state; paused execution does not advance.
- [ ] Export/import roundtrip validates schema, version and limits; corrupted file does not erase local data.
- [ ] Repeated training disposal verified using backend memory statistics where available.
- [ ] Keyboard navigation, visible focus, accessible tables and reduced-motion mode checked.
- [ ] Mobile 360/390 px and desktop 1280/1440 px layout checks; math scrolls locally.
- [ ] Offline notes and locally cached assets render; third-party video failures do not break lesson.
- [ ] Static deployment supports direct deep links; fallback documented for chosen host.
- [ ] All control paths and labels match implemented behavior; no placeholder metrics or fake training.

## 15. Resource registry and video policy
- Dive into Deep Learning: https://www.d2l.ai/ — broad mathematical and computational reference.
- PyTorch autograd: https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial — native Python gradient examples.
- PyTorch training tutorial: https://docs.pytorch.org/tutorials/beginner/introyt/trainingyt.html — training and validation loop.
- TensorFlow.js tutorials: https://www.tensorflow.org/js/tutorials — optional browser model training.
- 3Blue1Brown neural networks: https://www.3blue1brown.com/topics/neural-networks — intuitive supplementary video series.
- 3Blue1Brown backpropagation calculus: https://www.3blue1brown.com/lessons/backpropagation-calculus/ — chain rule visual explanation.
- Source landing pages checked 2026-11-27; individual recording IDs, embed availability, content license and package versions still need verification.
- Store creator, title, original URL, language, topic IDs, reason for inclusion, checked date and embed policy.
- Embed official videos only on click; do not download, mirror, rehost or reproduce full transcripts.
- Notes must work without video; show offline message and original link if unavailable.

## 16. Image reference regeneration prompt
Generate a realistic high-resolution 16:9 desktop UI concept for OpenLab AI Academy, AI-04 Deep Learning, scientific instrument-inspired navy theme, restrained 4–8 px corners, thin borders and compact readable typography. Left: chapter library with active Backpropagation. Center: a 2-input, 2-hidden-unit, 1-output neural network with clearly labeled activation values, weights and arrows, plus a mathematical loss and gradient trace. Right: tensor inspector, local derivatives, parameter table, shape badges. Bottom: playback timeline, step counter, training loss graph and clear labels indicating illustrative sample. Avoid random math and decorative neon overload. Use a light theme variant and 390 px stacked mobile variant, and separate attention heatmap and convolution kernel concept screens. Do not treat generated values as scientific fixtures; implementation must use verified data.

## 17. Implementation handoff and completion report
- Phase A: implement registry and notes reader integration; link the six sample notes to correct lesson IDs after review.
- Phase B: implement reference scalar/dense math, gradient DAG, tests, and L01–L06 visualizers.
- Phase C: implement training, optimizer and normalization layers, worker protocol, and test interruption/disposal.
- Phase D: add convolution, recurrent and attention engines and numerical comparisons with independent references.
- Phase E: author remaining notes, verify resource rights, integrate optional runtime, complete accessibility and performance testing.
- Agent must output changed-file tree, actual test logs, source provenance, run instructions, limitations and exact next task.
- Do not mark a feature complete because it renders; actual computation and accessible interaction must pass.
- No physical GPU, production training, hosted inference or cloud infrastructure is implied by this specification.

