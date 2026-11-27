# OpenLab — Complete continuation context

## 1. Project mission and user intent

OpenLab is a unified, extensible public website for personal creativity, scientific learning, engineering tools, interactive visualizations and small browser-based experiments. The original request was for visually impressive, genuinely functional frontend-only applications, especially an interactive periodic table, scientific/electronic converters and educational simulators. The owner selected 15 original ideas and agreed to place them under one platform rather than maintain 15 unrelated websites.

The work to date has deliberately prioritized comprehensive Markdown specifications and reusable learning notes over writing application code. The owner intends to save the vault on a laptop, open it in Obsidian and continue with ChatGPT, Codex, Gemini or other agents. Preserve stable filenames so replacement is easy. Generate one module or AI track at a time. The initial four-day documentation sprint was a planning priority, not a guaranteed deadline or subscription capability. The next stage is still documentation unless the owner explicitly requests coding.

## 2. Established product decisions

- Core experience runs in the browser, without a required custom backend, database server, authentication, paid API, or API keys. Optional connected features must be labeled and must not break core offline tools.
- The platform owns navigation, module registry, shared UI, error boundaries, persistence and common infrastructure; each module owns its domain logic, datasets and visualizations.
- React + TypeScript + Vite and React Router are the proposed default stack. Keep feature-first structure, pure domain engines, thin page coordinators and named components. The foundation specifies the `apps/web` convention where applicable; inspect the existing architecture before implementing. Do not invent a different stack per module.
- CSS Modules and CSS custom properties are the default; Tailwind/shadcn are opt-in, not automatic installations. Shared tokens are the source of truth. Existing project styles win during maintenance; do not silently replace colors or install packages.
- Light, dark and system themes; crisp professional scientific-instrument UI; restrained 4–6 px controls and 8 px cards; 4/8-based spacing; responsive desktop, tablet and mobile; visible focus, keyboard alternatives, reduced motion, WCAG 2.2 AA target (test actual implementation).
- Use SVG/Canvas for suitable 2D work, Three.js/React Three Fiber for appropriate 3D, D3/chart libraries as needed, Web Workers for costly computation, and optional WASM/WebGPU for advanced work. Lazy-load heavy dependencies; support modest hardware and graceful fallbacks. Do not install every library globally.
- LocalStorage for small preferences; IndexedDB for structured records; versioned import/export for local data. Make deletion/export explicit. Do not send user data to external services silently.
- All interactive controls must work. Animations should derive from actual calculations or algorithm traces, not canned values. Explicitly label illustrative, synthetic and approximate models. Do not claim engineering or scientific validation without evidence.
- Scientific data must carry sources, units, reference conditions, uncertainty/status, date and redistribution rights where relevant. Missing fields remain missing; no invented datasets, pinouts or measurements.
- Stage advanced features separately. Define MVP acceptance criteria, test known-answer fixtures, measure browser performance and disclose untested areas. Never call a draft “production-ready.”

## 3. OpenLab's selected modules

The registry is in [[../OpenLab]] and the exact file paths are in [[Progress-and-Roadmap]]. The selected subjects are periodic table, universal conversion, electronics and electrical engineering, solar system, physics, algorithms/data structures, graph theory, mathematical visualization, digital logic, number systems, AI Academy, molecules, PC hardware, computer networking and UI/UX design engineering. Additional OL-16–OL-30 ideas remain candidates, not approved implementation scope.

