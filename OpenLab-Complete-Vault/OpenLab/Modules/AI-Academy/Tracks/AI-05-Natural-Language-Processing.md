# AI-05 — Natural Language Processing Academy

**Parent:** [[../../OL-11-Machine-Learning]]
**Status:** Detailed implementation proposal and draft curriculum; not implemented.
**Prerequisites:** AI-03 basics; AI-04 for neural topics.
**Cross-links:** AI-01 mathematics, AI-04 attention, AI-07 generative AI and retrieval.
**Date:** 2026-11-27

## 1. Implementation mission

Build a notes-first, frontend-only NLP learning track within OpenLab. Do not create a standalone application, backend, authentication service or paid API integration. Preserve all existing track and lesson IDs. Read the Academy master and shared UI/UX specification before modifying files.

- Teach classical NLP before neural NLP; allow direct access to advanced topics with explicit prerequisite links.
- Every note must explain intuition, notation, equations, intermediate computations, algorithmic assumptions, implementation and limitations.
- Treat notes as canonical; a lab is a companion, not a substitute for a lesson.
- Support English and Bangla content without requiring a model download.
- Use actual numerical traces for interactive tools; mark static illustrations, toy data and actual model inference distinctly.
- Reuse AI-04 attention and AI-01 similarity logic through stable shared interfaces; do not copy engines.
- Maintain keyboard-accessible tables alongside graphical token flows, matrices and charts.
- Default to local data; optional online videos and model assets require explicit user action.
- No secret keys in frontend bundles; no uploaded text sent to a remote inference endpoint.
- Preserve raw text and offset conventions; distinguish normalized text from the original.
- Save experiments and notes independently of optional inference runtime state.
- Export Markdown, JSON and selected CSV data with reproducibility settings.

## 2. Delivery plan and acceptance boundaries

| Phase | Scope | Gate |
|---|---|---|
| P0 | Lesson registry, reader, original notes, glossary, search | All 19 IDs resolve; draft labels accurate; reader works offline after assets cached |
| P1 | Unicode, preprocessing, tokenization, BPE, n-grams, TF-IDF, cosine | Known-answer tests, offset correctness, accessible traces |
| P2 | Classification, annotation, perplexity, retrieval, metrics | Reproducible fits and independent evaluation |
| P3 | Neural sequence/attention/encoder/translation/QA demonstrations | Distinguish toy computations and genuine inference |
| P4 | Optional model runtimes and multilingual extensions | License and device validation; no automatic downloads |

No phase is complete merely because its page renders. Publish only implemented, tested tools; leave future labs marked planned. Notes may be released independently of labs after editorial review. Advanced extension sections do not change existing lesson IDs.

## 3. Routes and information architecture

Use `/labs/ai/nlp` as a proposed track base, subject to the existing router contract. Centralize slugs and use canonical stable IDs for links.

| Relative route | Responsibility |
|---|---|
| `/` | Track overview, curriculum, continue reading |
| `/learn` | Filterable note catalog |
| `/learn/:lessonSlug` | Canonical lesson reader with table of contents |
| `/labs` | Lab catalog with release and runtime status |
| `/labs/:labSlug` | Shared lab shell with controls and output |
| `/text-studio` | Unicode, preprocessing and token tools |
| `/embeddings` | Vector comparison and projected map |
| `/retrieval` | Local corpus search and answer evidence |
| `/evaluation` | Task-specific metrics and report |
| `/bangla` | Multilingual curated learning entry point |
| `/resources` | Source and video registry |
| `/my-notes` | Local annotations and exported notes |

Deep links must restore selected lesson and permitted small settings without leaking private text into URLs. Invalid routes provide a recovery link. Browser back must restore page context. Resolve previous slugs via explicit redirects.

## 4. Content contract and lesson authoring

Follow [[../Templates/AI-Lesson-Template]]. Each note contains original explanation, prerequisites, mathematical derivation where relevant, worked example, pseudocode, from-scratch code, applications, limitations, practice, answer key, revision cards, references and review state.

- Use Markdown + KaTeX-compatible equations; support code highlighting without executing arbitrary code.
- Explain every symbol, dimension, unit and offset system before its first use.
- Include one beginner path and one engineering-depth section per lesson.
- Use real examples and small corpora created for OpenLab; avoid scraping user text or copyrighted datasets into lessons.
- Keep references linked to individual claims; record source title, URL, date and reuse rights separately.
- Prefer captions and text alternatives for figures; do not require animation for comprehension.
- Include a glossary entry for tokenizer, vocabulary, corpus, embedding, context, sequence, span, token ID, grapheme, logit, likelihood and perplexity.
- Provide English definitions with optional reviewed Bangla equivalents; never fabricate translations of technical terms as official terminology.
- Label Python examples as executed, untested or conceptual; do not imply browser package support from desktop execution.
- Questions progress from recall to calculations, debugging and research design; separate answers from questions.
- Link lab IDs even when planned; display planned status instead of dead or deceptive controls.
- User annotations are local overlays, never modifications to canonical lesson content.

## 5. Lesson and lab implementation specifications

The following 19 records are mandatory planning scope. Every numerical fixture must be implemented as a test independently of the renderer. Preserve exact lesson IDs.


### AI-05-L01 — Text and Unicode

- **Objective:** Inspect text at byte, UTF-16 code-unit, code-point and grapheme levels; explain why offsets differ.
- **Theory coverage:** UTF-8 encoding; Unicode scalar values; NFC/NFD; canonical vs compatibility equivalence; grapheme boundaries; Bengali combining signs and conjuncts.
- **Lab ID:** NLP-LAB-01 — Unicode Inspector
- **Editable inputs:** Editable English/Bangla/emoji text, normalization selector, granularity and index convention.
- **Result panels:** Show original and normalized strings, hex code points, UTF-8 byte counts, UTF-16 offsets and grapheme boundaries.
- **Reference computation:** Encode with TextEncoder; iterate code points; use Intl.Segmenter with capability check; retain original offsets and normalized offsets separately.
- **Animation sequence:** Read text → enumerate bytes → enumerate code points → segment → compare normalization.
- **Known-answer fixture:** e + U+0301 is two code points and three UTF-8 bytes; NFC é is one code point and two bytes; both have one grapheme.
- **Scientific limitation:** Never split Bengali text or emoji by UTF-16 code unit for visible highlighting. Runtime segmentation may differ by Unicode version.
- **Reading/reference:** UAX #29; UAX #15; Unicode conformance fixtures.
- **Note filename:** `AI-05-L01.md`; do not rename the stable lesson ID.
- **Interaction:** play/pause/step/back/reset for multistep traces; direct recompute for scalar controls.
- **Accessibility:** expose each step and output as a labelled table or text summary; use focus-visible controls and reduced motion.
- **Assessment:** require a manual worked example plus a misconception question based on the limitation above.
- **Release status:** planned lab until numerical, integration and accessibility gates pass.


### AI-05-L02 — Text preprocessing

