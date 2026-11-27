# AI-06 — Computer Vision Academy

**Parent:** [[../../OL-11-Machine-Learning]]  
**Status:** Detailed implementation proposal; sample notes drafted and numerical fixtures checked separately.  
**Prerequisites:** AI-01 matrix algebra; AI-04 for neural models.  
**Cross-links:** AI-03 evaluation, AI-04 convolution/attention, AI-07 generative vision, OL-06 algorithms.

## 01 — Coding-agent execution contract
- Read the parent Academy, platform architecture, shared design system and lesson template before editing.
- Inspect current repository; adapt proposed paths to the existing conventions without moving unrelated files.
- Implement a notes-first computer vision curriculum, not a generic dashboard with dummy controls.
- Preserve all 19 stable lesson IDs below and record extensions without renumbering.
- Use React + TypeScript + Vite, existing router, CSS Modules and shared CSS tokens by default.
- Keep every engine pure where possible; React components render state and dispatch actions.
- Keep optional model runtimes separate from core notes and deterministic laboratories.
- No backend, credentials, server uploads, paid API or mandatory login.
- No fabricated model results, metric scores, scientific claims or source records.
- Implement incrementally; report changed files, real test results and unresolved issues after each milestone.
- Preserve existing styles unless explicitly instructed to change them.
- Never silently install packages or change token colours.
- Mark all unimplemented labs visibly unavailable, not as functional mockups.

## 02 — Product scope and release stages
- Audience: CSE students, self-taught ML engineers and research learners.
- Primary deliverable: readable original Markdown notes and consistent worked examples.
- P0: registry, reader, math rendering, sources, practice questions and local annotations.
- P1: digital images, transforms, histogram, kernels, edges, morphology and threshold labs.
- P2: detection, segmentation, augmentation, evaluation and remote sensing toy data.
- P3: geometry, tracking, CNN tensor tracing and ViT tokenization.
- P4: optional compatible pretrained inference, advanced vision and research imports.
- OCR, stereo/depth, pose estimation, optical flow, U-Net and Mask R-CNN are extension lesson IDs; do not replace existing IDs.
- The public release can be smaller than the documented backlog, but note status must be honest.
- No claims of production computer vision accuracy, diagnosis, or reliable surveillance.

## 03 — Routes and user journeys
- `/ai/cv`: track landing with chapter progress and recently opened notes.
- `/ai/cv/notes/:lessonId`: canonical note route, stable deep links to headings.
- `/ai/cv/labs/:lessonId`: shared lab shell and lesson-specific controls.
- `/ai/cv/image-studio`: editable ordered processing pipeline and before/after views.
- `/ai/cv/detection`: bounding box playground and optional model mode.
- `/ai/cv/segmentation`: mask annotation, confusion overlay and metrics.
- `/ai/cv/models`: compatible runtime/model catalog and explicit download consent.
- `/ai/cv/remote-sensing`: synthetic multispectral rasters and research exercise.
- `/ai/cv/evaluation`: reusable metrics and failure slices.
- `/ai/cv/resources`: sources, curated videos and model licences.
- `/ai/cv/projects`: save, export and import reproducible local experiments.
- Notes must navigate to corresponding lab and back without losing reading position.
- Register deep-link fallback for static hosting; follow existing platform routing contract.

## 04 — Notes authoring standard
- Use [[../Templates/AI-Lesson-Template]]; explain intuition, formal theory and engineering practice.
- Include prerequisites and measurable objectives, glossary and mathematical symbol definitions.
- Include one small hand-worked example with intermediate values and exact assumptions.
- Include independently runnable Python/NumPy where appropriate and documented expected output.
- Explain practical library conventions and tensor shapes without requiring optional runtimes.
- Add at least two exercises with solutions, common mistakes, limits and research connections.
- Add one static accessible diagram and one interactive lab where meaningful.
- Use original prose; cite textbooks, papers, documentation and asset licence records.
- Each note can be exported to Obsidian as Markdown; retain headings and math delimiters.
- Do not mark notes reviewed merely because a snippet passes assertions.
- Curate external videos as optional click-to-load embeds or ordinary source links; no downloads/rehosting.
- Store publisher, exact URL, title, lesson relevance, language, captions, access check and licence status.
- All content remains understandable without a video or model download.

## 05 — Curriculum and laboratory contracts

### AI-06-L01 — Digital images

- **Learning outcomes:** Explain Sampling, quantization, HWC versus CHW, RGB, alpha, grayscale, HSV and linear-light versus sRGB; connect theory to image ingestion and feature preprocessing.
- **Required notes:** Define input/output quantities, units or shapes, formal assumptions and a hand-computed example; explain Sampling, quantization, HWC versus CHW, RGB, alpha, grayscale, HSV and linear-light versus sRGB.
- **Engine contract:** Decode into oriented RGBA8; compute normalized RGB and HSV per pixel; grayscale demo uses explicitly labelled luma coefficients.
- **Controls:** Pixel coordinate, channel, zoom, colour space, alpha background.
- **Trace:** Select pixel; show byte offset; reveal channels; convert; display scalar and swatch.
- **Canvas:** display source and output with synchronized zoom; highlight the active region, operation or token corresponding to the current trace event.
- **Inspector:** show exact values, indices, dimensions and operation settings for the current digital images step.
- **Playback:** pause, step forward/back, reset and seek; changing inputs invalidates the trace and cancels an active run.
- **Fixture:** RGB (255,0,0) maps to HSV (0°,1,1); 2×3 RGBA contains 24 bytes.
- **Limitations:** Hue is undefined for achromatic colours; do not treat encoded sRGB as linear radiance.
- **Exercise:** Compute byte offset for pixel (2,1) in width 4 RGBA.
- **Applied context:** Image ingestion and feature preprocessing.
- **Accessibility:** provide a textual event log, numeric tables and keyboard controls for the current operation; colour cannot be the sole signal.
- **Export:** input metadata, settings, results, trace summary and assumptions as versioned JSON and Markdown.
- **Gate:** matching fixture output, invalid-input test and reduced-motion state test must pass before release.

### AI-06-L02 — Image transforms

