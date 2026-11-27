# AI-07 — Generative AI, LLMs, RAG & AI Agents Academy

**Parent:** [[../../OL-11-Machine-Learning]]  
**Status:** Detailed implementation proposal; eight sample study notes and numerical fixtures authored separately.  
**Prerequisites:** AI-04 attention, AI-05 tokenization; AI-01 probability and linear algebra.  
**Cross-links:** AI-03 evaluation, AI-06 vision, AI-11 engineering, OL-06 algorithms, OL-07 graph theory.

## 01 — Coding-agent execution contract
- Read the Academy master, platform architecture, shared UI/UX design system and lesson template before changing code.
- Inspect the repository and record current conventions; proposed paths are adaptable, stable IDs are not.
- Build a notes-first educational track, not an API chatbot with decorative graphics.
- Preserve all 20 existing lesson IDs and register extensions separately.
- Use React, TypeScript, Vite, the existing router and CSS Modules with shared tokens.
- Reuse AI-04 attention and AI-05 tokenization/retrieval engines via public interfaces; avoid duplicate implementations.
- Keep pure numerical engines independent of React, browser storage and optional model runtimes.
- No backend, paid API, login, embedded credentials, required model download or outbound user-data transfer in core scope.
- Never present synthetic data, illustrative model output or mock tool calls as actual inference.
- Do not silently change platform styles, package versions or public routes.
- Deliver in milestones; report actual test commands and results, unresolved issues and file changes.

## 02 — Product scope and staged delivery
- Audience: AI learners, CSE students, local model enthusiasts and AI application engineers.
- Primary deliverable: original notes with mathematical derivations, code, worked examples and practice exercises.
- P0: track registry, notes reader, concept graph, references, bookmarks and Markdown export.
- P1: sampling, token budgets, attention reuse, positional encoding, KV cache and embedding labs.
- P2: RAG, prompt templates, evaluation, quantization and agent mock workflows.
- P3: adaptation, diffusion, GAN/VAE, multimodal and architecture design laboratories.
- P4: optional small-model inference only after device, licence and runtime compatibility gates.
- Extend later with speculative decoding, mixture-of-experts, structured decoding, long-context evaluation, hybrid search, reranking, GraphRAG and multimodal RAG.
- Keep production training, remote vector databases, paid providers and real external agent actions in separate external engineering tutorials.
- Teach local Ollama/llama.cpp concepts, but do not make them prerequisites or claim their server is a frontend-only runtime.

## 03 — Routes and user journeys
- `/ai/genai`: track overview, note progress, resources and featured labs.
- `/ai/genai/notes/:lessonId`: canonical note reader and heading deep links.
- `/ai/genai/labs/:lessonId`: lab shell with deterministic trace and reference formulas.
- `/ai/genai/rag`: editable local corpus and retrieval pipeline.
- `/ai/genai/agents`: mock tool graph and permission inspector.
- `/ai/genai/prompts`: versioned prompt templates and test cases.
- `/ai/genai/models`: optional model catalog, runtime checks and memory estimator.
- `/ai/genai/evaluation`: benchmark suite and result comparison.
- `/ai/genai/designer`: architecture builder and engineering prompt export.
- `/ai/genai/resources`: papers, videos, datasets, software and licence records.
- `/ai/genai/projects`: local saved experiments with import/export.
- Preserve note scroll position when switching to a lab; support static hosting deep links.

## 04 — Notes-first authoring and curriculum
- Follow [[../Templates/AI-Lesson-Template]] for every original lesson.
- Each lesson has measurable objectives, prerequisites, glossary and assumptions.
- Include a mathematical derivation when relevant, a small worked example and a checked Python reference.
- Explain architecture, production trade-offs, limitations and debugging symptoms, not just definitions.
- Add conceptual, numerical and coding exercises with separate solutions.
- Embed or link curated videos as optional supplements; notes must stand alone offline after assets are cached.
- Use original diagrams and prose; cite primary papers and official docs with version/date.
- Track authoring status independently of lab status; tested snippets do not imply full peer review.
- Keep formula notation aligned with AI-01 and tensor conventions with AI-04.
- For real model notes, distinguish generic architecture from checkpoint-specific details.
- Add bilingual terminology glossary where useful; avoid unreviewed translations of technical claims.

## 05 — Stable curriculum registry

| ID | Topic | Required coverage | Lab |
|---|---|---|---|
| AI-07-L01 | Generative modeling | Discriminative vs generative, likelihood, sampling | Toy probability distribution |
| AI-07-L02 | Language model architecture | Decoder-only, encoder-only, encoder-decoder | Compare block diagrams |
| AI-07-L03 | Tokenization and context | Vocabulary, special tokens, context length | Token inspector with model version |
| AI-07-L04 | Self-attention | Q/K/V, scale, softmax, masks | Compute tiny attention matrix |
| AI-07-L05 | Multihead attention | Head dimensions, concat, projection | Compare independently computed heads |
| AI-07-L06 | Positional methods | Sinusoidal, learned, rotary intuition | Plot positions and rotations |
| AI-07-L07 | Autoregressive decoding | Causal masks, next-token logits, KV cache | Token-by-token trace and cache shapes |
| AI-07-L08 | Sampling | Temperature, top-k, top-p, greedy | Interactive probability distribution with seeded sample |
| AI-07-L09 | Embeddings and vector search | Cosine, dot product, normalized retrieval | Rank local toy documents |
| AI-07-L10 | RAG pipeline | Chunk, embed, retrieve, rerank, generate, cite | Local evidence retrieval; simulated generation labelled |
| AI-07-L11 | Prompt engineering | Task, context, constraints, examples, evaluation | Template builder and test cases |
| AI-07-L12 | Tool calling and agents | Schemas, planner/executor, permissions, failure | Deterministic mock tool trace |
| AI-07-L13 | Fine-tuning and adaptation | SFT, LoRA, preference optimization concepts | Parameter count and adapter diagrams |
| AI-07-L14 | Quantization | Precision, scale, zero point, error | Quantize small tensor with error graph |
| AI-07-L15 | Diffusion | Noise schedule, denoising, conditioning | Toy 1D/2D noise process, not actual image synthesis |
| AI-07-L16 | GANs and VAEs | Adversarial objectives, latent distributions | Toy objective and latent map |
| AI-07-L17 | LLM evaluation | Task metrics, human review, contamination, safety | Evaluation rubric and local test records |
| AI-07-L18 | Multimodal models | Text/image/audio embeddings and fusion | Shape and modality alignment visualizer |
| AI-07-L19 | Local models | Download consent, memory, licence, runtime compatibility | Optional verified small-model inference |
| AI-07-L20 | Responsible deployment | Prompt injection, privacy, unsafe output, uncertainty | Simulated defense and validation checklist |

## 06 — Per-lesson implementation contracts

### AI-07-L01 — Generative modeling