- **Objective:** Design a reproducible, task-specific pipeline and explain information loss.
- **Theory coverage:** Case folding vs lowercasing; punctuation; whitespace; diacritics; stemming vs lemmatization; negation; URLs; train-only fitted transforms.
- **Lab ID:** NLP-LAB-02 — Pipeline Studio
- **Editable inputs:** Editable text, reorderable stages, explicit locale, stage enable switches, preserve-negation option.
- **Result panels:** Show stage diffs, removed spans, before/after token counts and reversible audit where possible.
- **Reference computation:** Each stage is a pure transform returning output plus mapping quality; keep raw source immutable; validate regex patterns and execution budgets.
- **Animation sequence:** Apply stage → display diff → inspect affected spans → continue or undo.
- **Known-answer fixture:** Lowercase then trim/collapse whitespace on "  NLP   Lab  " yields "nlp lab". Negation removal is off by default.
- **Scientific limitation:** Do not claim cleaning improves all tasks. Preserve capitalization for NER and negation for sentiment when useful.
- **Reading/reference:** Speech and Language Processing; Unicode normalization.
- **Note filename:** `AI-05-L02.md`; do not rename the stable lesson ID.
- **Interaction:** play/pause/step/back/reset for multistep traces; direct recompute for scalar controls.
- **Accessibility:** expose each step and output as a labelled table or text summary; use focus-visible controls and reduced motion.
- **Assessment:** require a manual worked example plus a misconception question based on the limitation above.
- **Release status:** planned lab until numerical, integration and accessibility gates pass.


### AI-05-L03 — Tokenization

- **Objective:** Compare segmentation methods and interpret token offsets and vocabulary effects.
- **Theory coverage:** Whitespace, regex, characters, bytes, graphemes, subwords, special tokens, padding, truncation, unknown tokens.
- **Lab ID:** NLP-LAB-03 — Tokenizer Comparator
- **Editable inputs:** Text, algorithm, locale, max token count and optional verified tokenizer artifact.
- **Result panels:** Side-by-side token chips, offsets, IDs when vocabulary exists, sequence length and decoded text.
- **Reference computation:** Use explicit offset unit; separate token segmentation from numerical encoding; distinguish illustrative tokenizer from model tokenizer.
- **Animation sequence:** Segment → map vocabulary → optionally add special tokens → truncate/pad → inspect.
- **Known-answer fixture:** Whitespace tokenization of "I love NLP" yields I, love, NLP; unknown token mapped only when vocabulary policy defines it.
- **Scientific limitation:** Never advertise model-specific token counts from a toy whitespace tokenizer.
- **Reading/reference:** Hugging Face tokenization algorithms; UAX #29.
- **Note filename:** `AI-05-L03.md`; do not rename the stable lesson ID.
- **Interaction:** play/pause/step/back/reset for multistep traces; direct recompute for scalar controls.
- **Accessibility:** expose each step and output as a labelled table or text summary; use focus-visible controls and reduced motion.
- **Assessment:** require a manual worked example plus a misconception question based on the limitation above.
- **Release status:** planned lab until numerical, integration and accessibility gates pass.


### AI-05-L04 — BPE and WordPiece

- **Objective:** Explain why frequent subword units reduce vocabulary pressure; distinguish training objectives and encoding.
- **Theory coverage:** Pair frequency, weighted corpus counts, merge ranks, deterministic tie rules, WordPiece score illustration, longest-match encoding, unknown policy.
- **Lab ID:** NLP-LAB-04 — Subword Training Lab
- **Editable inputs:** Tiny corpus, initial symbols, maximum merges, algorithm and deterministic tie policy.
- **Result panels:** Show corpus symbol lists, pair counts, selected merge, evolving vocabulary and encoding trace.
- **Reference computation:** For toy BPE count adjacent symbol pairs weighted by word frequency; choose max count with lexical tie break; merge nonoverlapping occurrences within words. WordPiece demo uses labelled simplified scoring and greedy longest match.
- **Animation sequence:** Count → rank → select → replace → update vocabulary → encode.
- **Known-answer fixture:** Corpus ab ab ac: first BPE merge a+b (count 2), then ab becomes one symbol in the two occurrences.
- **Scientific limitation:** Toy character-level BPE is not GPT byte-level BPE. Real WordPiece training details depend on implementation.
- **Reading/reference:** Hugging Face tokenizer summary and course.
- **Note filename:** `AI-05-L04.md`; do not rename the stable lesson ID.
- **Interaction:** play/pause/step/back/reset for multistep traces; direct recompute for scalar controls.
- **Accessibility:** expose each step and output as a labelled table or text summary; use focus-visible controls and reduced motion.
- **Assessment:** require a manual worked example plus a misconception question based on the limitation above.
- **Release status:** planned lab until numerical, integration and accessibility gates pass.


### AI-05-L05 — N-grams

- **Objective:** Compute conditional next-token distributions and explain sparsity.
- **Theory coverage:** Unigram/bigram/trigram, BOS/EOS, MLE, add-k smoothing, backoff, train vocabulary and OOV.
- **Lab ID:** NLP-LAB-05 — N-gram Counter
- **Editable inputs:** Small corpus, n=1..4, smoothing alpha, prefix and vocabulary.
- **Result panels:** Count table, context tree, probability bars, generation trace with seed and log probabilities.
- **Reference computation:** Use fixed train vocabulary incl. EOS/UNK as configured; P(w|h)=(C(h,w)+alpha)/(C(h)+alpha*V); unseen unsmoothed context is undefined.
- **Animation sequence:** Tokenize → collect counts → select context → normalize → sample or argmax.
- **Known-answer fixture:** Context I followed by like twice and study once; MLE probabilities 2/3 and 1/3.
- **Scientific limitation:** Do not normalize over only observed continuations when smoothing uses full vocabulary.
- **Reading/reference:** Speech and Language Processing, language modeling chapters.
- **Note filename:** `AI-05-L05.md`; do not rename the stable lesson ID.
- **Interaction:** play/pause/step/back/reset for multistep traces; direct recompute for scalar controls.
- **Accessibility:** expose each step and output as a labelled table or text summary; use focus-visible controls and reduced motion.
- **Assessment:** require a manual worked example plus a misconception question based on the limitation above.
- **Release status:** planned lab until numerical, integration and accessibility gates pass.


### AI-05-L06 — Bag of words and TF-IDF

- **Objective:** Build document-term matrices and explain weighting and lexical matching.
- **Theory coverage:** Count vectors, binary presence, TF variants, document frequency, smoothed IDF, L2 norm, sparse storage.
- **Lab ID:** NLP-LAB-06 — TF-IDF Matrix Studio
- **Editable inputs:** 2–30 documents, token policy, raw/normalized TF, smooth IDF, vector normalization and query.
- **Result panels:** Vocabulary, count matrix, DF, IDF vector, weighted matrix, cosine-ranked documents.
- **Reference computation:** Default TF raw count; IDF=ln((1+N)/(1+df))+1; fit on corpus/training only; query uses same vocabulary and IDF.
- **Animation sequence:** Fit vocabulary → count → compute DF → weight → normalize → rank.
- **Known-answer fixture:** Docs "cat cat dog", "dog bird": df(dog)=2, IDF(dog)=1; IDF(cat)=1+ln(3/2).
- **Scientific limitation:** Empty vectors have undefined cosine; surface no-match instead of NaN.
- **Reading/reference:** scikit-learn text feature extraction; SLP retrieval.
- **Note filename:** `AI-05-L06.md`; do not rename the stable lesson ID.
- **Interaction:** play/pause/step/back/reset for multistep traces; direct recompute for scalar controls.
- **Accessibility:** expose each step and output as a labelled table or text summary; use focus-visible controls and reduced motion.
- **Assessment:** require a manual worked example plus a misconception question based on the limitation above.
- **Release status:** planned lab until numerical, integration and accessibility gates pass.