- **Learning outcomes:** Explain Forward/inverse mapping, nearest/bilinear sampling, pixel centers, affine transforms; connect theory to preprocessing and annotation tools.
- **Required notes:** Define input/output quantities, units or shapes, formal assumptions and a hand-computed example; explain Forward/inverse mapping, nearest/bilinear sampling, pixel centers, affine transforms.
- **Engine contract:** Inverse-map each output pixel; sample source with declared border policy; transform annotations with same geometry.
- **Controls:** Crop rectangle, rotation, scale, interpolation, fill.
- **Trace:** Build matrix; show inverse; select output pixel; reveal source neighbors and weights.
- **Canvas:** display source and output with synchronized zoom; highlight the active region, operation or token corresponding to the current trace event.
- **Inspector:** show exact values, indices, dimensions and operation settings for the current image transforms step.
- **Playback:** pause, step forward/back, reset and seek; changing inputs invalidates the trace and cancels an active run.
- **Fixture:** Bilinear center of [[0,10],[20,30]] equals 15.
- **Limitations:** Downsampling needs antialiasing; nearest for class labels; EXIF orientation only once.
- **Exercise:** Explain why forward mapping may leave holes.
- **Applied context:** Preprocessing and annotation tools.
- **Accessibility:** provide a textual event log, numeric tables and keyboard controls for the current operation; colour cannot be the sole signal.
- **Export:** input metadata, settings, results, trace summary and assumptions as versioned JSON and Markdown.
- **Gate:** matching fixture output, invalid-input test and reduced-motion state test must pass before release.

### AI-06-L03 — Histograms and contrast

- **Learning outcomes:** Explain Counts, CDF, contrast stretch, clipping, gamma and equalization; connect theory to low contrast image enhancement.
- **Required notes:** Define input/output quantities, units or shapes, formal assumptions and a hand-computed example; explain Counts, CDF, contrast stretch, clipping, gamma and equalization.
- **Engine contract:** Build 256-bin histogram; compute CDF; map values using cdf_min convention; preserve constant input.
- **Controls:** Channel, stretch endpoints, gamma, equalization toggle.
- **Trace:** Count bins; highlight selected bin; cumulative sum; show lookup table; map pixels.
- **Canvas:** display source and output with synchronized zoom; highlight the active region, operation or token corresponding to the current trace event.
- **Inspector:** show exact values, indices, dimensions and operation settings for the current histograms and contrast step.
- **Playback:** pause, step forward/back, reset and seek; changing inputs invalidates the trace and cancels an active run.
- **Fixture:** [0,0,255,255] gives two counts at 0 and 255; constant image preserved.
- **Limitations:** Do not independently equalize RGB channels without warning of hue shifts.
- **Exercise:** Compare stretch versus equalization on a bimodal histogram.
- **Applied context:** Low contrast image enhancement.
- **Accessibility:** provide a textual event log, numeric tables and keyboard controls for the current operation; colour cannot be the sole signal.
- **Export:** input metadata, settings, results, trace summary and assumptions as versioned JSON and Markdown.
- **Gate:** matching fixture output, invalid-input test and reduced-motion state test must pass before release.

### AI-06-L04 — Convolution and filtering

- **Learning outcomes:** Explain Cross-correlation versus convolution, padding, stride, dilation, smoothing and sharpening; connect theory to classical filtering and cnn foundations.
- **Required notes:** Define input/output quantities, units or shapes, formal assumptions and a hand-computed example; explain Cross-correlation versus convolution, padding, stride, dilation, smoothing and sharpening.
- **Engine contract:** Float accumulator; kernel flip optional; output size floor((N+2p-d(k-1)-1)/s)+1; explicit border modes.
- **Controls:** Kernel coefficients, normalize toggle, stride, padding, operation.
- **Trace:** Highlight window; multiply entries; accumulate; write float output; render clamped preview separately.
- **Canvas:** display source and output with synchronized zoom; highlight the active region, operation or token corresponding to the current trace event.
- **Inspector:** show exact values, indices, dimensions and operation settings for the current convolution and filtering step.
- **Playback:** pause, step forward/back, reset and seek; changing inputs invalidates the trace and cancels an active run.
- **Fixture:** 3×3 values 1..9 with all-ones kernel gives 45 (valid); mean gives 5.
- **Limitations:** Signed responses must not be clamped before subsequent calculations.
- **Exercise:** Calculate output dimensions for 7×7, kernel 3, stride 2, padding 1.
- **Applied context:** Classical filtering and CNN foundations.
- **Accessibility:** provide a textual event log, numeric tables and keyboard controls for the current operation; colour cannot be the sole signal.
- **Export:** input metadata, settings, results, trace summary and assumptions as versioned JSON and Markdown.
- **Gate:** matching fixture output, invalid-input test and reduced-motion state test must pass before release.

### AI-06-L05 — Edges and gradients

- **Learning outcomes:** Explain Finite differences, Sobel, gradient magnitude, orientation, nonmaximum suppression and Canny overview; connect theory to boundary detection and feature extraction.
- **Required notes:** Define input/output quantities, units or shapes, formal assumptions and a hand-computed example; explain Finite differences, Sobel, gradient magnitude, orientation, nonmaximum suppression and Canny overview.
- **Engine contract:** Apply Sobel correlation to grayscale float data; magnitude hypot(gx,gy); optional threshold; distinguish full Canny.
- **Controls:** Gradient component, magnitude, threshold, border policy.
- **Trace:** Calculate Gx and Gy; show vector; compute magnitude; threshold.
- **Canvas:** display source and output with synchronized zoom; highlight the active region, operation or token corresponding to the current trace event.
- **Inspector:** show exact values, indices, dimensions and operation settings for the current edges and gradients step.
- **Playback:** pause, step forward/back, reset and seek; changing inputs invalidates the trace and cancels an active run.
- **Fixture:** Constant image gives zero interior gradient; step from 0 to 10 gives Gx=40 at center.
- **Limitations:** Sobel orientation depends on screen y direction; noise affects gradients.
- **Exercise:** Predict edge map for a horizontal step.
- **Applied context:** Boundary detection and feature extraction.
- **Accessibility:** provide a textual event log, numeric tables and keyboard controls for the current operation; colour cannot be the sole signal.
- **Export:** input metadata, settings, results, trace summary and assumptions as versioned JSON and Markdown.
- **Gate:** matching fixture output, invalid-input test and reduced-motion state test must pass before release.

### AI-06-L06 — Morphology