- **Learning outcome:** explain Discriminative vs generative, likelihood, sampling; connect the mathematics to distinguish modeling p(x), p(y|x) and sampling from a learned distribution.
- **Required note:** cover Discriminative vs generative, likelihood, sampling, define notation, state assumptions, work through a numerical or architectural example and discuss alternatives.
- **Engine:** Normalize nonnegative weights into a categorical PMF; compute entropy in bits and empirical frequencies from a seeded generator.
- **Controls:** Weights, number of draws, seed, distribution preset.
- **Execution trace:** Normalize → cumulative intervals → uniform draw → category → update counts.
- **Visualization:** Toy probability distribution; distinguish input, intermediate state and result with text as well as color.
- **Inspector:** display current shapes, formula, values, seed and operation metadata appropriate to generative modeling.
- **Playback:** step forward/back, seek, pause and reset; regenerate the trace from validated inputs rather than modifying snapshots.
- **Known-answer fixture:** Weights [1,3] produce [0.25,0.75]; entropy of [0.5,0.5] is 1 bit.
- **Invalid-input test:** All-zero, negative or nonfinite weights.
- **Limitation:** A categorical toy is not a trained generative model; finite sampling frequencies fluctuate.
- **Exercise:** Compute entropy for a deterministic category and explain why it is zero.
- **Applied use:** Distinguish modeling p(x), p(y|x) and sampling from a learned distribution.
- **Accessibility:** provide semantic controls, keyboard operability, reduced motion and a tabular or textual equivalent.
- **Export:** preserve input settings, output, trace summary, model/engine version and evidence mode in JSON/Markdown.
- **Release gate:** engine fixture and boundary test must pass; UI trace state must agree with numeric outputs; no placeholder success metrics.

### AI-07-L02 — Language model architecture

- **Learning outcome:** explain Decoder-only, encoder-only, encoder-decoder; connect the mathematics to choosing a model family for classification, translation or generation.
- **Required note:** cover Decoder-only, encoder-only, encoder-decoder, define notation, state assumptions, work through a numerical or architectural example and discuss alternatives.
- **Engine:** Represent encoder, decoder and encoder-decoder as typed stage graphs; derive permitted attention edges from sequence lengths and masks.
- **Controls:** Architecture, source length, target length, selected layer.
- **Execution trace:** Embed → construct allowed edges → self-attention → optional cross-attention → output shape.
- **Visualization:** Compare block diagrams; distinguish input, intermediate state and result with text as well as color.
- **Inspector:** display current shapes, formula, values, seed and operation metadata appropriate to language model architecture.
- **Playback:** step forward/back, seek, pause and reset; regenerate the trace from validated inputs rather than modifying snapshots.
- **Known-answer fixture:** A length-3 causal mask permits 6 of 9 query-key edges.
- **Invalid-input test:** Zero token count or an unsupported architecture preset.
- **Limitation:** A graph of permitted edges is not measured attention or a model prediction.
- **Exercise:** Compare which tokens a masked encoder and a causal decoder can access.
- **Applied use:** Choosing a model family for classification, translation or generation.
- **Accessibility:** provide semantic controls, keyboard operability, reduced motion and a tabular or textual equivalent.
- **Export:** preserve input settings, output, trace summary, model/engine version and evidence mode in JSON/Markdown.
- **Release gate:** engine fixture and boundary test must pass; UI trace state must agree with numeric outputs; no placeholder success metrics.

### AI-07-L03 — Tokenization and context

- **Learning outcome:** explain Vocabulary, special tokens, context length; connect the mathematics to prompt budgeting and chunking.
- **Required note:** cover Vocabulary, special tokens, context length, define notation, state assumptions, work through a numerical or architectural example and discuss alternatives.
- **Engine:** Use shared AI-05 tokenization for toy data; optional exact tokenizer adapter returns revision-pinned IDs, offsets and special tokens. Context budgeting uses model-specific counts.
- **Controls:** Text, tokenizer mode, context limit, reserved output, template.
- **Execution trace:** Text → token IDs → serialize roles → add special tokens → count → budget.
- **Visualization:** Token inspector with model version; distinguish input, intermediate state and result with text as well as color.
- **Inspector:** display current shapes, formula, values, seed and operation metadata appropriate to tokenization and context.
- **Playback:** step forward/back, seek, pause and reset; regenerate the trace from validated inputs rather than modifying snapshots.
- **Known-answer fixture:** With limit 2048, input 1700 and reserved output 256, remaining budget is 92 tokens.
- **Invalid-input test:** Input plus reserved output exceeds the limit; invalid Unicode or tokenizer not loaded.
- **Limitation:** Whitespace counts are not model token counts; some models have additional runtime limits.
- **Exercise:** Compare Bangla and English token counts using a verified model tokenizer.
- **Applied use:** Prompt budgeting and chunking.
- **Accessibility:** provide semantic controls, keyboard operability, reduced motion and a tabular or textual equivalent.
- **Export:** preserve input settings, output, trace summary, model/engine version and evidence mode in JSON/Markdown.
- **Release gate:** engine fixture and boundary test must pass; UI trace state must agree with numeric outputs; no placeholder success metrics.

### AI-07-L04 — Self-attention

- **Learning outcome:** explain Q/K/V, scale, softmax, masks; connect the mathematics to transformer computation and tensor debugging.
- **Required note:** cover Q/K/V, scale, softmax, masks, define notation, state assumptions, work through a numerical or architectural example and discuss alternatives.
- **Engine:** Reuse AI-04 attention engine: scores=QK^T/sqrt(dk), apply Boolean mask, stable row softmax, then multiply V.
- **Controls:** Small Q/K/V matrices, causal mask, selected query, optional scale.
- **Execution trace:** Dot products → scale → mask → row normalization → weighted value sums.
- **Visualization:** Compute tiny attention matrix; distinguish input, intermediate state and result with text as well as color.
- **Inspector:** display current shapes, formula, values, seed and operation metadata appropriate to self-attention.
- **Playback:** step forward/back, seek, pause and reset; regenerate the trace from validated inputs rather than modifying snapshots.
- **Known-answer fixture:** Zero Q/K and V=[2,6] yield output 4 without mask, first causal output 2.
- **Invalid-input test:** Shape mismatch, fully masked row, nonfinite input.
- **Limitation:** All-masked rows must be rejected or explicitly defined; no fabricated explanation of actual model reasoning.
- **Exercise:** Calculate a two-token attention row by hand.
- **Applied use:** Transformer computation and tensor debugging.
- **Accessibility:** provide semantic controls, keyboard operability, reduced motion and a tabular or textual equivalent.
- **Export:** preserve input settings, output, trace summary, model/engine version and evidence mode in JSON/Markdown.
- **Release gate:** engine fixture and boundary test must pass; UI trace state must agree with numeric outputs; no placeholder success metrics.

### AI-07-L05 — Multihead attention

- **Learning outcome:** explain Head dimensions, concat, projection; connect the mathematics to understanding model width and attention parallelism.
- **Required note:** cover Head dimensions, concat, projection, define notation, state assumptions, work through a numerical or architectural example and discuss alternatives.
- **Engine:** Project X to Q/K/V for each head; concatenate head outputs and apply W_O. Use small deterministic matrices.
- **Controls:** Head count, d_model, projection preset, selected head.
- **Execution trace:** Project → split → per-head attention → concatenate → output projection.
- **Visualization:** Compare independently computed heads; distinguish input, intermediate state and result with text as well as color.
- **Inspector:** display current shapes, formula, values, seed and operation metadata appropriate to multihead attention.
- **Playback:** step forward/back, seek, pause and reset; regenerate the trace from validated inputs rather than modifying snapshots.
- **Known-answer fixture:** For sequence 3, d_model 4 and 2 heads, per-head output [3,2], concat [3,4].
- **Invalid-input test:** d_model not divisible by head count for this preset.
- **Limitation:** Heads are not guaranteed to specialize; the toy assumes equal head dimensions.
- **Exercise:** Compare two heads with different projections and equal input.
- **Applied use:** Understanding model width and attention parallelism.
- **Accessibility:** provide semantic controls, keyboard operability, reduced motion and a tabular or textual equivalent.
- **Export:** preserve input settings, output, trace summary, model/engine version and evidence mode in JSON/Markdown.
- **Release gate:** engine fixture and boundary test must pass; UI trace state must agree with numeric outputs; no placeholder success metrics.