### AI-05-L07 — Word embeddings

- **Objective:** Interpret dense vectors and similarity without assuming axes have intrinsic semantic labels.
- **Theory coverage:** Distributional hypothesis, static vs contextual embeddings, dot product, cosine, Euclidean distance, normalization, PCA projection.
- **Lab ID:** NLP-LAB-07 — Embedding Map
- **Editable inputs:** Toy 2D vectors or explicit licensed model vectors, query, metric, normalization and projection.
- **Result panels:** Vector table, angles, neighbor rankings, projection warning and zero-vector status.
- **Reference computation:** Use exact full-dimensional similarity; projection for display only; guard zero norms; deterministic tie order.
- **Animation sequence:** Select vector → compute similarities → sort → display projected coordinates.
- **Known-answer fixture:** a=(1,0), b=(1,1), c=(-1,0): cos(a,b)=1/sqrt(2), cos(a,c)=-1.
- **Scientific limitation:** Toy vectors illustrate geometry, not empirical semantic facts.
- **Reading/reference:** SLP embeddings; AI-01 vector geometry.
- **Note filename:** `AI-05-L07.md`; do not rename the stable lesson ID.
- **Interaction:** play/pause/step/back/reset for multistep traces; direct recompute for scalar controls.
- **Accessibility:** expose each step and output as a labelled table or text summary; use focus-visible controls and reduced motion.
- **Assessment:** require a manual worked example plus a misconception question based on the limitation above.
- **Release status:** planned lab until numerical, integration and accessibility gates pass.


### AI-05-L08 — Word2Vec and GloVe

- **Objective:** Explain how context and co-occurrence create training signals.
- **Theory coverage:** CBOW, skip-gram, context windows, negative sampling objective, GloVe weighted log co-occurrence, subsampling.
- **Lab ID:** NLP-LAB-08 — Context and Objective Lab
- **Editable inputs:** Small token sequence, window radius, target/context pair, fixed toy vectors, negative examples.
- **Result panels:** Context arcs, pair ledger, co-occurrence heatmap, sigmoid scores and local loss terms.
- **Reference computation:** Generate explicit ordered positive pairs; exclude center by index; compute stable logistic losses for selected positive/negative pairs; show GloVe terms only for X>0.
- **Animation sequence:** Slide window → create pairs → calculate scores → inspect loss → optionally update tiny model.
- **Known-answer fixture:** Sequence a b c, radius 1 produces (a,b),(b,a),(b,c),(c,b); positive dot zero loss ln(2).
- **Scientific limitation:** A tiny context example is not a pretrained semantic embedding model; do not fake convergence.
- **Reading/reference:** Mikolov et al.; Pennington et al.; SLP.
- **Note filename:** `AI-05-L08.md`; do not rename the stable lesson ID.
- **Interaction:** play/pause/step/back/reset for multistep traces; direct recompute for scalar controls.
- **Accessibility:** expose each step and output as a labelled table or text summary; use focus-visible controls and reduced motion.
- **Assessment:** require a manual worked example plus a misconception question based on the limitation above.
- **Release status:** planned lab until numerical, integration and accessibility gates pass.


### AI-05-L09 — Text classification

- **Objective:** Train and evaluate a simple classifier with no held-out leakage.
- **Theory coverage:** Labels, sentiment, multinomial Naive Bayes, additive smoothing, log scores, train/test separation, imbalance, domain shift.
- **Lab ID:** NLP-LAB-09 — Local Classifier
- **Editable inputs:** Small labelled corpus, fixed split, smoothing, test sentence, class threshold.
- **Result panels:** Vocabulary, per-class counts, log-priors, token contributions, prediction and confusion matrix.
- **Reference computation:** Fit training-only vocabulary and counts; add-alpha likelihoods; sum log probabilities; normalize with log-sum-exp if reporting posterior.
- **Animation sequence:** Split → fit → inspect likelihoods → predict → evaluate held-out.
- **Known-answer fixture:** Positive "good good", negative "bad bad", alpha=1, equal priors, vocabulary {good,bad}: P(good|positive)=3/4; negative=1/4.
- **Scientific limitation:** Negation, sarcasm and shifts break simple bag-of-words classifiers; not a reliable judgment of people.
- **Reading/reference:** SLP text classification; scikit-learn Naive Bayes.
- **Note filename:** `AI-05-L09.md`; do not rename the stable lesson ID.
- **Interaction:** play/pause/step/back/reset for multistep traces; direct recompute for scalar controls.
- **Accessibility:** expose each step and output as a labelled table or text summary; use focus-visible controls and reduced motion.
- **Assessment:** require a manual worked example plus a misconception question based on the limitation above.
- **Release status:** planned lab until numerical, integration and accessibility gates pass.


### AI-05-L10 — Sequence labeling

- **Objective:** Annotate entities and POS tags with exact token/span alignment.
- **Theory coverage:** BIO/BIOES, POS vs NER, nested entities, character spans, token alignment, exact entity metrics.
- **Lab ID:** NLP-LAB-10 — Annotation Studio
- **Editable inputs:** Text, token boundaries, tag scheme, manual labels and optional model output.
- **Result panels:** Inline spans, tag table, invalid transitions, boundary differences and exact-match metrics.
- **Reference computation:** Store half-open offsets with declared unit; validate BIO sequence, reject invalid transitions or explicitly repair; convert tags to spans.
- **Animation sequence:** Tokenize → annotate → validate → reconstruct spans → compare.
- **Known-answer fixture:** Tokens New York shines with B-LOC,I-LOC,O yields entity token span [0,2).
- **Scientific limitation:** Subword tags require alignment rules; overlapping/nested annotation unsupported in basic BIO mode.
- **Reading/reference:** SLP sequence labeling; original annotation fixtures.
- **Note filename:** `AI-05-L10.md`; do not rename the stable lesson ID.
- **Interaction:** play/pause/step/back/reset for multistep traces; direct recompute for scalar controls.
- **Accessibility:** expose each step and output as a labelled table or text summary; use focus-visible controls and reduced motion.
- **Assessment:** require a manual worked example plus a misconception question based on the limitation above.
- **Release status:** planned lab until numerical, integration and accessibility gates pass.


### AI-05-L11 — Language modeling

- **Objective:** Distinguish next-token probability from text quality and compare perplexity under matched conditions.
- **Theory coverage:** Autoregressive factorization, log likelihood, cross entropy, perplexity, teacher forcing, EOS, tokenization dependence.
- **Lab ID:** NLP-LAB-11 — Probability and Perplexity Lab
- **Editable inputs:** Fixed sequence, editable distributions or selected conditional probabilities, log base and EOS policy.
- **Result panels:** Probability bars, cumulative negative log likelihood, average NLL and perplexity.
- **Reference computation:** NLL=-sum ln p; PPL=exp(NLL/N); p=0 gives infinite loss; validate normalized distributions when provided.
- **Animation sequence:** Select target → inspect p → accumulate loss → average → exponentiate.
- **Known-answer fixture:** Target probabilities 0.5,0.25 yield PPL=sqrt(8)≈2.828427.
- **Scientific limitation:** Do not compare perplexity across tokenizers or inconsistent evaluation sets without qualification.
- **Reading/reference:** SLP language modeling; AI-01 information theory.
- **Note filename:** `AI-05-L11.md`; do not rename the stable lesson ID.
- **Interaction:** play/pause/step/back/reset for multistep traces; direct recompute for scalar controls.
- **Accessibility:** expose each step and output as a labelled table or text summary; use focus-visible controls and reduced motion.
- **Assessment:** require a manual worked example plus a misconception question based on the limitation above.
- **Release status:** planned lab until numerical, integration and accessibility gates pass.