- **Learning outcomes:** Explain Binary foreground, structuring elements, origin, erosion, dilation, opening, closing; connect theory to cleaning segmentation masks.
- **Required notes:** Define input/output quantities, units or shapes, formal assumptions and a hand-computed example; explain Binary foreground, structuring elements, origin, erosion, dilation, opening, closing.
- **Engine contract:** Boolean mask with explicit anchor; for symmetric footprints use neighborhood all/any; define reflection for general dilation.
- **Controls:** Brush, footprint size, shape, operation, iterations.
- **Trace:** Visit neighborhood; show matching positions; update output simultaneously; animate iterations.
- **Canvas:** display source and output with synchronized zoom; highlight the active region, operation or token corresponding to the current trace event.
- **Inspector:** show exact values, indices, dimensions and operation settings for the current morphology step.
- **Playback:** pause, step forward/back, reset and seek; changing inputs invalidates the trace and cancels an active run.
- **Fixture:** One foreground pixel in 5×5 with centered 3×3 square dilates to nine pixels; erodes to zero.
- **Limitations:** Morphology is shape dependent; binary and grayscale variants distinct.
- **Exercise:** Explain why opening removes small foreground islands.
- **Applied context:** Cleaning segmentation masks.
- **Accessibility:** provide a textual event log, numeric tables and keyboard controls for the current operation; colour cannot be the sole signal.
- **Export:** input metadata, settings, results, trace summary and assumptions as versioned JSON and Markdown.
- **Gate:** matching fixture output, invalid-input test and reduced-motion state test must pass before release.

### AI-06-L07 — Thresholding and segmentation

- **Learning outcomes:** Explain Global/adaptive thresholds, Otsu, 4/8 connectivity, region labels; connect theory to document processing and water masks.
- **Required notes:** Define input/output quantities, units or shapes, formal assumptions and a hand-computed example; explain Global/adaptive thresholds, Otsu, 4/8 connectivity, region labels.
- **Engine contract:** Use >= threshold convention; compute histogram for Otsu; label regions by deterministic BFS.
- **Controls:** Threshold, connectivity, adaptive window, offset.
- **Trace:** Threshold pixels; seed region; expand queue; assign labels and count.
- **Canvas:** display source and output with synchronized zoom; highlight the active region, operation or token corresponding to the current trace event.
- **Inspector:** show exact values, indices, dimensions and operation settings for the current thresholding and segmentation step.
- **Playback:** pause, step forward/back, reset and seek; changing inputs invalidates the trace and cancels an active run.
- **Fixture:** Diagonal pair of foreground pixels gives 2 components under 4-connectivity, 1 under 8.
- **Limitations:** Thresholds not universally robust; handle constant images and ties.
- **Exercise:** Choose connectivity for diagonal strokes and explain tradeoff.
- **Applied context:** Document processing and water masks.
- **Accessibility:** provide a textual event log, numeric tables and keyboard controls for the current operation; colour cannot be the sole signal.
- **Export:** input metadata, settings, results, trace summary and assumptions as versioned JSON and Markdown.
- **Gate:** matching fixture output, invalid-input test and reduced-motion state test must pass before release.

### AI-06-L08 — Feature descriptors

- **Learning outcomes:** Explain Harris corners, local patches, descriptors, Hamming/L2 distances, ratio test; connect theory to registration and image retrieval.
- **Required notes:** Define input/output quantities, units or shapes, formal assumptions and a hand-computed example; explain Harris corners, local patches, descriptors, Hamming/L2 distances, ratio test.
- **Engine contract:** Start with synthetic patch descriptors and exact nearest-neighbor matching; optional OpenCV adapter for supported methods.
- **Controls:** Patch selection, metric, ratio threshold, rotation/noise.
- **Trace:** Extract patch; calculate distances; rank candidates; accept/reject.
- **Canvas:** display source and output with synchronized zoom; highlight the active region, operation or token corresponding to the current trace event.
- **Inspector:** show exact values, indices, dimensions and operation settings for the current feature descriptors step.
- **Playback:** pause, step forward/back, reset and seek; changing inputs invalidates the trace and cancels an active run.
- **Fixture:** Hamming(1010,1001)=2; L2((0,0),(3,4))=5.
- **Limitations:** Toy patches are not SIFT or ORB; repeated texture causes ambiguity.
- **Exercise:** Explain why ratio test rejects two equally good matches.
- **Applied context:** Registration and image retrieval.
- **Accessibility:** provide a textual event log, numeric tables and keyboard controls for the current operation; colour cannot be the sole signal.
- **Export:** input metadata, settings, results, trace summary and assumptions as versioned JSON and Markdown.
- **Gate:** matching fixture output, invalid-input test and reduced-motion state test must pass before release.

### AI-06-L09 — Geometric vision

- **Learning outcomes:** Explain Homogeneous coordinates, affine versus projective, homography, camera intrinsics and calibration; connect theory to rectification and image registration.
- **Required notes:** Define input/output quantities, units or shapes, formal assumptions and a hand-computed example; explain Homogeneous coordinates, affine versus projective, homography, camera intrinsics and calibration.
- **Engine contract:** Apply 3×3 matrix and divide by w; inverse warp; normalized DLT as advanced extension.
- **Controls:** Control points, perspective preset, output size.
- **Trace:** Map corners; display homogeneous vector; divide; inverse sample checkerboard.
- **Canvas:** display source and output with synchronized zoom; highlight the active region, operation or token corresponding to the current trace event.
- **Inspector:** show exact values, indices, dimensions and operation settings for the current geometric vision step.
- **Playback:** pause, step forward/back, reset and seek; changing inputs invalidates the trace and cancels an active run.
- **Fixture:** H=[[1,0,2],[0,1,3],[0,0,1]] maps (1,1) to (3,4).
- **Limitations:** Reject singular maps and near-zero w; homography does not model general 3D parallax.
- **Exercise:** Identify when a planar homography is insufficient.
- **Applied context:** Rectification and image registration.
- **Accessibility:** provide a textual event log, numeric tables and keyboard controls for the current operation; colour cannot be the sole signal.
- **Export:** input metadata, settings, results, trace summary and assumptions as versioned JSON and Markdown.
- **Gate:** matching fixture output, invalid-input test and reduced-motion state test must pass before release.

### AI-06-L10 — CNN classifiers