### AI-07-L06 — Positional methods

- **Learning outcome:** explain Sinusoidal, learned, rotary intuition; connect the mathematics to long-context architecture and relative position effects.
- **Required note:** cover Sinusoidal, learned, rotary intuition, define notation, state assumptions, work through a numerical or architectural example and discuss alternatives.
- **Engine:** Compute sinusoidal positions and rotate pairs for RoPE using an explicit base and frequency convention.
- **Controls:** Position, dimension, base, vector components, relative offset.
- **Execution trace:** Frequency → phase → sin/cos → rotate vector pair → inspect dot product.
- **Visualization:** Plot positions and rotations; distinguish input, intermediate state and result with text as well as color.
- **Inspector:** display current shapes, formula, values, seed and operation metadata appropriate to positional methods.
- **Playback:** step forward/back, seek, pause and reset; regenerate the trace from validated inputs rather than modifying snapshots.
- **Known-answer fixture:** A 2D rotation of (1,0) by pi/2 gives (0,1); norm stays 1.
- **Invalid-input test:** Odd rotary dimension, nonpositive base or nonfinite positions.
- **Limitation:** Actual RoPE scaling and frequency layouts differ by model; label toy convention.
- **Exercise:** Explain why a shared orthogonal rotation preserves dot products.
- **Applied use:** Long-context architecture and relative position effects.
- **Accessibility:** provide semantic controls, keyboard operability, reduced motion and a tabular or textual equivalent.
- **Export:** preserve input settings, output, trace summary, model/engine version and evidence mode in JSON/Markdown.
- **Release gate:** engine fixture and boundary test must pass; UI trace state must agree with numeric outputs; no placeholder success metrics.

### AI-07-L07 — Autoregressive decoding

- **Learning outcome:** explain Causal masks, next-token logits, KV cache; connect the mathematics to inference memory and generation debugging.
- **Required note:** cover Causal masks, next-token logits, KV cache, define notation, state assumptions, work through a numerical or architectural example and discuss alternatives.
- **Engine:** Generate from a fixed transition-logit table; show cache shapes and conceptual prefill/decode stages separately. Compute KV bytes from model configuration.
- **Controls:** Seed, prompt tokens, max steps, EOS, cache toggle, layers, KV heads, head dimension, dtype.
- **Execution trace:** Prefill → logits → select → append → update cache → stop.
- **Visualization:** Token-by-token trace and cache shapes; distinguish input, intermediate state and result with text as well as color.
- **Inspector:** display current shapes, formula, values, seed and operation metadata appropriate to autoregressive decoding.
- **Playback:** step forward/back, seek, pause and reset; regenerate the trace from validated inputs rather than modifying snapshots.
- **Known-answer fixture:** 2 layers × 2 KV heads × 4 tokens × 8 head dimension × 2 tensors × 2 bytes = 512 bytes.
- **Invalid-input test:** Empty unsupported prompt, token budget exceeded, invalid cache dimensions.
- **Limitation:** Toy cache visualization is not a runtime performance benchmark; grouped-query attention uses KV heads.
- **Exercise:** Estimate cache growth when context doubles.
- **Applied use:** Inference memory and generation debugging.
- **Accessibility:** provide semantic controls, keyboard operability, reduced motion and a tabular or textual equivalent.
- **Export:** preserve input settings, output, trace summary, model/engine version and evidence mode in JSON/Markdown.
- **Release gate:** engine fixture and boundary test must pass; UI trace state must agree with numeric outputs; no placeholder success metrics.

### AI-07-L08 — Sampling

- **Learning outcome:** explain Temperature, top-k, top-p, greedy; connect the mathematics to controlling generation diversity and repeatability.
- **Required note:** cover Temperature, top-k, top-p, greedy, define notation, state assumptions, work through a numerical or architectural example and discuss alternatives.
- **Engine:** Stable softmax of logits/T, optional top-k then nucleus filtering, renormalization and seeded categorical draw. Greedy separate.
- **Controls:** Temperature, top-k, top-p, seed, logits, mode.
- **Execution trace:** Scale → subtract maximum → exp → normalize → filter → renormalize → draw.
- **Visualization:** Interactive probability distribution with seeded sample; distinguish input, intermediate state and result with text as well as color.
- **Inspector:** display current shapes, formula, values, seed and operation metadata appropriate to sampling.
- **Playback:** step forward/back, seek, pause and reset; regenerate the trace from validated inputs rather than modifying snapshots.
- **Known-answer fixture:** Equal logits yield uniform probabilities; top-k=1 selects argmax; [0.6,0.3,0.1] at p=0.8 retains first two.
- **Invalid-input test:** Invalid temperature, empty vocabulary, k outside bounds, p outside (0,1].
- **Limitation:** Filter ordering is a declared teaching convention, not universal across runtimes; T=0 uses greedy.
- **Exercise:** Find retained probabilities at p=0.8 and explain the crossing token.
- **Applied use:** Controlling generation diversity and repeatability.
- **Accessibility:** provide semantic controls, keyboard operability, reduced motion and a tabular or textual equivalent.
- **Export:** preserve input settings, output, trace summary, model/engine version and evidence mode in JSON/Markdown.
- **Release gate:** engine fixture and boundary test must pass; UI trace state must agree with numeric outputs; no placeholder success metrics.

### AI-07-L09 — Embeddings and vector search

- **Learning outcome:** explain Cosine, dot product, normalized retrieval; connect the mathematics to semantic search, deduplication and retrieval.
- **Required note:** cover Cosine, dot product, normalized retrieval, define notation, state assumptions, work through a numerical or architectural example and discuss alternatives.
- **Engine:** Exact cosine and dot-product ranking with stable tie by document ID; zero norms produce a validation error. Optional real embeddings are revision pinned.
- **Controls:** Query vector, document vectors, metric, top-k, metadata filter.
- **Execution trace:** Validate → compute norm → score → filter → sort → return evidence.
- **Visualization:** Rank local toy documents; distinguish input, intermediate state and result with text as well as color.
- **Inspector:** display current shapes, formula, values, seed and operation metadata appropriate to embeddings and vector search.
- **Playback:** step forward/back, seek, pause and reset; regenerate the trace from validated inputs rather than modifying snapshots.
- **Known-answer fixture:** Query [1,0] ranks [1,0] above [0,1] with cosine 1 and 0.
- **Invalid-input test:** Zero vector, mismatched dimensions, nonfinite values.
- **Limitation:** Toy vectors are not learned embeddings; scores are not probabilities.
- **Exercise:** Compare dot product and cosine when document norms differ.
- **Applied use:** Semantic search, deduplication and retrieval.
- **Accessibility:** provide semantic controls, keyboard operability, reduced motion and a tabular or textual equivalent.
- **Export:** preserve input settings, output, trace summary, model/engine version and evidence mode in JSON/Markdown.
- **Release gate:** engine fixture and boundary test must pass; UI trace state must agree with numeric outputs; no placeholder success metrics.

### AI-07-L10 — RAG pipeline