### AI-05-L12 — Sequence-to-sequence

- **Objective:** Trace source encoding, decoder conditioning and output token selection.
- **Theory coverage:** Encoder/decoder, teacher forcing vs autoregressive inference, BOS/EOS, masking, beam search, exposure bias.
- **Lab ID:** NLP-LAB-12 — Encoder-Decoder Trace
- **Editable inputs:** Short source and target, toy conditional distributions, teacher forcing switch, beam width.
- **Result panels:** Source states, decoder input, candidate probabilities, cumulative log score and completed hypotheses.
- **Reference computation:** Use deterministic toy distributions; beam maintains cumulative log probability; finished EOS hypotheses do not expand; optional length penalty labelled.
- **Animation sequence:** Encode source → start BOS → expand → prune → stop at EOS or cap.
- **Known-answer fixture:** Paths with probabilities 0.6*0.5 and 0.4*0.9 rank second above first by joint probability 0.36>0.30.
- **Scientific limitation:** Toy alignment is not translation inference. Never show fabricated model outputs as genuine.
- **Reading/reference:** SLP sequence models; AI-04 recurrent networks.
- **Note filename:** `AI-05-L12.md`; do not rename the stable lesson ID.
- **Interaction:** play/pause/step/back/reset for multistep traces; direct recompute for scalar controls.
- **Accessibility:** expose each step and output as a labelled table or text summary; use focus-visible controls and reduced motion.
- **Assessment:** require a manual worked example plus a misconception question based on the limitation above.
- **Release status:** planned lab until numerical, integration and accessibility gates pass.


### AI-05-L13 — Attention in NLP

- **Objective:** Compute attention weights and explain their role and interpretation limits.
- **Theory coverage:** Q/K/V shapes, scaled dot product, additive masks, stable softmax, cross-attention, causal vs padding masks.
- **Lab ID:** NLP-LAB-13 — Token Attention Lab
- **Editable inputs:** Tiny Q,K,V tensors, mask editor, selected query and display precision.
- **Result panels:** Score matrix, scale, masked cells, row-wise weights, weighted value output and token links.
- **Reference computation:** Reuse AI-04 attention core; apply masks before stable softmax; all-masked row invalid or explicitly zero by contract.
- **Animation sequence:** Dot product → divide by sqrt(dk) → mask → softmax → weighted sum.
- **Known-answer fixture:** Q=(0,0), K rows arbitrary, V=(2,4),(6,8): equal weights and output (4,6).
- **Scientific limitation:** Attention weights do not automatically constitute faithful explanations.
- **Reading/reference:** Attention Is All You Need; AI-04 attention note.
- **Note filename:** `AI-05-L13.md`; do not rename the stable lesson ID.
- **Interaction:** play/pause/step/back/reset for multistep traces; direct recompute for scalar controls.
- **Accessibility:** expose each step and output as a labelled table or text summary; use focus-visible controls and reduced motion.
- **Assessment:** require a manual worked example plus a misconception question based on the limitation above.
- **Release status:** planned lab until numerical, integration and accessibility gates pass.


### AI-05-L14 — Transformer encoders

- **Objective:** Explain bidirectional context and distinguish masked training from inference.
- **Theory coverage:** Token and position representations, encoder self-attention, FFN, residuals, LayerNorm, MLM, contextual embeddings.
- **Lab ID:** NLP-LAB-14 — Encoder Block Explorer
- **Editable inputs:** Tiny tokens and matrices, masked token selector, pre/post norm choice when implemented.
- **Result panels:** Tensor shapes, padding mask, per-layer states, residual routes and illustrative masked objective.
- **Reference computation:** Reuse neural layers; explicitly define architecture variant; no pretrained BERT claim for toy matrices; optional pinned real model adapter.
- **Animation sequence:** Embed → attend → residual/norm → FFN → residual/norm → output.
- **Known-answer fixture:** A padding key masked for a valid query receives zero attention weight; output tensor length equals input token count.
- **Scientific limitation:** BERT representations are contextual; masked LM objective differs from causal next-token modeling.
- **Reading/reference:** BERT paper; AI-04 transformer chapter.
- **Note filename:** `AI-05-L14.md`; do not rename the stable lesson ID.
- **Interaction:** play/pause/step/back/reset for multistep traces; direct recompute for scalar controls.
- **Accessibility:** expose each step and output as a labelled table or text summary; use focus-visible controls and reduced motion.
- **Assessment:** require a manual worked example plus a misconception question based on the limitation above.
- **Release status:** planned lab until numerical, integration and accessibility gates pass.


### AI-05-L15 — Machine translation

- **Objective:** Understand conditional generation and evaluate translations without overstating metrics.
- **Theory coverage:** Parallel corpora, source/target tokenization, decoding, beam search, BLEU modified precision, brevity penalty, chrF and human review.
- **Lab ID:** NLP-LAB-15 — Translation Evaluation Lab
- **Editable inputs:** User-supplied candidate/reference strings; n-gram order; smoothing setting; optional local model.
- **Result panels:** Matched clipped counts, lengths, precision terms, brevity penalty, score and qualitative error labels.
- **Reference computation:** For educational BLEU display explicit sentence/corpus variant; clipped counts and closest reference length; handle zero precisions and short texts.
- **Animation sequence:** Tokenize → count → clip → compute precisions → brevity penalty → score.
- **Known-answer fixture:** Identical 4-token candidate/reference with n=1..4 produces BLEU 1 under unsmoothed exact-token variant.
- **Scientific limitation:** BLEU is not semantic correctness; no real translation claims without running an actual model.
- **Reading/reference:** Papineni et al. BLEU; SLP machine translation.
- **Note filename:** `AI-05-L15.md`; do not rename the stable lesson ID.
- **Interaction:** play/pause/step/back/reset for multistep traces; direct recompute for scalar controls.
- **Accessibility:** expose each step and output as a labelled table or text summary; use focus-visible controls and reduced motion.
- **Assessment:** require a manual worked example plus a misconception question based on the limitation above.
- **Release status:** planned lab until numerical, integration and accessibility gates pass.


### AI-05-L16 — Text retrieval

- **Objective:** Compare lexical and dense retrieval, and evaluate ranked results.
- **Theory coverage:** Inverted index, TF-IDF, BM25, dense cosine search, chunking, top-k, MRR, recall@k, nDCG.
- **Lab ID:** NLP-LAB-16 — Retrieval Studio
- **Editable inputs:** Local corpus, query, lexical/dense mode, BM25 k1,b, k, optional relevance labels.
- **Result panels:** Term postings, score contributions, rankings, snippets and retrieval metrics.
- **Reference computation:** BM25 use nonnegative IDF ln(1+(N-df+.5)/(df+.5)); average document length >0; no-query match zero; dense mode separate model adapter.
- **Animation sequence:** Index → query tokenize → score → stable rank → inspect relevance.
- **Known-answer fixture:** Two equal-length docs "cat" and "dog"; query cat scores first >0 and second 0.
- **Scientific limitation:** Retrieval relevance is not proof of answer truth; dense models require license and download consent.
- **Reading/reference:** SLP information retrieval and RAG; AI-07 cross-link.
- **Note filename:** `AI-05-L16.md`; do not rename the stable lesson ID.
- **Interaction:** play/pause/step/back/reset for multistep traces; direct recompute for scalar controls.
- **Accessibility:** expose each step and output as a labelled table or text summary; use focus-visible controls and reduced motion.
- **Assessment:** require a manual worked example plus a misconception question based on the limitation above.
- **Release status:** planned lab until numerical, integration and accessibility gates pass.