- **Learning outcomes:** Explain Convolution, pooling, logits, softmax, top-k, normalization, receptive fields; connect theory to image classification and transfer learning.
- **Required notes:** Define input/output quantities, units or shapes, formal assumptions and a hand-computed example; explain Convolution, pooling, logits, softmax, top-k, normalization, receptive fields.
- **Engine contract:** Use shared AI-04 toy tensor engine; optional verified inference adapter; display real intermediate tensors only if exposed.
- **Controls:** Input image, layer, channel, inference toggle.
- **Trace:** Preprocess; show tensor shapes; compute toy layers; display logits and probabilities.
- **Canvas:** display source and output with synchronized zoom; highlight the active region, operation or token corresponding to the current trace event.
- **Inspector:** show exact values, indices, dimensions and operation settings for the current cnn classifiers step.
- **Playback:** pause, step forward/back, reset and seek; changing inputs invalidates the trace and cancels an active run.
- **Fixture:** Equal logits [0,0] softmax to [0.5,0.5].
- **Limitations:** Predicted scores are not calibrated certainty; activation visualizations are not explanations by default.
- **Exercise:** Trace dimensions across convolution and pooling.
- **Applied context:** Image classification and transfer learning.
- **Accessibility:** provide a textual event log, numeric tables and keyboard controls for the current operation; colour cannot be the sole signal.
- **Export:** input metadata, settings, results, trace summary and assumptions as versioned JSON and Markdown.
- **Gate:** matching fixture output, invalid-input test and reduced-motion state test must pass before release.

### AI-06-L11 — Object detection

- **Learning outcomes:** Explain Anchor-based/free concepts, YOLO family, class scores, xyxy boxes, IoU, NMS; connect theory to detection and annotation review.
- **Required notes:** Define input/output quantities, units or shapes, formal assumptions and a hand-computed example; explain Anchor-based/free concepts, YOLO family, class scores, xyxy boxes, IoU, NMS.
- **Engine contract:** Compute half-open continuous box overlap; stable score sorting; class-aware greedy NMS; optional detector adapter.
- **Controls:** Draw boxes, score, class, IoU threshold, confidence threshold.
- **Trace:** Calculate intersections; rank predictions; suppress same-class overlaps; show survivors.
- **Canvas:** display source and output with synchronized zoom; highlight the active region, operation or token corresponding to the current trace event.
- **Inspector:** show exact values, indices, dimensions and operation settings for the current object detection step.
- **Playback:** pause, step forward/back, reset and seek; changing inputs invalidates the trace and cancels an active run.
- **Fixture:** Boxes [0,0,2,2] and [1,1,3,3] have IoU 1/7.
- **Limitations:** NMS not present in all modern detectors; inspect exact model contract; no fake inference.
- **Exercise:** Explain why low NMS threshold may remove nearby objects.
- **Applied context:** Detection and annotation review.
- **Accessibility:** provide a textual event log, numeric tables and keyboard controls for the current operation; colour cannot be the sole signal.
- **Export:** input metadata, settings, results, trace summary and assumptions as versioned JSON and Markdown.
- **Gate:** matching fixture output, invalid-input test and reduced-motion state test must pass before release.

### AI-06-L12 — Semantic segmentation

- **Learning outcomes:** Explain Per-pixel logits, class masks, cross entropy, Dice, IoU, ignored labels; connect theory to land cover and scene parsing.
- **Required notes:** Define input/output quantities, units or shapes, formal assumptions and a hand-computed example; explain Per-pixel logits, class masks, cross entropy, Dice, IoU, ignored labels.
- **Engine contract:** Create class confusion matrix excluding ignore mask; compute class metrics; explicit absent-class policy.
- **Controls:** Paint prediction/truth, class, overlay opacity, ignore label.
- **Trace:** Compare pixels; tally TP FP FN; show metric table and error overlay.
- **Canvas:** display source and output with synchronized zoom; highlight the active region, operation or token corresponding to the current trace event.
- **Inspector:** show exact values, indices, dimensions and operation settings for the current semantic segmentation step.
- **Playback:** pause, step forward/back, reset and seek; changing inputs invalidates the trace and cancels an active run.
- **Fixture:** TP=2 FP=1 FN=1 gives IoU=0.5, Dice=2/3.
- **Limitations:** Pixel accuracy misleading with rare foreground; never interpolate class IDs bilinearly.
- **Exercise:** Compare macro IoU and pixel accuracy for imbalanced masks.
- **Applied context:** Land cover and scene parsing.
- **Accessibility:** provide a textual event log, numeric tables and keyboard controls for the current operation; colour cannot be the sole signal.
- **Export:** input metadata, settings, results, trace summary and assumptions as versioned JSON and Markdown.
- **Gate:** matching fixture output, invalid-input test and reduced-motion state test must pass before release.

### AI-06-L13 — Instance segmentation

- **Learning outcomes:** Explain Object IDs, class masks, mask overlap, one-to-one matching; connect theory to object-level segmentation.
- **Required notes:** Define input/output quantities, units or shapes, formal assumptions and a hand-computed example; explain Object IDs, class masks, mask overlap, one-to-one matching.
- **Engine contract:** Compute pairwise mask IoU; greedy per-class matching for toy example; optional benchmark adapter.
- **Controls:** Draw objects, class, score, matching threshold.
- **Trace:** Build overlap matrix; rank; match each ground truth at most once; show unmatched.
- **Canvas:** display source and output with synchronized zoom; highlight the active region, operation or token corresponding to the current trace event.
- **Inspector:** show exact values, indices, dimensions and operation settings for the current instance segmentation step.
- **Playback:** pause, step forward/back, reset and seek; changing inputs invalidates the trace and cancels an active run.
- **Fixture:** Two identical predictions for one object yield one TP and one FP at IoU 0.5.
- **Limitations:** Semantic masks do not preserve identities; toy metric not COCO AP.
- **Exercise:** Distinguish touching objects of the same class.
- **Applied context:** Object-level segmentation.
- **Accessibility:** provide a textual event log, numeric tables and keyboard controls for the current operation; colour cannot be the sole signal.
- **Export:** input metadata, settings, results, trace summary and assumptions as versioned JSON and Markdown.
- **Gate:** matching fixture output, invalid-input test and reduced-motion state test must pass before release.

### AI-06-L14 — Tracking