- **Learning outcome:** explain Chunk, embed, retrieve, rerank, generate, cite; connect the mathematics to local document qa and research assistant architecture.
- **Required note:** cover Chunk, embed, retrieve, rerank, generate, cite, define notation, state assumptions, work through a numerical or architectural example and discuss alternatives.
- **Engine:** Split original text into offset-tracked chunks; use lexical retrieval baseline and optional embedding adapter; assemble bounded evidence and deterministic extractive demo.
- **Controls:** Documents, query, chunk size, overlap, k, retrieval mode, budget, threshold.
- **Execution trace:** Ingest → chunk → index → score → retrieve → pack → answer/abstain → validate citations.
- **Visualization:** Local evidence retrieval; simulated generation labelled; distinguish input, intermediate state and result with text as well as color.
- **Inspector:** display current shapes, formula, values, seed and operation metadata appropriate to rag pipeline.
- **Playback:** step forward/back, seek, pause and reset; regenerate the trace from validated inputs rather than modifying snapshots.
- **Known-answer fixture:** For 10 tokens, size 4 and overlap 1, starts are 0,3,6; no redundant trailing contained chunk.
- **Invalid-input test:** Overlap >= size, unsupported file, no evidence or incompatible vector index.
- **Limitation:** Retrieval does not guarantee truth; simulated/extractive answer is not an LLM generation.
- **Exercise:** Compare retrieval recall when chunk size changes.
- **Applied use:** Local document QA and research assistant architecture.
- **Accessibility:** provide semantic controls, keyboard operability, reduced motion and a tabular or textual equivalent.
- **Export:** preserve input settings, output, trace summary, model/engine version and evidence mode in JSON/Markdown.
- **Release gate:** engine fixture and boundary test must pass; UI trace state must agree with numeric outputs; no placeholder success metrics.

### AI-07-L11 — Prompt engineering

- **Learning outcome:** explain Task, context, constraints, examples, evaluation; connect the mathematics to reusable engineering prompts and regression testing.
- **Required note:** cover Task, context, constraints, examples, evaluation, define notation, state assumptions, work through a numerical or architectural example and discuss alternatives.
- **Engine:** Version prompt templates with named variables, explicit serialization and deterministic rubric test cases; compare outputs only when supplied or actually generated.
- **Controls:** Template, variables, role labels, examples, rubric, expected format.
- **Execution trace:** Resolve variables → preview serialized prompt → validate structure → record test result.
- **Visualization:** Template builder and test cases; distinguish input, intermediate state and result with text as well as color.
- **Inspector:** display current shapes, formula, values, seed and operation metadata appropriate to prompt engineering.
- **Playback:** step forward/back, seek, pause and reset; regenerate the trace from validated inputs rather than modifying snapshots.
- **Known-answer fixture:** Template Hello {name} with name=Ada becomes Hello Ada; unresolved required variable blocks run.
- **Invalid-input test:** Missing variables, unsupported field or oversized prompt.
- **Limitation:** Prompt formatting cannot guarantee compliance or truth; no fabricated evaluation scores.
- **Exercise:** Create a prompt with separate evidence and output schema.
- **Applied use:** Reusable engineering prompts and regression testing.
- **Accessibility:** provide semantic controls, keyboard operability, reduced motion and a tabular or textual equivalent.
- **Export:** preserve input settings, output, trace summary, model/engine version and evidence mode in JSON/Markdown.
- **Release gate:** engine fixture and boundary test must pass; UI trace state must agree with numeric outputs; no placeholder success metrics.

### AI-07-L12 — Tool calling and agents

- **Learning outcome:** explain Schemas, planner/executor, permissions, failure; connect the mathematics to agent architecture, orchestration and audit logging.
- **Required note:** cover Schemas, planner/executor, permissions, failure, define notation, state assumptions, work through a numerical or architectural example and discuss alternatives.
- **Engine:** Finite-state mock agent with allowlisted local tools, schema validation, step/time limits, approval checkpoint and trace replay.
- **Controls:** Goal preset, tool permissions, mocked observations, step budget, approval response.
- **Execution trace:** Plan → propose call → validate → approval if needed → mock execute → observe → stop.
- **Visualization:** Deterministic mock tool trace; distinguish input, intermediate state and result with text as well as color.
- **Inspector:** display current shapes, formula, values, seed and operation metadata appropriate to tool calling and agents.
- **Playback:** step forward/back, seek, pause and reset; regenerate the trace from validated inputs rather than modifying snapshots.
- **Known-answer fixture:** Unknown tool rejected; step budget 3 halts before fourth call; denied approval produces no action.
- **Invalid-input test:** Invalid arguments, stale approval, cycle or timeout.
- **Limitation:** Simulation never sends email, runs shell, or modifies external resources; actual tool permissions are separate.
- **Exercise:** Design an agent state machine for a read-only study assistant.
- **Applied use:** Agent architecture, orchestration and audit logging.
- **Accessibility:** provide semantic controls, keyboard operability, reduced motion and a tabular or textual equivalent.
- **Export:** preserve input settings, output, trace summary, model/engine version and evidence mode in JSON/Markdown.
- **Release gate:** engine fixture and boundary test must pass; UI trace state must agree with numeric outputs; no placeholder success metrics.

### AI-07-L13 — Fine-tuning and adaptation

- **Learning outcome:** explain SFT, LoRA, preference optimization concepts; connect the mathematics to memory-efficient model adaptation.
- **Required note:** cover SFT, LoRA, preference optimization concepts, define notation, state assumptions, work through a numerical or architectural example and discuss alternatives.
- **Engine:** For dense W[out,in], compute low-rank update deltaW=(alpha/r)BA; count adapter parameters and compare base versus trainable sizes.
- **Controls:** Input/output dimensions, rank, alpha, target layers, precision.
- **Execution trace:** Choose W → construct A/B → multiply → scale → add → count.
- **Visualization:** Parameter count and adapter diagrams; distinguish input, intermediate state and result with text as well as color.
- **Inspector:** display current shapes, formula, values, seed and operation metadata appropriate to fine-tuning and adaptation.
- **Playback:** step forward/back, seek, pause and reset; regenerate the trace from validated inputs rather than modifying snapshots.
- **Known-answer fixture:** W 8×4 has 32 weights; rank 2 adapters have 24 weights, excluding bias.
- **Invalid-input test:** Rank zero, unsupported dimension, oversized matrix.
- **Limitation:** LoRA may not save parameters for tiny matrices; full training and QLoRA are external workflows.
- **Exercise:** Calculate adapter parameters for a 4096×4096 matrix at rank 8.
- **Applied use:** Memory-efficient model adaptation.
- **Accessibility:** provide semantic controls, keyboard operability, reduced motion and a tabular or textual equivalent.
- **Export:** preserve input settings, output, trace summary, model/engine version and evidence mode in JSON/Markdown.
- **Release gate:** engine fixture and boundary test must pass; UI trace state must agree with numeric outputs; no placeholder success metrics.

### AI-07-L14 — Quantization

- **Learning outcome:** explain Precision, scale, zero point, error; connect the mathematics to comparing precision and memory trade-offs.
- **Required note:** cover Precision, scale, zero point, error, define notation, state assumptions, work through a numerical or architectural example and discuss alternatives.
- **Engine:** Implement toy symmetric signed integer quantization with qmax=2^(b-1)-1, scale=maxabs/qmax, nearest-even or declared rounding, clipping and dequantization.
- **Controls:** Bit width, values, rounding convention, group size preset.
- **Execution trace:** Find range → scale → round → clamp → reconstruct → error.
- **Visualization:** Quantize small tensor with error graph; distinguish input, intermediate state and result with text as well as color.
- **Inspector:** display current shapes, formula, values, seed and operation metadata appropriate to quantization.
- **Playback:** step forward/back, seek, pause and reset; regenerate the trace from validated inputs rather than modifying snapshots.
- **Known-answer fixture:** At b=4 and values [-7,0,7], scale=1 and codes [-7,0,7].
- **Invalid-input test:** Nonfinite tensor, unsupported bit width; all-zero tensor handled explicitly.
- **Limitation:** Weight-only ideal packing excludes scales, metadata, activations and KV cache; real formats differ.
- **Exercise:** Compute error for an outlier-dominated tensor.
- **Applied use:** Comparing precision and memory trade-offs.
- **Accessibility:** provide semantic controls, keyboard operability, reduced motion and a tabular or textual equivalent.
- **Export:** preserve input settings, output, trace summary, model/engine version and evidence mode in JSON/Markdown.
- **Release gate:** engine fixture and boundary test must pass; UI trace state must agree with numeric outputs; no placeholder success metrics.