### AI-05-L17 — Question answering

- **Objective:** Distinguish extractive answers, retrieval and generative response workflows.
- **Theory coverage:** Context passage, span start/end, no-answer, exact match, token F1, source grounding, unanswerable questions.
- **Lab ID:** NLP-LAB-17 — Answer Span Studio
- **Editable inputs:** Local passage, question, reference spans, manual or actual model candidate and no-answer option.
- **Result panels:** Highlighted source span, offset table, answer candidates and evaluation breakdown.
- **Reference computation:** Slice using canonical offsets; enforce valid start/end and token alignment; exact match and token multiset F1 with explicit normalization.
- **Animation sequence:** Retrieve/select context → locate span → validate → evaluate.
- **Known-answer fixture:** Reference "New York", predicted "York": exact match 0, precision 1, recall .5, F1 2/3.
- **Scientific limitation:** Do not invent answers outside supplied text; distinguish model confidence from correctness.
- **Reading/reference:** SLP question answering; SQuAD-style evaluation.
- **Note filename:** `AI-05-L17.md`; do not rename the stable lesson ID.
- **Interaction:** play/pause/step/back/reset for multistep traces; direct recompute for scalar controls.
- **Accessibility:** expose each step and output as a labelled table or text summary; use focus-visible controls and reduced motion.
- **Assessment:** require a manual worked example plus a misconception question based on the limitation above.
- **Release status:** planned lab until numerical, integration and accessibility gates pass.


### AI-05-L18 — Multilingual NLP

- **Objective:** Handle Bangla and English scripts correctly and assess cross-language limitations.
- **Theory coverage:** Bengali vowel signs, virama, conjuncts, ZWJ/ZWNJ, Bengali digits, punctuation, Romanized Bangla, code mixing, morphological variation.
- **Lab ID:** NLP-LAB-18 — Bangla Language Studio
- **Editable inputs:** Bangla/English/code-mixed text; normalization policy; locale; optional script-aware tokenizer; annotated sample.
- **Result panels:** Code-point and grapheme display, normalization diff, token boundaries, optional transliteration candidate and per-language metric breakdown.
- **Reference computation:** Reuse Unicode inspector; no blind mark removal or joiner deletion; explicit reversible digit mapping option; transliteration labelled lossy; user-reviewed examples.
- **Animation sequence:** Inspect → normalize → segment → annotate → compare.
- **Known-answer fixture:** বাংলা round-trips through UTF-8; ১২৩ maps to 123 only with explicit digit conversion; original retained.
- **Scientific limitation:** No universal Bangla stemming rules or automatic translation quality assumptions. Obtain native-speaker review.
- **Reading/reference:** UAX #29; Unicode data; curated Bengali resources with licences verified.
- **Note filename:** `AI-05-L18.md`; do not rename the stable lesson ID.
- **Interaction:** play/pause/step/back/reset for multistep traces; direct recompute for scalar controls.
- **Accessibility:** expose each step and output as a labelled table or text summary; use focus-visible controls and reduced motion.
- **Assessment:** require a manual worked example plus a misconception question based on the limitation above.
- **Release status:** planned lab until numerical, integration and accessibility gates pass.


### AI-05-L19 — NLP evaluation

- **Objective:** Choose evaluation metrics consistent with the task and report uncertainty and data limitations.
- **Theory coverage:** Confusion matrix, macro/micro F1, span metrics, perplexity, retrieval ranking, leakage, subgroup analysis, error taxonomy.
- **Lab ID:** NLP-LAB-19 — Evaluation Workbench
- **Editable inputs:** Gold and predicted labels/spans/rankings, metric mode, per-class denominators, subgroup labels if appropriate.
- **Result panels:** Counts, confusion matrix, metric formulas, support, undefined cases and error examples.
- **Reference computation:** Use strict label/span matching; micro aggregates counts; macro average declared labels; report zero division policy; no leakage from train examples.
- **Animation sequence:** Validate → count → compute → compare groups → export report.
- **Known-answer fixture:** TP=2 FP=1 FN=1 yields precision=recall=F1=2/3.
- **Scientific limitation:** Small subgroup scores are unstable; do not claim fairness from one metric.
- **Reading/reference:** SLP evaluation; scikit-learn metrics; AI-03 validation.
- **Note filename:** `AI-05-L19.md`; do not rename the stable lesson ID.
- **Interaction:** play/pause/step/back/reset for multistep traces; direct recompute for scalar controls.
- **Accessibility:** expose each step and output as a labelled table or text summary; use focus-visible controls and reduced motion.
- **Assessment:** require a manual worked example plus a misconception question based on the limitation above.
- **Release status:** planned lab until numerical, integration and accessibility gates pass.

## 6. Shared visual system

Use OpenLab CSS variables and CSS Modules. No new global theme or duplicated design system. Keep compact scientific styling, restrained 4–8px corners and high-contrast text.

| Surface | Desktop | Tablet | Mobile |
|---|---|---|---|
| Header | 64px | 64px | 56px |
| Curriculum sidebar | 224px | Drawer | Drawer |
| Reader content | 720–880px preferred | Fluid | Full width |
| Lab inspector | 320px | Collapsible | Stacked |
| Body typography | 16px / 1.65 | Same | Same |
| Code and matrices | 13–14px monospace | Scroll locally | Scroll locally |
| Touch controls | 44px minimum target preferred | 44px | 44px |

- Reader layout: left curriculum, center article, right headings and related links; collapse right rail before shrinking body.
- Display learning objectives above article, reading progress unobtrusively, draft/review metadata near title.
- Keep code horizontal scrolling contained; wrap prose and provide copy controls with accessible names.
- Lab layout: top breadcrumb, left inputs, center trace/canvas, right inspector, bottom timeline and metrics.
- Preserve a stable canvas height during playback; no shifting labels or animated layout jumps.
- Use token chips with consistent padding and labels, whitespace indicator toggle, and explicit special-token styling.
- Selected token, current operation, masked token, unknown token and error are different semantic states, not just colors.
- Use native Bengali shaping and a verified Bengali-compatible font fallback. Never force Latin letter spacing onto Bengali text.
- Maintain direction metadata for future RTL languages; use logical CSS properties.
- Matrices use labelled row/column axes, a numeric display toggle and keyboard focus for selected cell.
- Heatmaps include a legend and numeric table; avoid implying attention equals explanatory importance.
- Chart axes, units, normalization and sample size appear in labels.
- Test light/dark/system themes and real contrast, not just palette screenshots.

## 7. Interaction and animation protocol

Every engine returns a deterministic result and optional trace. Renderer never decides which token merges, which class wins or which metric value to display.