Important domain-specific decisions:
- OL-01: all 118 elements, verified identities and property provenance, element inspector, atomic models, comparisons/trends, advanced orbital/isotope/spectra features with honest scientific limitations.
- OL-02: comprehensive unit and engineering converters, offline standard conversions, region-dependent Bangladesh land units with explicit conventions, optional dated live exchange rates.
- OL-03: component encyclopedia, virtual instruments, interactive calculators, low-voltage experiments and Maker Studio. Maker Studio lets learners plan hobby projects, BOM, power budget, controller pin assignments, firmware states, calibration/tests and export structured AI prompts without an AI API. Exact datasheets required; mains/industrial work remains theoretical. Example templates include aquarium liquid dosing and chicken-feeder auger/gate planning.
- OL-04: cinematic/true-scale/approximate date-calibrated modes kept distinct; orbital math, time controls, comparison, eclipse experiments, 2D fallback and low-GPU settings.
- OL-06: actual event-driven algorithm traces with play/pause/step/reverse/scrub, synchronized pseudocode, variable/memory inspector, operation counters and editable input. Includes sorting (merge sort especially), lists, stack, queue, trees, graph algorithms, DP, strings, complexity and other topics. 127 proposed visualizers, not implemented.

## 4. AI Academy — most important learning area

OL-11 is one unified Academy with 12 independently developed subtracks. Preserve the existing `OL-11-Machine-Learning.md` name and original route compatibility. The owner explicitly prioritized **original detailed notes first**, interactive animations second, practical code/experiments, curated YouTube videos and revision tools. Do not substitute videos or a list of links for original learning material. Each track shares mathematical and visualization engines and a cross-linked concept graph with other tracks.

Each lesson should include: prerequisites, definition, intuition, notation, mathematical derivation, worked example, explanatory diagram, interactive lab spec, pseudocode, from-scratch Python reference, relevant library example where useful, applications, limitations, common errors, comparisons, curated sources/videos, interview questions, exercises with solutions, revision summary and links to related concepts. Markdown notes should be readable offline and exportable to Obsidian; personal annotations must be stored separately from canonical learning content in the future app.

Use official educational resources and papers; verify exact video links, attribution and embedding availability before publication. Embed official YouTube players optionally and lazily, never redistribute copyrighted videos/transcripts without permission. Include fallback links, text explanations and privacy-aware click-to-load behavior. Prefer actual parameter-driven animations for concepts the learner can manipulate; curated videos are valuable for existing high-quality lectures.

Browser inference, local Ollama, Pyodide, TensorFlow.js, Transformers.js and OpenCV.js are optional candidates, not guaranteed supported on every device. Distinguish toy numerical demos from real model inference. Full-scale LLM training and production MLOps are not frontend-only promises. Agent demos use simulated tools, explicit permission boundaries, bounded execution and approval before real-world effects. Never embed provider secrets in static frontend code.

The Academy has six detailed tracks completed as proposals: AI-01 Mathematics, AI-03 ML, AI-04 DL, AI-05 NLP, AI-06 CV and AI-07 Generative AI. Six other tracks retain planning drafts. There are 36 original draft notes across the Academy. Prior messages reported local assertion checks for reference snippets; this consolidation does not rerun those snippets or claim independent scientific review.

## 5. What to do now

The immediate next agreed task is **OL-07 Graph Theory**, followed by **AI-10 Graph ML/GNNs**. OL-05 Physics and AI-02 Classical AI were deferred, not removed. The outstanding sequence is in [[Progress-and-Roadmap]]. Read the current target file plus the platform architecture/design system and related module before writing. Do not overwrite completed notes unnecessarily.

The owner expects a downloadable updated Markdown file, a cumulative archive, an explicit status report and, where useful, a working miniature visualization or a new UI reference image. Include image-regeneration prompts inside detailed specifications. A typical full track/module specification is 500–1,000 substantive lines, with specific requirements, not filler. For AI tracks, produce actual original notes as well as an implementation prompt. Aim for quality over line counts. Keep the working files and update the archive every time; never claim a file is saved unless verified.

## 6. Current evidence and limitations

This consolidated vault preserves the latest 70 Markdown files byte-for-byte from the AI-07 checkpoint and includes all earlier available snapshots and five generated concept PNGs. The additional handoff documents are new. The original master contains historical next-task statements; the latest roadmap supersedes them. No working website, complete scientific datasets, package lockfile, browser test suite or deployed application is included. All scopes are proposals unless the owner explicitly confirms them. Existing notes may contain mistakes and need independent review. Image mockups may have erroneous labels and numerical values. No API secrets, real personal data, or paid service credentials are required.