### AI-07-L15 — Diffusion

- **Learning outcome:** explain Noise schedule, denoising, conditioning; connect the mathematics to diffusion training objectives and scheduler intuition.
- **Required note:** cover Noise schedule, denoising, conditioning, define notation, state assumptions, work through a numerical or architectural example and discuss alternatives.
- **Engine:** Compute q(x_t|x_0) sample using alpha-bar schedule and a supplied or seeded noise vector; show oracle reconstruction as labelled illustration.
- **Controls:** Steps, beta schedule, input signal, seed, t.
- **Execution trace:** Build alpha schedule → sample epsilon → combine signal/noise → visualize → optional oracle reconstruction.
- **Visualization:** Toy 1D/2D noise process, not actual image synthesis; distinguish input, intermediate state and result with text as well as color.
- **Inspector:** display current shapes, formula, values, seed and operation metadata appropriate to diffusion.
- **Playback:** step forward/back, seek, pause and reset; regenerate the trace from validated inputs rather than modifying snapshots.
- **Known-answer fixture:** alpha-bar=1 gives x_t=x_0; alpha-bar=0 gives x_t=epsilon in the limit.
- **Invalid-input test:** Invalid beta, out-of-range timestep or undefined inverse at zero alpha-bar.
- **Limitation:** Oracle knows the original noise; not learned denoising or real image synthesis.
- **Exercise:** Compare signal amplitude as alpha-bar decreases.
- **Applied use:** Diffusion training objectives and scheduler intuition.
- **Accessibility:** provide semantic controls, keyboard operability, reduced motion and a tabular or textual equivalent.
- **Export:** preserve input settings, output, trace summary, model/engine version and evidence mode in JSON/Markdown.
- **Release gate:** engine fixture and boundary test must pass; UI trace state must agree with numeric outputs; no placeholder success metrics.

### AI-07-L16 — GANs and VAEs

- **Learning outcome:** explain Adversarial objectives, latent distributions; connect the mathematics to understanding latent-space models and adversarial training.
- **Required note:** cover Adversarial objectives, latent distributions, define notation, state assumptions, work through a numerical or architectural example and discuss alternatives.
- **Engine:** Show VAE reparameterization and diagonal Gaussian KL; separately compute a toy GAN binary classification objective using stable logs.
- **Controls:** mu, log variance, epsilon, discriminator logits, objective tab.
- **Execution trace:** Sample z → decode illustrative map → compute KL; separately score real/fake logits.
- **Visualization:** Toy objective and latent map; distinguish input, intermediate state and result with text as well as color.
- **Inspector:** display current shapes, formula, values, seed and operation metadata appropriate to gans and vaes.
- **Playback:** step forward/back, seek, pause and reset; regenerate the trace from validated inputs rather than modifying snapshots.
- **Known-answer fixture:** mu=0, logvar=0 gives KL=0; D(real)=D(fake)=0.5 gives discriminator BCE sum 2 ln 2.
- **Invalid-input test:** Overflowing variance, invalid shape or nonfinite logits.
- **Limitation:** GAN and VAE panels are distinct models; no claim of trained image generation.
- **Exercise:** Explain why a VAE regularizes latent distributions.
- **Applied use:** Understanding latent-space models and adversarial training.
- **Accessibility:** provide semantic controls, keyboard operability, reduced motion and a tabular or textual equivalent.
- **Export:** preserve input settings, output, trace summary, model/engine version and evidence mode in JSON/Markdown.
- **Release gate:** engine fixture and boundary test must pass; UI trace state must agree with numeric outputs; no placeholder success metrics.

### AI-07-L17 — LLM evaluation

- **Learning outcome:** explain Task metrics, human review, contamination, safety; connect the mathematics to llm regression testing and research benchmarking.
- **Required note:** cover Task metrics, human review, contamination, safety, define notation, state assumptions, work through a numerical or architectural example and discuss alternatives.
- **Engine:** Compute exact match, token overlap F1 under declared tokenizer, retrieval recall@k, MRR and rubric aggregates with missing cases tracked.
- **Controls:** Test suite, candidate outputs, expected answers, relevant IDs, judge mode.
- **Execution trace:** Load fixtures → validate → score per case → aggregate → inspect failures.
- **Visualization:** Evaluation rubric and local test records; distinguish input, intermediate state and result with text as well as color.
- **Inspector:** display current shapes, formula, values, seed and operation metadata appropriate to llm evaluation.
- **Playback:** step forward/back, seek, pause and reset; regenerate the trace from validated inputs rather than modifying snapshots.
- **Known-answer fixture:** Ranks [1,2,missing] give MRR=0.5; 2 correct of 4 exact-match cases gives 0.5.
- **Invalid-input test:** Empty dataset, missing labels or incompatible metric definitions.
- **Limitation:** Overlap does not measure factual truth; model-judge scoring requires actual inference and human calibration.
- **Exercise:** Explain why an answer with a correct citation may still be unsupported.
- **Applied use:** LLM regression testing and research benchmarking.
- **Accessibility:** provide semantic controls, keyboard operability, reduced motion and a tabular or textual equivalent.
- **Export:** preserve input settings, output, trace summary, model/engine version and evidence mode in JSON/Markdown.
- **Release gate:** engine fixture and boundary test must pass; UI trace state must agree with numeric outputs; no placeholder success metrics.

### AI-07-L18 — Multimodal models

- **Learning outcome:** explain Text/image/audio embeddings and fusion; connect the mathematics to vision-language retrieval and multimodal assistants.
- **Required note:** cover Text/image/audio embeddings and fusion, define notation, state assumptions, work through a numerical or architectural example and discuss alternatives.
- **Engine:** Show image patch and text token shapes, modality projections and toy cosine alignment; optional real vision/text adapters are separate.
- **Controls:** Image size, patch size, text length, embedding dimension, fusion mode.
- **Execution trace:** Patchify → project → align dimensions → similarity or cross-attention → inspect shape.
- **Visualization:** Shape and modality alignment visualizer; distinguish input, intermediate state and result with text as well as color.
- **Inspector:** display current shapes, formula, values, seed and operation metadata appropriate to multimodal models.
- **Playback:** step forward/back, seek, pause and reset; regenerate the trace from validated inputs rather than modifying snapshots.
- **Known-answer fixture:** 224×224 image with 16×16 nonoverlapping patches gives 196 patches before special tokens.
- **Invalid-input test:** Unsupported patch divisibility, inconsistent dimensions or missing modality.
- **Limitation:** Toy projections are not learned cross-modal embeddings; audio rates and model processors vary.
- **Exercise:** Compare early versus late fusion at a conceptual level.
- **Applied use:** Vision-language retrieval and multimodal assistants.
- **Accessibility:** provide semantic controls, keyboard operability, reduced motion and a tabular or textual equivalent.
- **Export:** preserve input settings, output, trace summary, model/engine version and evidence mode in JSON/Markdown.
- **Release gate:** engine fixture and boundary test must pass; UI trace state must agree with numeric outputs; no placeholder success metrics.

### AI-07-L19 — Local models