```ts
export type OffsetUnit = 'utf16' | 'codePoint' | 'utf8Byte';
export type TextSpan = { start: number; end: number; unit: OffsetUnit; sourceId: string };
export type Token = {
  text: string;
  span: TextSpan | null; // null for injected special tokens
  id: number | null;
  kind: 'normal' | 'special' | 'unknown' | 'padding';
};
export type TraceEvent<T> = {
  seq: number;
  stage: string;
  message: string;
  snapshot: T;
  activeIds: readonly string[];
};
export type RunResult<T, S> = {
  result: T;
  trace: readonly TraceEvent<S>[];
  warnings: readonly string[];
  engineVersion: string;
  seed?: number;
};
```

- Choose immutable snapshots for small demos; use bounded checkpoints and deltas if traces become large.
- Step forward updates result highlights, explanation, code line and counters together.
- Step backward restores the earlier snapshot, not an inverse guess.
- Timeline scrub pauses playback and selects a valid event index.
- Changing inputs cancels the current trace, increments run ID and clears stale output.
- Play is never automatic on article load; stop on route change or visibility loss.
- Speed changes presentation only, not algorithm outcome.
- Reduced motion uses discrete state transitions without moving elements.
- Announce important step summaries politely, not every rapid frame.
- Offer compare mode only when algorithms share compatible inputs; identify differing vocabulary or normalization.

## 8. Data schemas and provenance

```ts
export type LessonRecord = {
  id: string; trackId: 'AI-05'; slug: string; title: string;
  objectives: string[]; prerequisites: string[]; related: string[];
  notePath: string; labIds: string[]; resourceIds: string[];
  reviewState: 'draft' | 'reviewed' | 'published';
  version: string; locale: string;
};
export type CorpusDocument = {
  id: string; title: string; text: string; locale: string;
  label?: string; partition?: 'train' | 'validation' | 'test';
  sourceId?: string;
};
export type Corpus = {
  id: string; name: string; documents: CorpusDocument[];
  provenance: 'synthetic' | 'user' | 'licensed';
  license?: string; version: string;
};
export type ResourceRecord = {
  id: string; title: string; url: string; creator: string;
  kind: 'paper' | 'book' | 'docs' | 'video' | 'dataset';
  checkedOn: string | null; license: string | null;
  supports: string[]; embedAllowed: boolean | null;
};
export type ExperimentRecord = {
  id: string; schemaVersion: number; lessonId: string;
  labId: string; engineVersion: string; createdAt: string;
  inputs: unknown; outputs: unknown; seed?: number;
  runtime: 'toy' | 'computed' | 'pretrained';
};
```

Validate imports at runtime. Reject unknown schema versions gracefully or migrate explicitly. Distinguish private user data from redistributable corpus assets. Never assume a paper's public availability permits copying its text, dataset or figures.

## 9. Numerical and language-engine contracts

- `inspectUnicode(text, locale, normalization)` returns units, source offsets and supported segmentation metadata.
- `applyPipeline(raw, steps)` returns intermediate text and mapping status for every stage.
- `tokenize(text, config)` returns tokens with half-open source spans and explicitly declared offset unit.
- `trainToyBpe(corpus, options)` returns ordered merges, vocabulary and count trace.
- `encodeToyBpe(text, merges)` uses merge ranks learned on training corpus only.
- `fitNgram(corpus, n, vocabularyPolicy)` returns immutable conditional counts and vocabulary.
- `predictNgram(model, context, alpha)` returns valid distribution or explicit undefined-context status.
- `fitTfidf(documents, config)` returns vocabulary, document frequencies, IDF and matrix.
- `transformTfidf(model, text)` never refits vocabulary or IDF.
- `cosineSimilarity(a,b)` requires matching nonzero finite vector dimensions.
- `fitMultinomialNB(training, config)` stores class counts, vocabulary and smoothing policy.
- `predictMultinomialNB(model,text)` returns class log scores and normalized probabilities if supported.
- `decodeBIO(tokens,tags,policy)` validates tags and reconstructs half-open spans.
- `perplexity(probabilities)` returns finite number or explicit infinite/undefined state.
- `attention(Q,K,V,mask)` delegates to shared AI-04 implementation with shape validation.
- `rankBM25(index,query,config)` returns per-term contribution breakdown.
- `scoreAnswer(gold,prediction,config)` returns exact match, token precision/recall/F1 and normalization policy.
- `evaluateLabels(gold,predicted,labels,zeroPolicy)` returns support, confusion matrix, per-class and aggregate metrics.

Use Float64 reference arithmetic for tiny deterministic examples. Do not round before computing metrics. Treat NaN, invalid probabilities and undefined denominators as structured errors, not zeros unless the selected policy explicitly defines zero. Compare floating outputs with absolute/relative tolerances. Deterministic ties must be documented. Avoid `eval`, arbitrary code execution and unbounded user-provided regex execution.

## 10. Bengali and multilingual engineering

- Store files as UTF-8; verify byte round-trip for Bengali text, emoji and mixed scripts.
- Keep raw original text; show normalized text alongside it instead of destructive replacement.
- Support NFC/NFD comparison. NFKC/NFKD are compatibility transformations with separate warnings.
- Preserve Bengali vowel signs, virama, combining marks, joiners and punctuation unless an explicit task policy requires changes.
- Count UTF-16 units, Unicode code points and graphemes separately. Use capability-tested segmentation with explicit fallback limitations.
- Do not represent a grapheme cluster as one Unicode code point by assumption.
- Bengali digits may be mapped to ASCII digits only as an explicit optional transform, preserving raw text and documenting mapping.
- Provide language-labelled tiny examples: বাংলা, আমি বই পড়ি, and mixed "আজ NLP শিখি".
- Allow separate train and test corpora by language or domain. Report tokenization and model metrics separately where enough examples exist.
- Romanized Bangla transliteration is ambiguous; offer only reviewed examples or actual validated model output.
- POS and entity examples require native-speaker or qualified reviewer checks before publication.
- No blanket claim that English stopwords, stemming, sentence segmentation or normalization transfer correctly to Bengali.
- Future candidate dataset cards must specify variety, source, split, license, privacy status and benchmark limitations.

## 11. Model runtime strategy

Baseline labs use pure TypeScript; all lesson reading works without inference libraries. Optional adapters are lazy loaded and explicitly enabled.

- Candidate: Transformers.js for compatible pretrained ONNX models in browser; verify task, model revision, tokenizer, dtype and runtime support at implementation.
- Candidate: Web Worker for CPU engines; use WebGPU only where available and tested, with compatible fallback where feasible.
- Candidate: Pyodide for curated Python examples; require package-specific browser testing and resource limits.
- Show download size estimate, source, revision, license and device requirements before model download; if size unknown, state unknown.
- Expose load progress, cancel, model disposal, cache management and failure recovery. Never claim cancel guarantees cleanup unless verified.
- No automatic external inference or fallback sending private text to a remote service.
- Separate toy visualization results from genuine pretrained predictions with conspicuous labels.
- Never fabricate token IDs, embedding vectors, translated strings, confidence or model metrics.
- Use model cards to define supported languages and task limitations. Do not assume Bangla support from a multilingual name.
- Inference exports record model revision, tokenizer config, runtime, dtype and input preprocessing.
- Do not attempt large LLM training or full production translation training inside the browser.

## 12. Video and reference library

Use external resources to reinforce notes, not replace them. Proposed source registry:

| ID | Resource | URL | Purpose |
|---|---|---|---|
| NLP-R01 | Jurafsky & Martin, Speech and Language Processing | https://web.stanford.edu/~jurafsky/slp3/ | Core NLP reference |
| NLP-R02 | Unicode Text Segmentation | https://unicode.org/reports/tr29/ | Grapheme and boundary rules |
| NLP-R03 | Unicode Normalization | https://unicode.org/reports/tr15/ | Normalization semantics |
| NLP-R04 | Hugging Face tokenizer algorithms | https://huggingface.co/docs/transformers/en/tokenizer_summary | BPE, WordPiece and Unigram |
| NLP-R05 | Transformers.js | https://huggingface.co/docs/transformers.js/en/index | Optional browser inference |
| NLP-R06 | Stanford CS224N | https://web.stanford.edu/class/cs224n/ | Candidate lectures and course material |
| NLP-R07 | scikit-learn text features | https://scikit-learn.org/stable/modules/feature_extraction.html | TF-IDF reference |
| NLP-R08 | Attention Is All You Need | https://arxiv.org/abs/1706.03762 | Transformer foundations |
| NLP-R09 | BERT | https://arxiv.org/abs/1810.04805 | Encoder model |
| NLP-R10 | Word2Vec | https://arxiv.org/abs/1301.3781 | Distributed representations |
| NLP-R11 | GloVe | https://aclanthology.org/D14-1162/ | Co-occurrence embeddings |
| NLP-R12 | BLEU | https://aclanthology.org/P02-1040/ | Translation evaluation |

R01, R02, R04 and R05 were checked against public search results on 2026-11-27. Other links are candidate references, not individually verified in this authoring pass. Verify before publishing, record licenses and versions. Link to official video pages or permitted embeds only; do not copy transcripts or download videos. Click-to-load video with clear third-party network notice, fallback original link and optional captions where provider supports them. Do not invent video IDs, timestamps or durations.

## 13. Frontend file architecture

```text
features/ai-academy/tracks/nlp/
  manifest.ts
  routes.tsx
  content/
    lessons/AI-05-L01.md ... AI-05-L19.md
    lesson-registry.ts
    glossary.ts
    resources.ts
    corpora/
  pages/
    NlpOverviewPage.tsx
    NlpLessonPage.tsx
    NlpLabPage.tsx
    BanglaStudioPage.tsx
  components/
    TokenSequence.tsx
    OffsetInspector.tsx
    PipelineEditor.tsx
    VocabularyTable.tsx
    SparseMatrixView.tsx
    ContextWindowView.tsx
    SpanAnnotationEditor.tsx
    AttentionMatrixAdapter.tsx
    RankingResults.tsx
    MetricsBreakdown.tsx
  engines/
    unicode.ts
    preprocessing.ts
    tokenization.ts
    bpe.ts
    ngram.ts
    tfidf.ts
    similarity.ts
    contextPairs.ts
    naiveBayes.ts
    bio.ts
    perplexity.ts
    decoding.ts
    bleu.ts
    bm25.ts
    qaMetrics.ts
    evaluation.ts
  labs/
    registry.ts
    unicode-inspector/
    pipeline-studio/
    tokenizer-comparator/
    subword-training/
    ngram-counter/
    tfidf-matrix/
    embedding-map/
    context-objective/
    classifier/
    annotation/
    perplexity/
    encoder-decoder/
    token-attention/
    encoder-block/
    translation-evaluation/
    retrieval/
    answer-span/
    bangla/
    evaluation/
  workers/
    nlp.worker.ts
    protocol.ts
  runtime/
    model-adapter.ts
    runtime-capabilities.ts
  storage/
    experiment-repository.ts
    import-export.ts
  tests/
    fixtures/
    engines/
    integration/
```

Adapt names to actual repository architecture without creating duplicate global helpers. Thin pages coordinate feature components. Engines remain DOM-free. Runtime and worker imports must not load on lesson reading routes. Test fixtures use tiny original corpora.

## 14. Persistence, privacy and security

- Store user notes in existing Academy local storage abstraction; structured corpora and experiments in IndexedDB.
- Namespaced schema versions and migrations; handle quota, corruption, private-mode storage limitations.
- Ask before persisting imported private corpora; session-only option is default for untrusted text.
- Import accepts UTF-8 text, JSON and CSV with bounded size; reject binary, malformed and excessive inputs.
- Export raw corpus only after explicit selection; summaries exclude raw text by default.
- Sanitize Markdown render, escape imported text, disallow raw HTML and executable URLs.
- CSV exports protect spreadsheet formula injection with documented safe encoding.
- Worker messages carry run IDs, validated task IDs and bounded payloads; ignore stale messages.
- Clear caches, data and experiments independently; confirm destructive operations.
- No private corpus contents in analytics, logs, URLs or crash reports.
- Model assets fetched from allowlisted documented sources with explicit consent; license and revision recorded.
- If storage fails, keep current session usable and offer export.

## 15. Performance and device budgets

Proposed implementation targets, not measured results:

- Initial NLP reading route excludes model runtime, Pyodide and heavy visualization dependencies.
- Default text playground limit 20,000 UTF-16 units; toy BPE corpus ≤ 5,000 symbols and ≤ 100 merges.
- Default TF-IDF corpus ≤ 100 docs and 10,000 vocabulary entries; sparse representation preferred.
- Interactive displayed matrices ≤ 30×30 by default; paginate or virtualize larger results.
- Toy attention ≤ 32 tokens and small dimensions. Reject incompatible tensors before allocation.
- User imports initially ≤ 2 MiB; increase only after profiling and explicit warning.
- Long tasks move to workers, expose progress and cancellation, and leave UI responsive.
- Trace budget 2,000 events or memory budget established by measured device testing; truncate with explicit explanation, not fabricated final trace.
- Target 60fps for small animations and 30fps fallback; verify on integrated graphics and mobile hardware.
- Avoid blanket offline promise: first visit and optional uncached assets need network.
- Test slow network, offline after caching, WebGPU unavailable, low memory and storage quota.

## 16. Test and review matrix

All 19 per-lesson fixtures above are mandatory. Additional acceptance cases:

