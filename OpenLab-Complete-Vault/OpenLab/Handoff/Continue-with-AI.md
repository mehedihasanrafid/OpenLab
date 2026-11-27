# Continue OpenLab with ChatGPT, Gemini or Codex

## How to use

Attach `OpenLab-Complete-Vault.zip` to a new chat, or attach the extracted context, roadmap, architecture, design system and target module files. Paste the following prompt. If the AI cannot read ZIP archives, give it the extracted relevant files. The archive is documentation, not a source-code repository.

## Copy-ready continuation prompt

```text
You are continuing my existing OpenLab project. I have attached my complete documentation vault. Do not start over or invent a new architecture.

First inspect the archive and read OpenLab/START-HERE.md, Handoff/Project-Context.md, Handoff/Progress-and-Roadmap.md, Handoff/Documentation-Workflow.md, OpenLab.md, Architecture/Platform-Architecture.md and Architecture/Shared-UI-UX-Design-System.md (paths relative to the OpenLab folder). Read the current target module draft and relevant existing specs. Treat the handoff roadmap as the latest checkpoint; older next-action paragraphs in the original master are historical. If the archive is inaccessible, clearly identify the missing files; do not pretend to read them.

OpenLab is a unified frontend-only interactive science, engineering, computing and creative learning platform. It uses modular React + TypeScript + Vite, shared CSS tokens and CSS Modules by default, optional Tailwind, light/dark/system modes, browser computation and local persistence. Keep stable module IDs and filenames. No required backend, paid API, authentication or remote database. Heavy optional runtimes must be lazy-loaded and isolated. Maintain human-readable, feature-first architecture, accessible and responsive UI, actual calculations, scientific source provenance and transparent assumptions.

We are still authoring documentation, not implementing the website. Six parent modules (OL-01, 02, 03, 04, 06, 11) and six AI tracks (AI-01, 03, 04, 05, 06, 07) have detailed proposals. Other files are drafts. The AI Academy is the most important area: original notes first, with math, worked examples, Python, animations, curated educational videos, quizzes and a concept graph. Keep twelve separate AI tracks within the Academy. Do not merge away or renumber existing IDs.

NEXT TASK: OL-07 — Graph Theory & Interactive Graph Laboratory. Expand Modules/OL-07-Graph-Theory.md into a substantive 500–1,000-line implementation prompt. Cover graph terminology, directed/undirected and weighted/unweighted graphs, adjacency representations, traversals, paths, connected components, shortest paths, spanning trees, topological sorting, cycle detection, bipartite graphs, coloring, matching, flow, planar graphs and graph invariants. Include graph creation/editing, layouts, import/export, deterministic animations, synchronized pseudocode/metrics, theory notes and exercises. Cross-link OL-06 Algorithms instead of duplicating execution engines. Prepare interfaces for AI-10 Graph ML, but leave its neural models to that track.

For each module: specify exact scope and release phases, routes, desktop/mobile UI, data models, computation engine, event semantics, edge cases, component/file architecture, dependencies and security/privacy, accessibility, performance, numerical/algorithm test fixtures, acceptance gates, and a complete staged coding handoff. Add reusable image-generation prompts for the main interface, mobile, light/dark and important lab views. For knowledge-heavy tracks create original learning notes with runnable examples and solutions, not just future lesson outlines. Use authoritative references; verify changing package/model facts and media permissions before making definitive claims. Distinguish planned features from tested ones.

Return the updated Markdown file with the SAME existing filename. If you can operate on the vault, preserve every unaffected file, update the master/checkpoint and create a new cumulative ZIP. Verify file counts, integrity, and exact output paths before sharing download links. Retain previous archives separately. If unable to update the full archive, provide the changed files as a patch and explain how to merge them; never claim an archive exists if it does not.

After OL-07, continue AI-10 Graph Machine Learning and GNNs, then follow the roadmap. Work one module at a time. When I say “Next”, follow the latest explicit next task without asking me to restate the project. Do not begin production coding unless I ask. Tell me what was created, what was checked and what remains untested. Avoid filler and do not repeat the entire project every turn.
```

## Short prompt for later turns

After the AI has loaded the context, use:

```text
Next. Follow the latest OpenLab checkpoint. Read the target draft, preserve IDs and filenames, create the next complete specification plus original study notes where applicable, verify the artifacts, update the cumulative vault and report the next task.
```

## Prompt for when coding begins (not the current task)

```text
Switch OpenLab from documentation to implementation. Inspect the actual repository and its existing files before changing anything. Read the platform architecture, shared UI/UX design system, implementation handoff and selected module specification. Propose the smallest coherent MVP. Implement the shared shell, route registry and reusable primitives first; then one complete module. Keep CSS tokens, feature boundaries, pure domain calculations, lazy-loading, accessible controls and deterministic tests. Do not implement all modules in one step, add dependencies without justification, fabricate datasets or claim untested functionality works. Run appropriate tests and builds, record actual evidence, and update the vault with decisions, known issues and remaining tasks. Keep documentation and code aligned.
```