- **Learning outcome:** explain Download consent, memory, licence, runtime compatibility; connect the mathematics to model selection for modest laptops and future gpus.
- **Required note:** cover Download consent, memory, licence, runtime compatibility, define notation, state assumptions, work through a numerical or architectural example and discuss alternatives.
- **Engine:** Estimate ideal weight storage P*b/8 and separate KV/activation/runtime budgets; optional inference adapter records real download and execution status.
- **Controls:** Parameter count, bits, context, layers, KV heads, head dimension, dtype, device budget.
- **Execution trace:** Estimate weights → estimate KV → add explicit overhead assumption → compare budget → check runtime support.
- **Visualization:** Optional verified small-model inference; distinguish input, intermediate state and result with text as well as color.
- **Inspector:** display current shapes, formula, values, seed and operation metadata appropriate to local models.
- **Playback:** step forward/back, seek, pause and reset; regenerate the trace from validated inputs rather than modifying snapshots.
- **Known-answer fixture:** 7 billion weights at 4 bits = 3.5 GB decimal before overhead.
- **Invalid-input test:** Unsupported dtype, insufficient storage, cancelled download, device loss.
- **Limitation:** Fits-in-memory estimate is not a compatibility or performance guarantee; local Ollama requires separate service.
- **Exercise:** Compare 1B and 7B ideal weight storage at 4 bits.
- **Applied use:** Model selection for modest laptops and future GPUs.
- **Accessibility:** provide semantic controls, keyboard operability, reduced motion and a tabular or textual equivalent.
- **Export:** preserve input settings, output, trace summary, model/engine version and evidence mode in JSON/Markdown.
- **Release gate:** engine fixture and boundary test must pass; UI trace state must agree with numeric outputs; no placeholder success metrics.

### AI-07-L20 — Responsible deployment

- **Learning outcome:** explain Prompt injection, privacy, unsafe output, uncertainty; connect the mathematics to responsible system design, least privilege and privacy.
- **Required note:** cover Prompt injection, privacy, unsafe output, uncertainty, define notation, state assumptions, work through a numerical or architectural example and discuss alternatives.
- **Engine:** Model trusted instruction, untrusted document and tool proposal as separate records; validate allowlist, scope, user approval and output evidence.
- **Controls:** Synthetic document, mock request, policy preset, tool permissions, test scenario.
- **Execution trace:** Classify origin → retrieve data → propose output → validate → approve/reject → log.
- **Visualization:** Simulated defense and validation checklist; distinguish input, intermediate state and result with text as well as color.
- **Inspector:** display current shapes, formula, values, seed and operation metadata appropriate to responsible deployment.
- **Playback:** step forward/back, seek, pause and reset; regenerate the trace from validated inputs rather than modifying snapshots.
- **Known-answer fixture:** A document cannot grant a tool permission; unknown action rejected; ungrounded citation marked unsupported.
- **Invalid-input test:** Untrusted instruction attempts action, missing approval or invalid schema.
- **Limitation:** No prompt injection defense is complete; demo is not security certification.
- **Exercise:** Identify trust boundaries in a document QA assistant.
- **Applied use:** Responsible system design, least privilege and privacy.
- **Accessibility:** provide semantic controls, keyboard operability, reduced motion and a tabular or textual equivalent.
- **Export:** preserve input settings, output, trace summary, model/engine version and evidence mode in JSON/Markdown.
- **Release gate:** engine fixture and boundary test must pass; UI trace state must agree with numeric outputs; no placeholder success metrics.

## 07 — Shared execution modes and events
- `educational`: deterministic arithmetic, graph traversal or local lexical retrieval.
- `illustrative`: schematic or precomputed asset; never described as executed model behavior.
- `mock-agent`: fixture-based simulated tools; no external side effects.
- `local-inference`: verified runtime executing selected downloaded weights on device.
- `imported-result`: user-provided output or benchmark record; provenance shown.
- All output panels expose execution mode in text, not color alone.
- Use seeded PRNG per run, document algorithm and version; do not promise cross-library seed equivalence.
- Immutable trace events use monotonic sequence numbers and stable line references.
- Store deltas and periodic checkpoints to limit memory; reconstruct a snapshot on seek.
- Distinguish exact arithmetic checks from approximate model outputs and stochastic tests.
- Worker cancellation uses runId and AbortSignal where supported; ignore late messages.
- No autoplay by default; user starts playback and can pause, reset or step.

```ts
export type ExecutionMode = 'educational' | 'illustrative' | 'mock-agent' | 'local-inference' | 'imported-result';
export interface RunMetadata {
  runId: string;
  lessonId: string;
  engineVersion: string;
  mode: ExecutionMode;
  seed?: number;
  modelRevision?: string;
  warnings: string[];
}
export interface TraceEvent<T> {
  seq: number;
  phase: string;
  explanation: string;
  codeLine?: string;
  delta: T;
}
export interface LabResult<T, E> {
  meta: RunMetadata;
  result: T;
  trace: TraceEvent<E>[];
}
```

## 08 — RAG Studio detailed workflow
- Import UTF-8 text and Markdown through file picker, or paste into a local text area.
- PDF import is optional after parser/security review; scanned PDFs require explicitly separate OCR support.
- Display source title, document ID, revision, language, licence and character count.
- No external network access during core import or retrieval; never follow links in imported text automatically.
- Default baseline uses whitespace-token or word segmentation with explicit normalization policy.
- Preserve original text and offsets; normalized token offsets must map back to source or be flagged unavailable.
- Chunk size is measured in declared units (words, characters or exact model tokens), never mix them silently.
- Reject overlap >= chunk size; final contained window is not duplicated.
- Show source text with chunk boundaries, IDs, overlap and character offsets.
- Baseline lexical ranking uses shared AI-05 BM25 engine; optional dense ranking requires compatible embeddings.
- Start with exact in-memory vector search; approximate nearest-neighbor indexing is later scope.
- Embeddings must share model revision, dimensionality, normalization and query/document preprocessing.
- Store vector index metadata with corpus fingerprint; invalidate when text or model changes.
- Show candidate ranks, raw scores, metadata filters and selected top-k evidence.
- Optional reranking records original and revised rankings; never invent reranker output.
- Hybrid retrieval can use reciprocal rank fusion, sum 1/(k0+rank), with missing candidates contributing zero.
- Assemble evidence under a declared context budget; show omitted chunks and truncation policy.
- Preserve full citation IDs; clickable citations open exact source spans.
- Default answer is extractive or templated and explicitly labeled, not generated by an LLM.
- Optional local generator receives selected evidence only with explicit model consent.
- No evidence or insufficient score triggers abstention; similarity thresholds need corpus-specific calibration.
- User can compare retrieval recall@k, MRR and nDCG on labeled queries.
- Inspect answer correctness separately from retrieval quality and citation support.
- Export corpus metadata, query, chunk config, retrieval mode, evidence and evaluation as JSON/MD; raw corpus opt-in.
- Use synthetic study corpus for default examples; include a hypothetical research paper QA use case.

## 09 — Agent Studio and tool permissions
- Build a typed state machine, not an unrestricted code runner.
- Node palette: user input, mock planner, condition, retrieval, mock tool, approval, transform, output, stop.
- Edges define execution order; invalid references and unbounded cycles are rejected.
- Tool registry stores name, argument schema, result schema, risk category and allowed scopes.
- Initial tools: local calculator, fixture document search, mock inventory lookup, local text formatter.
- Tool results are untrusted data and cannot expand permissions or modify policies.
- Validate every argument before execution; reject unknown keys when schema disallows them.
- Approval record includes action, exact argument digest and expiry; reject stale approvals.
- Default mode is read-only mock execution; denied actions never mutate state.
- Step budget default 20, max 100; cancel/timeout visible in trace.
- Retries have finite cap and explicit classification; never retry a denied approval automatically.
- Provide event table showing proposed call, validation, approval, result and state transition.
- Explain difference between fixed workflow and model-selected tool; avoid claiming autonomous intelligence in mock mode.
- Agent memory lesson distinguishes short-term state, persisted preferences and retrieval index.
- Add benign synthetic prompt-injection scenarios and test permission boundaries.
- Export workflow schema and mock logs, not actual secrets or account credentials.
- Real external tool calling, MCP servers and production orchestration are external engineering tutorials only.