- **Learning outcomes:** Explain Frame timestamps, motion models, association, occlusion and identity switches; connect theory to sports and robotics education.
- **Required notes:** Define input/output quantities, units or shapes, formal assumptions and a hand-computed example; explain Frame timestamps, motion models, association, occlusion and identity switches.
- **Engine contract:** Synthetic trajectories; distance/IoU gated association; Hungarian assignment optional; constant-velocity predictor.
- **Controls:** Playback, miss rate, noise, distance gate, association algorithm.
- **Trace:** Predict positions; build cost matrix; assign; update; mark unmatched tracks.
- **Canvas:** display source and output with synchronized zoom; highlight the active region, operation or token corresponding to the current trace event.
- **Inspector:** show exact values, indices, dimensions and operation settings for the current tracking step.
- **Playback:** pause, step forward/back, reset and seek; changing inputs invalidates the trace and cancels an active run.
- **Fixture:** One track (0,0) with velocity (1,0) predicts (2,0) after dt=2.
- **Limitations:** Greedy assignment not globally optimal; no identity recognition or surveillance workflow.
- **Exercise:** Explain identity switch when two synthetic objects cross.
- **Applied context:** Sports and robotics education.
- **Accessibility:** provide a textual event log, numeric tables and keyboard controls for the current operation; colour cannot be the sole signal.
- **Export:** input metadata, settings, results, trace summary and assumptions as versioned JSON and Markdown.
- **Gate:** matching fixture output, invalid-input test and reduced-motion state test must pass before release.

### AI-06-L15 — Vision transformers

- **Learning outcomes:** Explain Patchification, embeddings, positional encoding, attention and class tokens; connect theory to vit and multimodal vision.
- **Required notes:** Define input/output quantities, units or shapes, formal assumptions and a hand-computed example; explain Patchification, embeddings, positional encoding, attention and class tokens.
- **Engine contract:** Split HWC into non-overlapping patches; flatten in documented order; project using toy weights; reuse AI-04 attention.
- **Controls:** Patch size, channel, patch selection, attention head.
- **Trace:** Highlight patch; flatten; project; append optional class token; compute attention.
- **Canvas:** display source and output with synchronized zoom; highlight the active region, operation or token corresponding to the current trace event.
- **Inspector:** show exact values, indices, dimensions and operation settings for the current vision transformers step.
- **Playback:** pause, step forward/back, reset and seek; changing inputs invalidates the trace and cancels an active run.
- **Fixture:** 4×4 grayscale image with 2×2 patches gives 4 tokens of length 4.
- **Limitations:** Actual model conventions vary; attention not automatically causal explanation.
- **Exercise:** Compute token count for 224×224 image and 16×16 patches.
- **Applied context:** ViT and multimodal vision.
- **Accessibility:** provide a textual event log, numeric tables and keyboard controls for the current operation; colour cannot be the sole signal.
- **Export:** input metadata, settings, results, trace summary and assumptions as versioned JSON and Markdown.
- **Gate:** matching fixture output, invalid-input test and reduced-motion state test must pass before release.

### AI-06-L16 — Generative vision

- **Learning outcomes:** Explain Latent representations, autoencoders, adversarial training and diffusion intuition; connect theory to image restoration and generative models.
- **Required notes:** Define input/output quantities, units or shapes, formal assumptions and a hand-computed example; explain Latent representations, autoencoders, adversarial training and diffusion intuition.
- **Engine contract:** Toy reconstruction and seeded Gaussian corruption; explicit synthetic denoiser, not a pretrained diffusion model.
- **Controls:** Noise level, seed, latent dimension, reconstruction preset.
- **Trace:** Encode toy vector; decode; compare error; add noise; show denoising concept.
- **Canvas:** display source and output with synchronized zoom; highlight the active region, operation or token corresponding to the current trace event.
- **Inspector:** show exact values, indices, dimensions and operation settings for the current generative vision step.
- **Playback:** pause, step forward/back, reset and seek; changing inputs invalidates the trace and cancels an active run.
- **Fixture:** Zero noise leaves input unchanged under additive corruption.
- **Limitations:** Toy denoiser does not generate realistic images; cross-link AI-07 for diffusion.
- **Exercise:** Explain difference between reconstruction and generation.
- **Applied context:** Image restoration and generative models.
- **Accessibility:** provide a textual event log, numeric tables and keyboard controls for the current operation; colour cannot be the sole signal.
- **Export:** input metadata, settings, results, trace summary and assumptions as versioned JSON and Markdown.
- **Gate:** matching fixture output, invalid-input test and reduced-motion state test must pass before release.

### AI-06-L17 — Data augmentation

- **Learning outcomes:** Explain Geometric and photometric transforms, label alignment, invariance and reproducibility; connect theory to robust model training.
- **Required notes:** Define input/output quantities, units or shapes, formal assumptions and a hand-computed example; explain Geometric and photometric transforms, label alignment, invariance and reproducibility.
- **Engine contract:** Seeded transform pipeline; shared geometric mapping for images, boxes and masks; nearest for masks.
- **Controls:** Flip, crop, resize, colour jitter, seed, minimum visibility.
- **Trace:** Sample transform; apply image; transform labels; clip; flag dropped boxes.
- **Canvas:** display source and output with synchronized zoom; highlight the active region, operation or token corresponding to the current trace event.
- **Inspector:** show exact values, indices, dimensions and operation settings for the current data augmentation step.
- **Playback:** pause, step forward/back, reset and seek; changing inputs invalidates the trace and cancels an active run.
- **Fixture:** Width 10, horizontal flip maps box [2,1,5,4] to [5,1,8,4].
- **Limitations:** Do not augment validation/test with stochastic training transforms; preserve semantics.
- **Exercise:** Explain why arbitrary rotation may be invalid for some tasks.
- **Applied context:** Robust model training.
- **Accessibility:** provide a textual event log, numeric tables and keyboard controls for the current operation; colour cannot be the sole signal.
- **Export:** input metadata, settings, results, trace summary and assumptions as versioned JSON and Markdown.
- **Gate:** matching fixture output, invalid-input test and reduced-motion state test must pass before release.

### AI-06-L18 — Remote sensing vision