- [ ] NLP-T01 [UNICODE] NFC canonical equivalence; e + combining acute and é.
- [ ] NLP-T02 [UNICODE] Emoji supplementary code point differs from UTF-16 length.
- [ ] NLP-T03 [UNICODE] Bangla vowel signs and joiners round-trip without silent deletion.
- [ ] NLP-T04 [UNICODE] Empty string returns zero counts and no invalid offsets.
- [ ] NLP-T05 [UNICODE] Unsupported Intl.Segmenter shows fallback limitation.
- [ ] NLP-T06 [TOKEN] Repeated words retain distinct half-open offsets.
- [ ] NLP-T07 [TOKEN] Special tokens use null source span.
- [ ] NLP-T08 [TOKEN] Normalization offset mapping marked unavailable where ambiguous.
- [ ] NLP-T09 [BPE] Equal pair frequency uses documented lexical tie break.
- [ ] NLP-T10 [BPE] Repeated pair merges are nonoverlapping.
- [ ] NLP-T11 [BPE] Zero merge budget preserves original symbols.
- [ ] NLP-T12 [BPE] Unseen input follows declared unknown policy.
- [ ] NLP-T13 [NGRAM] Smoothed probabilities sum to one.
- [ ] NLP-T14 [NGRAM] Unseen unsmoothed context yields undefined status.
- [ ] NLP-T15 [NGRAM] Seeded sampling produces repeatable trace.
- [ ] NLP-T16 [TFIDF] Identical docs produce equal weights and stable tie order.
- [ ] NLP-T17 [TFIDF] Unseen query words do not expand vocabulary.
- [ ] NLP-T18 [TFIDF] Zero vector cosine reported undefined.
- [ ] NLP-T19 [CLASS] Held-out documents cannot affect vocabulary or IDF.
- [ ] NLP-T20 [CLASS] Log probability remains finite for long bounded input.
- [ ] NLP-T21 [CLASS] Empty class rejects fit or explicit unsupported status.
- [ ] NLP-T22 [SPAN] Invalid I-tag at sequence start detected.
- [ ] NLP-T23 [SPAN] Unicode offsets reconstruct exact original text.
- [ ] NLP-T24 [SPAN] Nested entities rejected by basic BIO mode.
- [ ] NLP-T25 [PPL] Zero target probability reports infinite loss.
- [ ] NLP-T26 [PPL] Empty sequence undefined; negative p rejected.
- [ ] NLP-T27 [ATTN] Masked keys weight zero.
- [ ] NLP-T28 [ATTN] All-masked query row handled by explicit policy.
- [ ] NLP-T29 [ATTN] Stable softmax on large finite logits.
- [ ] NLP-T30 [BEAM] EOS hypothesis not expanded.
- [ ] NLP-T31 [BEAM] Maximum length prevents unbounded decoding.
- [ ] NLP-T32 [BLEU] Short candidate and zero matches handle declared smoothing.
- [ ] NLP-T33 [RANK] No-match query returns zero scores with deterministic order.
- [ ] NLP-T34 [RANK] Empty corpus rejected.
- [ ] NLP-T35 [RANK] Recall@k and MRR use same relevance policy.
- [ ] NLP-T36 [QA] Exact answer gives F1=1 and exact match=1.
- [ ] NLP-T37 [QA] Duplicate tokens counted by multiset intersection.
- [ ] NLP-T38 [METRIC] Zero denominator policy displayed.
- [ ] NLP-T39 [METRIC] Macro and micro differ on imbalanced classes.
- [ ] NLP-T40 [METRIC] Unknown labels caught before aggregation.
- [ ] NLP-T41 [UI] Every implemented lab supports keyboard operation.
- [ ] NLP-T42 [UI] Reduced motion preserves exact trace state.
- [ ] NLP-T43 [UI] Mobile token chips wrap without clipping Bangla glyphs.
- [ ] NLP-T44 [UI] Light and dark matrix contrast checked.
- [ ] NLP-T45 [UI] Screen reader table alternative includes row and column labels.
- [ ] NLP-T46 [WORKER] Changing inputs cancels or discards stale results.
- [ ] NLP-T47 [STORAGE] Quota failure preserves session and offers export.
- [ ] NLP-T48 [PRIVACY] No private text sent to model download host.
- [ ] NLP-T49 [MODEL] Optional runtime failure leaves notes and baseline labs usable.
- [ ] NLP-T50 [IMPORT] Malformed and oversized files rejected gracefully.
- [ ] NLP-T51 [SECURITY] Imported HTML displayed as text, not executed.
- [ ] NLP-T52 [EXPORT] CSV formula-like cells handled safely.
- [ ] NLP-T53 [ROUTE] Deep links and invalid slugs recover.
- [ ] NLP-T54 [OFFLINE] Cached notes work with model assets unavailable.
- [ ] NLP-T55 [CONTENT] All lesson IDs resolve and draft labels reflect actual status.

## 17. Reference image regeneration prompts

Create original design mockups; these are visual references, not verified model outputs. Use existing OpenLab typography, color tokens, 4–8px radii and clear scientific labels. Do not copy external product layouts pixel-for-pixel.

**Desktop notes + tokenizer:** 16:9 high-resolution UI concept, dark navy scientific interface, left curriculum sidebar with 19 topics, central lesson explaining subword tokenization with original short examples, BPE merge trace and vocabulary table, right inspector with stage details, bottom playback controls. English and Bengali text correctly shaped, realistic spacing, no people, no invented benchmark values.

**Bangla Unicode lab:** 16:9 light-theme variant, source and normalized text side by side, separate grapheme/code point/byte panels, explicit codepoint labels, table fallback, source-offset legend, compact control panel. Treat labels as placeholders until independently verified.

**Retrieval studio:** 16:9 desktop, local document collection, query field, ranked document list, BM25 contribution bars, matched-term highlights, answer span inspector and evidence panel. Clearly mark synthetic corpus.

**Mobile lesson:** portrait 9:16, article-first typography, collapsible curriculum drawer, accessible token chips that wrap, expandable formulas and lab control drawer; no crowded mini desktop UI.

## 18. Coding-agent execution contract

1. Inspect repository and existing OpenLab Academy contracts; report conflicts before introducing dependencies.
2. Preserve current IDs and draft notes. Do not alter other tracks unless shared integration is required and documented.
3. Implement lesson registry and reader first; author/review notes as independent deliverables.
4. Add Unicode, tokenization and TF-IDF engines with tests before graphical UI.
5. Add lab registry, reusable trace player and accessible static outputs.
6. Implement P1 and P2 labs in small vertical slices; each slice has testable computation and functional controls.
7. Reuse shared mathematical and attention engines; do not fork them into inconsistent copies.
8. Add optional models only after baseline acceptance and separate runtime validation.
9. Test with actual English and Bangla examples, not Latin placeholders alone.
10. Run available lint, typecheck, unit and browser tests; report commands and real results.
11. Record unimplemented features, unsupported model/runtime cases, dataset rights and technical debt.
12. Update OpenLab index and release status only after gates pass.

### Parallel work ownership

- Content agent owns Markdown notes, glossary, references and editorial checks.
- Engine agent owns pure algorithms, fixtures and trace protocol.
- UI agent owns track pages, module-specific components and responsive styling.
- Integration agent owns manifest/router changes, shared interface adjustments and acceptance tests.
- Agents must agree on schema contracts before editing and never concurrently edit the same file.

### Definition of done

- [ ] All 19 stable IDs resolve and content review state is honest.
- [ ] Each published note has worked examples, exercises, source records and limitations.
- [ ] All advertised labs compute actual results or are labelled illustrative.
- [ ] Numerical and Unicode fixtures pass; no NaN or fake model confidence.
- [ ] English/Bangla glyphs and offsets checked in supported browsers.
- [ ] No unexpected private data transfer, automatic model download or arbitrary code execution.
- [ ] Mobile, keyboard, screen reader and reduced motion tests recorded.
- [ ] Local persistence/import/export tested with failure handling.
- [ ] Offline note behavior and optional asset requirements accurately documented.
- [ ] Known limitations, licenses, dependencies and actual test commands recorded.

## 19. Original learning notes and next steps

Draft learning notes delivered with this specification:
- [[../Examples/NLP-Unicode-and-Bangla]] — AI-05-L01 / L18 supporting note.
- [[../Examples/NLP-BPE-Tokenization]] — AI-05-L04.
- [[../Examples/NLP-TFIDF]] — AI-05-L06.
- [[../Examples/NLP-Naive-Bayes]] — AI-05-L09.
- [[../Examples/NLP-BM25]] — AI-05-L16.
- [[../Examples/NLP-Evaluation]] — AI-05-L19.

These drafts are not equivalent to all 19 completed textbook chapters. Remaining lesson authoring, external technical review, source/license verification, browser testing and implementation are pending. Next proposed track: AI-06 Computer Vision.