## 10 — Local model and inference architecture
- Core track must load without model runtime libraries, weights or remote services.
- Optional runtime adapter may use Transformers.js with supported model families and tested versions.
- Registry requires model ID, exact revision, task, licence, tokenizer revision, dtype and backend support.
- Show expected download size from verified manifest, otherwise label unknown; never silently download.
- Require explicit consent per model; provide cancel and cache deletion controls.
- Feature-detect WebGPU and WebAssembly; provide CPU fallback only for verified configurations.
- Do not claim model compatibility from parameter count alone.
- Estimate ideal weights, KV cache and separately measured or assumed overhead.
- Display RAM and VRAM as different resources; unified memory is device-dependent.
- Use model-specific context and max output limits; stop at EOS, cancellation or configured budget.
- Streaming tokens update output only from actual runtime; synthetic traces never look like actual model output.
- Record runtime version, backend, revision, decoding config, elapsed time and token counts when actually measured.
- Show time-to-first-token and tokens/sec with explicit measurement boundaries and warmup status.
- No silent network fallback to cloud models; do not accept API secrets in a public static application.
- Local Ollama tutorial covers architecture, local service dependency and CORS/origin/security issues conceptually.
- Keep optional runtime failures isolated from reader and deterministic labs.
- Release only after testing device support, download failure, low-memory recovery and disposal.

## 11 — Prompt Studio and AI System Designer
- Prompt records contain stable ID, title, version, task, template, variables, examples and output contract.
- Render plain text with safe substitution; never evaluate arbitrary template code.
- Distinguish developer instructions, user input, retrieved evidence and generated output in visual preview.
- Allow side-by-side version comparison and line diff; no fabricated performance gains.
- Test cases contain input, expected structure, rubric, actual output if supplied, review state and notes.
- Provide reusable templates for learning notes, coding, research QA, data extraction and RAG evaluation.
- Architecture canvas supports typed nodes: client, tokenizer, model, embedding, index, retriever, reranker, policy, tool, evaluator, cache.
- Each node has configurable task, input/output schema, deployment mode, cost assumption and dependencies.
- Validate missing connections, incompatible vector dimensions, trust boundaries and unsupported core deployment modes.
- Export diagram as SVG, architecture JSON and Markdown implementation prompt.
- Prompt export includes constraints, assumptions, model choices, dataset requirements, evaluation plan, risks and unresolved decisions.
- Do not embed hidden instruction text or infer actual provider settings.
- Browser-only architecture mode must warn about server components instead of misrepresenting them as implemented.

## 12 — UI and responsive design
- Inherit global OpenLab design tokens, light/dark/system themes and 4–8 px radius geometry.
- Desktop reader: 224 px navigation, flexible reading column max 760–820 px, optional 280 px outline inspector.
- Lab layout: 224 px left menu, central canvas, 320 px parameter inspector, optional 180–240 px trace panel.
- RAG canvas: left corpus/chunks, center retrieval stages, right evidence inspector; bottom ranked results.
- Attention canvas uses aligned Q/K/V matrices, visible row/column labels, signed scales and tooltips.
- Sampling chart displays full distribution, retained subset, cumulative mass and sampled token as different marks.
- Agent graph must have list-based editing alternative to drag and drop.
- Model estimator uses clearly labeled decimal GB and binary GiB, no hidden conversions.
- On tablet collapse nav, keep inspector accessible; on mobile stack controls, results and trace.
- Numeric inputs allow exact values; sliders are convenience only; error text associated with inputs.
- Keyboard focus order follows visual flow; no trap in graph editor or model dialog.
- Render equations with accessible math fallback and copyable plain text.
- Use reduced-motion setting to skip transitions while preserving state change.
- Avoid rendering thousands of DOM cells; virtualize long token lists and matrix rows.
- No neon gradients over dense notes; high contrast and restrained category accents.

## 13 — Proposed file architecture

```text
src/features/ai-academy/tracks/genai/
  index.ts
  registry.ts
  routes.tsx
  pages/
    GenAIOverviewPage.tsx
    GenAINotePage.tsx
    GenAILabPage.tsx
    RagStudioPage.tsx
    AgentStudioPage.tsx
    PromptStudioPage.tsx
    ModelStudioPage.tsx
    EvaluationPage.tsx
    SystemDesignerPage.tsx
  components/
    TokenProbabilityChart.tsx
    CacheShapeInspector.tsx
    ChunkEvidencePanel.tsx
    RetrievalRankTable.tsx
    AgentTracePanel.tsx
    ApprovalSimulator.tsx
    ModelMemoryPanel.tsx
    PromptDiffPanel.tsx
  engines/
    sampling.ts
    position.ts
    cacheBudget.ts
    exactRetrieval.ts
    chunking.ts
    ragPipeline.ts
    mockAgent.ts
    lora.ts
    quantization.ts
    diffusion.ts
    evaluation.ts
    promptTemplate.ts
  runtime/
    modelRegistry.ts
    runtimeAdapter.ts
    inference.worker.ts
  data/
    curriculum.json
    syntheticCorpus.json
    syntheticEval.json
    modelManifest.json
    sources.json
  schemas/
    experiment.ts
    document.ts
    workflow.ts
    prompt.ts
  storage/
    repository.ts
    migration.ts
  tests/
    fixtures/
    sampling.test.ts
    retrieval.test.ts
    agent.test.ts
    memory.test.ts
    accessibility.spec.ts
content/ai-academy/genai/
  lessons/
  diagrams/
  exercises/
```

- Adapt paths to repository conventions; shared utilities stay in existing shared packages.
- Use route-level lazy imports for model lab and optional dependencies.
- Pure engines export typed functions and deterministic fixtures; avoid global mutable state.
- Do not add dependencies without explaining purpose, bundle impact and licence.
- Keep generated assets and large weights out of source control unless explicitly approved.

## 14 — Data contracts, storage and export

```ts
interface EvidenceChunk {
  id: string;
  documentId: string;
  revision: string;
  startUtf16: number;
  endUtf16: number;
  text: string;
  tokenCount?: number;
  tokenizerId?: string;
}
interface ModelManifestEntry {
  id: string;
  revision: string;
  task: string;
  license: string;
  tokenizerRevision: string;
  bytes?: number;
  contextLimit?: number;
  backends: ('wasm' | 'webgpu')[];
  verification: 'unverified' | 'tested';
}
interface AgentEvent {
  seq: number;
  nodeId: string;
  type: 'proposal' | 'validation' | 'approval' | 'result' | 'stop';
  summary: string;
  simulated: true;
}
```

- IndexedDB stores versioned notes annotations, experiments, corpus and prompt records.
- localStorage only for small preferences and recent IDs; no model credentials.
- Use namespaced keys and transactional migrations; backup before destructive migration.
- Persist source text only with user intent; default private local corpus is not telemetry.
- Provide delete corpus, delete model cache, export project and clear all track data controls.
- Validate imported JSON by schema and size; reject executable HTML, JS and unknown actions.
- Markdown export includes stable lesson links, formulas, source references and test status.
- Keep user annotations separate from canonical notes; export personal notes optionally.
- Export never silently includes private source documents or model logs.