- **Learning outcomes:** Explain Reflectance, multispectral bands, NDWI, cloud/no-data masks, registration and temporal change; connect theory to jamuna riverbank research and land cover.
- **Required notes:** Define input/output quantities, units or shapes, formal assumptions and a hand-computed example; explain Reflectance, multispectral bands, NDWI, cloud/no-data masks, registration and temporal change.
- **Engine contract:** Compute (green-NIR)/(green+NIR) for valid pixels; align grid and compare masks; use synthetic georeferenced examples only initially.
- **Controls:** Band selection, threshold, dates, quality mask, pixel area.
- **Trace:** Inspect bands; mask invalid; compute index; threshold; compare aligned dates.
- **Canvas:** display source and output with synchronized zoom; highlight the active region, operation or token corresponding to the current trace event.
- **Inspector:** show exact values, indices, dimensions and operation settings for the current remote sensing vision step.
- **Playback:** pause, step forward/back, reset and seek; changing inputs invalidates the trace and cancels an active run.
- **Fixture:** Green .3, NIR .1 gives NDWI .5; denominator zero is invalid.
- **Limitations:** RGB cannot substitute for NIR; water change is not automatically erosion; avoid leakage.
- **Exercise:** Design spatial and temporal holdouts for riverbank prediction.
- **Applied context:** Jamuna riverbank research and land cover.
- **Accessibility:** provide a textual event log, numeric tables and keyboard controls for the current operation; colour cannot be the sole signal.
- **Export:** input metadata, settings, results, trace summary and assumptions as versioned JSON and Markdown.
- **Gate:** matching fixture output, invalid-input test and reduced-motion state test must pass before release.

### AI-06-L19 — Evaluation and failure analysis

- **Learning outcomes:** Explain Confusion matrices, IoU, Dice, precision-recall, AP, mAP and error slices; connect theory to research reporting and model selection.
- **Required notes:** Define input/output quantities, units or shapes, formal assumptions and a hand-computed example; explain Confusion matrices, IoU, Dice, precision-recall, AP, mAP and error slices.
- **Engine contract:** Reuse AI-03 metrics; rank scores with deterministic ties; distinguish toy AP from official COCO evaluation.
- **Controls:** Class, IoU threshold, confidence, error slice, absent policy.
- **Trace:** Match predictions; accumulate TP/FP; plot PR; summarize slice counts.
- **Canvas:** display source and output with synchronized zoom; highlight the active region, operation or token corresponding to the current trace event.
- **Inspector:** show exact values, indices, dimensions and operation settings for the current evaluation and failure analysis step.
- **Playback:** pause, step forward/back, reset and seek; changing inputs invalidates the trace and cancels an active run.
- **Fixture:** Precision=3/4, recall=3/5 for TP=3 FP=1 FN=2.
- **Limitations:** COCO averages over defined IoU thresholds, recall samples and settings; do not label simplified AP COCO mAP.
- **Exercise:** Explain why high accuracy can coexist with poor rare-class recall.
- **Applied context:** Research reporting and model selection.
- **Accessibility:** provide a textual event log, numeric tables and keyboard controls for the current operation; colour cannot be the sole signal.
- **Export:** input metadata, settings, results, trace summary and assumptions as versioned JSON and Markdown.
- **Gate:** matching fixture output, invalid-input test and reduced-motion state test must pass before release.

## 06 — Image and annotation data contracts

```ts
export type PixelFormat = 'rgba8' | 'gray-f32' | 'rgb-f32' | 'class-u16';
export interface RasterMeta {
  id: string;
  width: number;
  height: number;
  format: PixelFormat;
  colourSpace: 'srgb' | 'linear-rgb' | 'reflectance' | 'label' | 'unspecified';
  source: 'synthetic' | 'user-import' | 'licensed-sample';
  orientationApplied: boolean;
  noData?: number;
  provenanceId?: string;
}
export interface Box {
  id: string;
  classId: number;
  xyxy: [number, number, number, number];
  score?: number;
}
export interface TraceEvent {
  index: number;
  operation: string;
  phase: 'read' | 'compute' | 'write' | 'complete';
  activePixels?: Array<[number, number]>;
  numericValues?: Record<string, number>;
  explanation: string;
  codeLineId?: string;
}
export interface LabResult {
  schemaVersion: 1;
  lessonId: string;
  inputIds: string[];
  parameters: Record<string, unknown>;
  warnings: string[];
  engineVersion: string;
  seed?: number;
}
```
- Origin top-left, x is column, y is row; distinguish pixel indices from continuous edge coordinates.
- Pixel centers are at index + 0.5 in edge coordinates; declare conventions when mapping images.
- Store bounding boxes as continuous xyxy with x2>x1 and y2>y1; reject inverted or degenerate boxes.
- Class masks store class IDs, not display colours; ignore labels excluded from metrics.
- Keep floats until final display mapping; clipping and normalization must be explicit.
- Use typed arrays for raster data; transfer buffers to workers only when ownership is clear.
- Preserve original file bytes only with explicit save; never mutate the original image.
- Separate metadata from large buffers; no base64 images in localStorage.
- For raster georeferencing record CRS, transform, units, no-data and source timestamps.
- Reject unaligned rasters for direct pixelwise comparison unless explicitly resampled and recorded.

## 07 — Image processing studio and pipeline
- Import PNG/JPEG/WebP where browser supports decode; no SVG/HTML uploads in first release.
- Validate MIME, magic bytes where practical, dimensions and estimated decoded allocation.
- Orient decoded images exactly once; document whether browser decoding applies EXIF.
- Preview original at left, output at right; optional overlay slider with keyboard alternative.
- Create operation cards with parameter controls, enable/disable, reorder, duplicate and remove.
- Each card declares supported input/output types, border rules and operation version.
- Recompute downstream only when upstream inputs change; invalidate cached outputs correctly.
- Never mutate source or apply effects cumulatively outside the declared pipeline.
- Use separate preview and full-resolution compute paths; label any downsampling.
- Provide undo/redo for parameters and annotations; cap history memory.
- Show pixel coordinates, zoom scale, image dimensions and active stage.
- Export PNG for visual output; preserve float results via supported explicit numeric format.
- Export pipeline JSON without embedding the original image by default.
- Re-import validates schema and reports missing assets; never fetch arbitrary URLs from import.

## 08 — Mathematical and execution policies
- For array indices validate integer bounds before indexing.
- For normalized colours document range and conversion coefficients.
- Grayscale educational luma and physically linear luminance must not be conflated.
- Filter normalization must reject a zero-sum kernel instead of dividing by zero.
- State border policy in every convolution, morphology and resampling result.
- Display signed gradient values using diverging scale and numeric inspector.
- For small kernels calculate exact trace on a selected output patch; do not allocate all intermediate frames for megapixel inputs.
- Record random seed for stochastic operations; reset returns to identical example.
- Use epsilon only where mathematically justified; undefined metrics show N/A rather than fabricated zero.
- Stable softmax subtracts max logit; check finite inputs and handle empty vectors.
- Detection scores constrained to [0,1] when interpreted as probabilities/scores with this range.
- NMS threshold uses IoU > threshold suppression; state tie-break order (input index).
- Macro metrics specify excluded classes and report denominator.
- For segmentation, report per-class support and ignored pixels.
- For COCO evaluation use verified reference implementation or clearly label simplified teaching metric.

