# Documentation, development and backup workflow

## A. Start each module

1. Read START-HERE, current roadmap, project context, platform architecture, design system and the original target note. For AI tracks also read OL-11 and AI-Lesson-Template.
2. Preserve IDs, filename and existing agreed scope. Record any changes as proposed or user-approved; do not silently discard features. Cross-link overlapping modules instead of duplicating logic.
3. Identify what is stable knowledge and what needs verification. Use authoritative scientific or official technical resources for data, APIs and implementation details. Record sources and dates; check licences before bundling.
4. Produce a substantive detailed specification (normally 500–1,000 lines), with clear distinctions among MVP, later releases and excluded features.

## B. Required specification sections

| Area | Required content |
|---|---|
| Product | Purpose, audience, goals, non-goals, use cases, module ID, status |
| Feature registry | Stable feature IDs, priority, dependencies, completion criteria |
| Navigation | Routes, screen inventory, deep links, navigation transitions |
| UI/UX | Desktop/mobile layout, dimensions, tokens, component states, focus, touch, empty/error/loading states |
| Interaction | Input constraints, reset, undo where appropriate, keyboard, animation timeline and exact output behavior |
| Domain engine | Equations/algorithms, units, assumptions, invariants, pseudocode, precision, failure handling |
| Data | TypeScript schemas, sample fixtures, sources, data provenance and versioning |
| Architecture | Feature-first file tree, component ownership, pure functions, workers, optional dependencies |
| Persistence | LocalStorage/IndexedDB as appropriate, schema migration, import/export, privacy |
| Quality | Known-answer fixtures, edge cases, unit/integration/E2E tests, accessibility, performance budgets |
| Implementation | Sequenced AI build tasks, exclusions, acceptance gates, handoff instructions |
| Visual references | Reusable image-generation prompt; mobile, desktop, light/dark; distinguish mockups from working UI |
| Research/learning | Original notes, worked examples, code, exercises and answers, curated videos where relevant |

## C. Notes-first AI Academy workflow

- Preserve existing lesson IDs and the 12-track curriculum. A chapter can have multiple sections. Link prerequisites by stable identifiers; do not mark a concept complete merely because a title exists.
- Use the original [[Modules/AI-Academy/Templates/AI-Lesson-Template]] as the canonical format. The current Examples folder has 36 draft notes; prefer extending or correcting these rather than generating redundant alternatives.
- Start from a precise definition and intuition, derive equations with assumptions and shapes, work through numeric examples, include code with expected outputs and assertions, discuss pitfalls, provide exercises and solutions.
- Separate numerical demonstrations, simulated traces, and actual trained model inference. Never claim a fake animation is model execution.
- Add a lab contract for controls, state, trace events, validation, reset, expected results, responsiveness and fallback. Include direct links to official references and optional video resources. Verify links and permissions at release time.
- Review math and code independently. Run examples in a controlled environment; record the command, runtime, assertion results, and scope of validation. Passing a toy example is not validation of a full application.

## D. Coding workflow (when requested)

Read [[Architecture/Platform-Implementation-Handoff]] for original staging. Inspect the real repo and reconcile it with the vault. Build shell, module registry, theme, primitives and error boundaries first. Then implement one end-to-end module. Enforce feature boundaries and test pure logic before visualization. If multiple agents work at once, assign disjoint files and an integration owner; avoid concurrent edits to shared files or package manifests. Use Git branches, diffs and review. Keep any new architectural decision in the vault.

## E. File and backup discipline

- Active vault: `OpenLab/`. All file paths relative to this directory. Keep filenames stable; use a dated or checkpoint-named ZIP for new versions, not suffixes on individual notes.
- Before changing a file, retain the previous archive outside the vault. Never overwrite a historical archive in place. When creating a cumulative package, use the latest known good snapshot as input.
- Update the original master note if appropriate and update `Handoff/Progress-and-Roadmap.md` and continuation context. State the next single task explicitly. Regenerate an inventory if needed.
- Compare file contents/hashes to confirm unaffected documents remain unchanged; test ZIP integrity and verify the output path exists. Add new references to the asset index. Never claim backups exist without actual verification.
- If only a patch can be delivered, list exactly which paths must be replaced/added and retain the previous archive. Do not call it a cumulative archive.
- On the laptop keep the extracted active vault, a separate external-drive backup and optionally Git history. Do not depend on conversation attachments for indefinite retention. Do not store API keys or other secrets in Markdown or Git.

## F. Definition of done

Use separate states: initial draft, detailed proposal, approved scope, implemented, locally tested, independently reviewed, released. A line-count target alone is not completion. A specification is complete for its current draft scope only when the required sections are substantive, dependencies and assumptions explicit, and unresolved decisions recorded. Actual quality gates remain untested until code exists and tests run.