## 15 — Performance, security and privacy
- Proposed default lab bounds: vocabulary 256, attention sequence 32, vector dimensions 64, corpus 1 MiB, exact search 5000 chunks; revisit after profiling.
- Cap trace events at 10,000; show truncation if reached and keep final computed result honest.
- Use workers for indexing and expensive simulations; coalesce progress events.
- Release GPU buffers, workers and object URLs when leaving labs.
- Respect model storage quota and abort downloads on user request.
- Do not send personal text, uploaded files or generated prompts to any server by default.
- Use sanitized Markdown and strict content rendering; never execute imported scripts or model-produced HTML.
- Render tool calls as text/structured data; no `eval`, arbitrary shell or browser automation.
- Treat retrieved content and model output as untrusted; validate actions externally to the model.
- Videos use official click-to-load embeds or links; explain third-party network requests.
- No claim that RAG, system prompts or fine-tuning eliminate prompt injection.
- Keep browser storage limitations visible; offer manual export rather than promise indefinite persistence.

## 16 — Cross-track relationships and educational resources
- AI-01: linear algebra, probability, entropy, optimization and numerical stability.
- AI-03: evaluation, metrics, data leakage and model comparison.
- AI-04: attention, backpropagation, transformers and autoencoders.
- AI-05: BPE, Unicode, BM25, language models and retrieval metrics.
- AI-06: image patches, encoders and multimodal preprocessing.
- AI-10: graph retrieval and knowledge graphs as advanced extensions, not prerequisites for basic RAG.
- AI-11: serving, deployment, monitoring, inference benchmarking and production security.
- [Attention Is All You Need](https://arxiv.org/abs/1706.03762) — foundational transformer paper.
- [Retrieval-Augmented Generation](https://arxiv.org/abs/2005.11401) — original RAG paper; distinguish research architecture from modern pipelines.
- [LoRA](https://arxiv.org/abs/2106.09685) — low-rank adaptation; read exact convention before coding.
- [Hugging Face generation documentation](https://huggingface.co/docs/transformers/main_classes/text_generation) — decoding configuration.
- [KV cache strategies](https://huggingface.co/docs/transformers/kv_cache) — implementation-dependent memory and caching choices.
- [Transformers.js generation](https://huggingface.co/docs/transformers.js/main/en/api/generation/parameters) — optional browser runtime API; pin tested version.
- [Diffusion course](https://huggingface.co/learn/diffusion-course/en/unit0/1) — supplementary generative media lessons.
- [OWASP prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) — trust-boundary and mitigation discussion.
- [3Blue1Brown neural networks](https://www.3blue1brown.com/topics/neural-networks) — optional intuition videos.
- Source records include title, author/publisher, URL, claim supported, checked date and reuse status.
- Do not reproduce full course notes, transcripts or unlicensed diagrams; verify individual videos and embedding availability before release.

## 17 — Quality gates and test plan
- Verify every per-lesson fixture in section 06 in TypeScript against independent reference calculations.
- Check softmax on very large logits and equal values; probabilities sum to one within tolerance.
- Check top-p crossing token included, deterministic tie policy, greedy mode and invalid T.
- Check seeded sampling reproducibility within one engine; do not test random frequencies as exact.
- Verify mask axes, all-masked handling and attention output shapes.
- Verify rotary norm preservation and positional indexing.
- Verify cache estimator using KV rather than query heads, units and dtype bytes.
- Verify chunk boundaries, overlap, empty documents, Unicode and source offset mapping.
- Verify exact search tie order, zero norm, incompatible model revision and metadata filters.
- Verify RAG no-evidence abstention, source offsets, budget exclusion and citation existence.
- Verify unsupported document cannot invoke tools or alter permissions.
- Verify agent unknown tool, invalid schema, denial, stale approval, loop cap, cancellation and timeout.
- Verify LoRA multiplication shapes and parameter count; distinguish base weights from adapters.
- Verify quantization all-zero and outlier cases; verify clipping and reconstruction error.
- Verify diffusion boundary cases and oracle explanation; no fake generated image.
- Verify evaluation denominator, missing labels, rank misses and empty suite behavior.
- Verify actual versus imported versus illustrative result labels across exports.
- Verify local runtime download cancel, offline error, cache eviction and model disposal on supported test devices.
- Verify no network during deterministic labs, except explicit user-selected external links.
- Verify Markdown sanitization, schema imports, persistence migration and deletion.
- Verify keyboard focus, screen-reader labels, responsive 360 px and 1280 px layouts, reduced motion and chart table fallback.
- Verify static hosting routes and reader availability without runtime downloads.
- Record test command, environment, date, expected and actual results; mark unexecuted checks NOT TESTED.

## 18 — Reference image regeneration prompts
- Generate a 16:9 realistic OpenLab desktop concept, dark navy scientific instrument style, sharp 4–8 px corners, compact typography, no decorative gradients, readable labels.
- Primary RAG screen: top breadcrumb OpenLab / AI Academy / RAG; left imported document/chunk list; center pipeline Ingest → Chunk → Retrieve → Evidence → Answer; right exact source quote inspector; lower rank table with scores explicitly marked synthetic.
- Sampling screen: left lesson navigation, central probability bars and cumulative curve, right temperature/top-k/top-p sliders, bottom step trace and pseudocode; use clearly illustrative data.
- Agent screen: typed workflow canvas with approval node, right tool schema and permission inspector, bottom event trace; label mock execution; no external action success claims.
- Notes screen: wide readable article, math, collapsible code, embedded inline lab, right heading outline, optional lecture link and source cards.
- Mobile screen: 390 px conceptual width, stacked sections, touch-sized controls and no clipped matrix labels.
- Light version: shared neutral white surfaces and accessible blue/teal accents; retain layout and content hierarchy.
- Generated images are concept references only; implement with real components and computed data, never use a screenshot as the interface.

## 19 — Implementation milestones and handoff
- Milestone A: inspect platform, add stable route and registry entries, render original sample notes, verify links.
- Milestone B: implement pure sampling, cache, positional and quantization engines with fixtures.
- Milestone C: integrate shared attention, tokenizer and retrieval interfaces; build deterministic labs and traces.
- Milestone D: implement corpus, chunker, evidence ranking, local RAG extraction and evaluation.
- Milestone E: implement mock agent, prompt templates and architecture designer with safe export.
- Milestone F: author remaining notes, review sources, validate exercises and optional video links.
- Milestone G: optional runtime prototype behind feature flag; test on modest hardware before public availability.
- Milestone H: responsive, accessibility, security and static deployment tests; document remaining limitations.
- At each milestone list changed files, actual tests, bundle delta, unresolved assumptions and follow-up tasks.
- Do not parallelize agents on the same files; separate content, engines and UI ownership with agreed contracts.
- Definition of done: notes readable, supported controls functional, outputs reproducible within declared mode, citations traceable, no backend required and release gates documented.
- Independent review, full dataset/model verification, real browser performance and implementation remain pending at specification stage.

## 20 — Authored sample notes
- [[../Examples/GEN-Sampling]] — stable softmax, temperature and nucleus sampling.
- [[../Examples/GEN-KV-Cache]] — prefill/decode and cache memory.
- [[../Examples/GEN-Embeddings]] — cosine similarity and retrieval.
- [[../Examples/GEN-RAG]] — chunking, grounding and evaluation.
- [[../Examples/GEN-Agents]] — mock tool calling and authorization.
- [[../Examples/GEN-LoRA]] — low-rank updates and parameter estimates.
- [[../Examples/GEN-Quantization]] — symmetric toy quantization and error.
- [[../Examples/GEN-Diffusion]] — forward diffusion and oracle reconstruction.