## 09 — Animation and interaction engine
- Events are derived from real calculations; no animation that invents intermediate outputs.
- Use shared Academy playback and stepper components; reuse OL-06 traces if compatible.
- Maintain current step, playback speed, execution version and cancellation state.
- On input change abort worker, ignore stale messages and restart from a consistent snapshot.
- Trace rendering can use checkpoints plus reversible events; no full-image copy per pixel event.
- For large images animate a selected patch and summarize batch operations elsewhere.
- Play/pause, previous/next, scrub, jump to start/end, reset and speed control.
- Reduced motion replaces movement with state transitions and text; never hide information.
- Compare before/after with a movable boundary and keyboard-accessible numeric control.
- Synchronize code line, mathematical intermediate and selected image region.
- Announce completed operation, not each pixel; screen-reader event list available on demand.

## 10 — Shared UI system and layout
- Inherit token system, theme settings and accessibility components from platform.
- Desktop >=1280: 224px catalog, flexible center, 320px inspector, 64px global header.
- At narrower widths collapse navigation first; inspector becomes drawer or below-canvas region.
- At mobile stack note and experiment tabs; no permanent sidebars; 44px touch targets.
- Use 8px card radius and 4–6px controls; avoid decorative glass blur and excessive shadows.
- Notes readable at roughly 68–78 characters per line; math and code horizontally scroll within region.
- Canvas toolbar: zoom, fit, reset, channel, overlay, full screen with accessible labels.
- Numeric fields pair slider and editable values; expose units, limits, invalid state and reset.
- Keep masks, labels and plot legends consistent across themes; use patterns/labels as secondary cues.
- Support dark, light and system theme; image backgrounds and actual pixels must not change with theme.
- Canvas has a textual equivalent and tabular pixel/box/metric inspector.
- Empty, loading, canceling, invalid, unsupported, partial and completed states explicitly designed.
- Optional model status distinguish not downloaded, downloading, loading, ready, failure, canceled.
- Never show a fake model confidence while loading.

## 11 — Proposed file architecture
```text
apps/web/src/features/ai-academy/tracks/computer-vision/
  index.ts
  registry.ts
  routes.tsx
  pages/
    TrackHome.tsx
    LessonPage.tsx
    ImageStudioPage.tsx
    LabPage.tsx
    ModelCatalogPage.tsx
    ProjectPage.tsx
  content/
    lessons/                 # original Markdown + metadata
    resources.ts
  components/
    PixelInspector.tsx
    ImageViewport.tsx
    ComparisonViewport.tsx
    KernelEditor.tsx
    HistogramPlot.tsx
    AnnotationEditor.tsx
    MaskInspector.tsx
    TracePanel.tsx
    ModelDownloadPanel.tsx
  engines/
    raster.ts
    transforms.ts
    histogram.ts
    correlation.ts
    morphology.ts
    components.ts
    geometry.ts
    detection.ts
    segmentation.ts
    tracking.ts
    patches.ts
    augmentation.ts
    remoteSensing.ts
    metrics.ts
  workers/
    raster.worker.ts
    inference.worker.ts
  adapters/
    modelRuntime.ts
    imageDecode.ts
    optionalOpenCv.ts
  persistence/
    projectSchema.ts
    projectRepository.ts
  tests/
    fixtures/
    unit/
    integration/
```
- Shared note reader, math renderer, chart components and playback controls remain outside this track.
- Reuse AI-04 tensor and attention implementations instead of forking.
- Reuse AI-03 metrics for shared classification operations; document task-specific differences.
- Do not add circular feature imports; use public contracts or shared packages.
- Keep route pages thin and separate visual primitives from numerical engines.

## 12 — Optional pretrained models and dependencies
- Pure TypeScript + Canvas/SVG for core deterministic labs; use Web Workers for larger data.
- OpenCV.js optional for classical vision algorithms after package/asset review.
- Transformers.js optional for compatible image classification, detection or segmentation models.
- Select and pin model revision, runtime version, input resolution, processor settings and output schema.
- Validate model licence, asset origin and redistribution separately; no assumptions based on library licence.
- Model catalog records expected download bytes, memory estimate, supported tasks and tested devices.
- Ask before downloading model assets and provide cancel/retry/remove controls.
- Use WebGPU only after capability probe; document WASM fallback or unsupported state.
- Do not expose private images to model providers; inference local; external links and downloads explicit.
- Only show genuine inference output and clearly label illustrative synthetic tensors.
- Inspect model card for intended use and known biases; avoid identity recognition and sensitive inference.
- Do not claim support for every YOLO version or PyTorch model; only tested exported compatible variants.
- Python examples run externally or via existing optional Pyodide support, not mandatory for core.

## 13 — Performance, privacy and storage
- Proposed default interactive preview max 1024px longest side; full-resolution operations opt-in.
- Reject or downsample above configured pixel cap (initial proposal 12 megapixels); inspect before decode where possible.
- Estimate RGBA and float buffer memory; budget total working set not only input file size.
- Default trace budget 10,000 events with sampling/checkpoints; user selects local patch for larger inputs.
- Avoid blocking the main thread; batch progress messages; free GPU buffers and WASM allocations.
- Revoke object URLs and release ImageBitmap resources when finished.
- Local project persistence in IndexedDB; localStorage only preferences and lightweight indices.
- Do not persist user images automatically; separate opt-in local save and delete controls.
- Report storage quota errors without data loss; export project before attempting migration.
- Camera/video optional explicit permission; stop tracks on navigation; no background recording.
- Do not send image metadata or analytics by default; strip metadata from exported processed preview where practical.
- No user-provided scripts or unsafe HTML; sanitize rendered Markdown and validate imported JSON.
- Test on a low-memory integrated-GPU laptop and mobile; budgets are targets, not measurements.

## 14 — Remote sensing research extension
- Initial synthetic green/NIR rasters with same dimensions and known no-data mask.
- Provide spectral reflectance examples and NDWI range, sign and zero-denominator explanation.
- Distinguish NDWI (green/NIR) from other moisture indices with same historical acronym.
- Show before/after water masks and four transition classes: stable water, stable land, land-to-water, water-to-land.
- Area estimates only if pixel area is known and appropriate for grid; no degrees-squared conversion.
- Real raster import deferred until CRS, band mapping, scale/offset, no-data and alignment validated.
- Optical water mapping must account for clouds, shadows, sediment, season and sensor differences.
- Water change is not proof of bank retreat; distinguish inundation from geomorphic erosion.
- For Jamuna educational example, use hypothetical labelled reaches and dates, never imply real forecast.
- Split data by time and geographic reach before model selection; prevent overlap of chips from same scenes.
- Fit normalization and tuning only on training data; preserve locked test years and reach groups.
- Document source dates, observation season, quality masks, target definition and uncertainty.
- Export a reproducible experiment plan and AI prompt, not an operational warning product.

## 15 — Source registry and lesson media
- OpenCV.js tutorials: https://docs.opencv.org/4.13.0/d5/d10/tutorial_js_root.html — classical vision.
- Transformers.js: https://huggingface.co/docs/transformers.js/en/index — optional browser inference.
- COCO detection evaluation: https://cocodataset.org/dataset/detection-eval.htm — official metric definitions.
- NASA HLS data products: https://hls.gsfc.nasa.gov/data-products/ — spectral indices and remote sensing context.
- Stanford CS231n: https://cs231n.stanford.edu/ — candidate course material; verify each lesson resource.
- Original papers for specific algorithms added by author with title, author, year, stable URL and claim mapping.
- Use synthetic raster fixtures and self-created diagrams initially; no arbitrary web image redistribution.
- Curated video registry should include a text explanation, exact source, accessibility and last checked date.
- Do not scrape transcripts or copy entire notes; write original summaries and worked examples.
- Resource links above are starting points; individual licence, version and embed availability need verification.

## 16 — Quality gates and test matrix
- Unit tests: dimensions and channels, exact index, invalid bounds and transparent pixels.
- Transform tests: identity, horizontal flip, bilinear midpoint, singular inverse, out-of-range sampling.
- Histogram tests: count sums, constant input, lookup monotonicity, clamping policy.
- Kernel tests: impulse, constant, asymmetric flip/correlation, zero normalization, invalid stride.
- Edge tests: constant interior, horizontal and vertical steps, signed response preservation.
- Morphology tests: single pixel, all-zero mask, border, opening/closing with explicit footprint.
- Components tests: diagonal connectivity, empty mask, deterministic labels and region sizes.
- Geometry tests: identity, translation, singular matrix and homogeneous w=0.
- Detection tests: identical/disjoint boxes, 1/7 IoU, invalid coordinates, ties, per-class NMS.
- Segmentation tests: exact metrics, ignored pixels, absent class policy and mask shape mismatch.
- Instance tests: duplicate predictions, class mismatch, no ground truth and one-to-one matching.
- Tracking tests: timestep, missed observations, gated association and identity switch toy case.
- ViT tests: patch count, flatten order, incompatible dimensions and optional class token.
- Augmentation tests: deterministic seed, flipped boxes, nearest mask resize and clipped empty boxes.
- Remote sensing tests: NDWI .5, zero denominator, no-data, mismatched grids and unknown area.
- Evaluation tests: TP/FP/FN fixtures, monotonic score sweep, duplicate detection, metric labels.
- Integration tests: note-to-lab link, reset, trace scrub, stale worker message and export round trip.
- Browser tests: actual file import, image decode failure, optional runtime absent, keyboard access and mobile.
- Security tests: oversized payload, corrupt import, hostile markup, external URL refusal and quota error.
- Accessibility: visible focus, keyboard-only editing, semantic labels, contrast, reduced motion, table fallback.
- Release report distinguishes PASS, FAIL, NOT TESTED; no pass claims based on specification alone.

## 17 — Reference image regeneration prompt
Create a realistic high-resolution desktop screenshot concept for OpenLab AI Academy / Computer Vision.
Use scientific instrument styling, crisp 4–8px corners, navy charcoal dark theme, blue primary accents, legible typography and clear controls.
Create the following independent reference views when requested:
- Notes reader: chapter navigation, central theory and equation, inline annotated 3×3 convolution example, right table of contents.
- Image studio: source image, processed image, adjustable kernel, channel histogram, pixel inspector and pipeline timeline.
- Detection lab: synthetic street-like scene without identifiable people, editable boxes, overlap geometry, confidence list and NMS trace.
- Segmentation lab: synthetic geometric objects, truth/prediction masks, error overlay, per-class metrics and legend.
- Remote sensing lab: illustrative fictional river raster, green/NIR selectors, NDWI plot and two-date change masks; clearly label synthetic.
- Mobile view: stacked image preview, tabs for notes and lab, large controls and accessible numeric inspector.
- Light theme: same layouts, restrained scientific palette; do not alter source image pixels.
Images are conceptual UI references; no invented scientific results should be treated as validated data.

## 18 — Implementation milestones and acceptance
- Milestone A: registry, all chapter routes, note template, 19 lesson stubs explicitly labelled and six supplied draft notes.
- Milestone B: pixel, kernel, morphology and threshold engines with exact unit tests; responsive lab shell.
- Milestone C: detection and segmentation metrics, annotation editing, augmentation and image studio.
- Milestone D: remaining deterministic labs, optional video registry and reproducible project exports.
- Milestone E: separately approved model adapter and compatibility tests; no mandatory model downloads.
- Milestone F: all original notes authored, reviewed, cross-linked and accessible offline after supported caching.
- Each milestone must include actual commands, test evidence, screenshots where available and known gaps.
- Do not change other track files without explicit integration justification.
- Preserve stable IDs and link paths; avoid duplicate engine implementations.
- Initial release excludes production tracking, medical diagnosis, biometric identity recognition and remote sensing operational predictions.
- Return an implementation report with file tree, dependency changes, performance evidence and follow-up backlog.

## 19 — Sample notes and future extension queue
- [[../Examples/CV-Digital-Images]] — digital image fundamentals.
- [[../Examples/CV-Convolution-and-Edges]] — signed kernel computations and Sobel.
- [[../Examples/CV-Morphology]] — binary mask operations.
- [[../Examples/CV-Object-Detection]] — IoU and class-aware NMS.
- [[../Examples/CV-Segmentation-Metrics]] — per-class mask metrics.
- [[../Examples/CV-Remote-Sensing]] — NDWI and change analysis.
- Other chapters remain full-note authoring backlog, including extensions in OCR, stereo depth, optical flow, pose estimation and vision-language modeling.
- Next recommended track: AI-07 Generative AI and LLMs.
