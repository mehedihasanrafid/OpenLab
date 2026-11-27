---
title: OpenLab Platform Implementation Handoff
status: Ready for review before coding
updated: 2026-11-27
---

# OpenLab — Platform Implementation Handoff

Read [[Platform-Architecture]], [[Shared-UI-UX-Design-System]], [[../OpenLab]] first. This is the reusable initial coding prompt for Codex, Gemini or another coding agent. No module implementation is authorized by this handoff.

## Prompt

You are implementing the frontend-only OpenLab platform foundation. First inspect the repository and any AGENTS.md or existing conventions. If empty, create a React/TypeScript/Vite application in `apps/web` with npm and compatible locked dependencies. If existing, preserve working code and report conflicts with this spec rather than reinitializing or silently rewriting it. Read the linked architecture and UI/UX contract completely before editing. State a concise plan and actual files to modify. Do not install a backend, DB, auth, cloud AI, analytics, paid services, Tailwind, global state library or graphics engines by default. CSS Modules + shared tokens. Work in vertical slices and run checks after each.

### Slice 0 — Scaffold and contracts

- Create application bootstrap, strict TS config, package scripts, minimal lint/test setup, CSS reset and semantic tokens. React Router browser history; configure base path via deployment environment and document production rewrite requirements. No fixed deployment vendor.
- Implement typed registry and explicit lazy loader map. Register all 15 selected labs with accurate metadata and planned readiness; no mock working tools. Add unique identity, slug, category and readiness tests. No module engine files or datasets yet. For testing lazy loader behavior use a test fixture, not a public fake lab.
- Implement app shell, skip link, header, responsive navigation, footer, main landmark, route boundaries, planned and not-found states. Route pages should be small named coordinators. No mega App.tsx.

### Slice 1 — UI system

- Implement light/dark/system preference with validated localStorage and safe fallback; respect system changes when selected, reduced motion and mobile targets. No state loss on theme change.
- Implement shared Button, IconButton, Card, TextField, NumberField, Select, Checkbox, Status, InlineNotice, EmptyState, Dialog (native or reviewed accessible primitive), Panel, Toolbar, PageFrame, Workspace and ResultValue. Add other components only when a real use case arrives. Implement semantic HTML, visible labels, focus, errors and responsive sizing from the design system. A development-only gallery demonstrates actual variants; do not publish fake buttons or mock controls as features.
- Numeric field tests: blank invalid, zero valid, negative/scientific as allowed, parse rejects malformed/non-finite, bounds and reset. Pure parsing code separated from React. Handle intermediate editing state. Theme checks cover every component's actual color pairs.

### Slice 2 — Platform pages and storage

- Implement homepage, catalog with URL-backed search/filter/sort, lab overview, favorites/recents, about, settings, changelog, credits, 404. Use actual registry data, no generated fictional usage counts. Show planned modules clearly and do not imply release. Recents only for real tool launches. Favorites may bookmark planned lab overview as a deliberate UX option, using a separate `lab:<id>` key if enabled; otherwise only actual tools, document decision.
- Settings: preferences, motion, density (implement actual effect or defer control), local data reset confirmation, storage unavailable notification. No unused controls. No workspace DB until a module needs it. Implement safe storage helpers, schema checks, migration tests and denied/quota fallback. Preserve user data on invalid imports.
- Workspace archetypes A/B/C are reusable layouts, not scientific modules; use development fixtures to test dimensions, long labels, panel collapse, mobile stacking, keyboard and error/loading states. Do not create all 15 tool pages. All public links resolve or are explicitly unavailable.

### Slice 3 — Validate and prepare first module

- Unit test registry, search/filter, formatting, number parsing, preference and bookmark storage. Component tests cover labels, keyboard behavior, invalid/disabled states, theme, dialogs. E2E test routes, filters/history, theme persistence, mobile navigation, planned state, invalid routes, storage failure, actual deep links in production host/preview where possible. Check 320/390/768/1024/1440/1920 widths, both themes and reduced motion. Record what could not be tested.
- Run `npm ci` when lockfile exists; `npm run typecheck`, `npm run lint`, `npm run test`, `npm run build`, `npm run test:e2e` (configure scripts). Inspect initial bundle size and verify no heavy module imports. Document actual results and browser/device limitations. No unsupported claims of production readiness.
- Update README with exact local setup and static deployment instructions, module addition steps, tests and limitations. Provide short AGENTS.md pointing to docs, ownership rules and quality gate. Do not rewrite product specs unless requested; report suggested changes. Next work is OL-01 after its detailed spec is approved.

## Ownership for parallel AI work

| Workstream | Owns | Must not touch |
|---|---|---|
| Platform architect | `app/`, registry/contracts/loaders, app config, package/lockfile, route tests | shared component internals or page internals except agreed integration |
| UI engineer | `shared/styles`, `shared/ui`, `shared/layout`, dev gallery, component tests | app router, registry, package/lockfile without agreement |
| Page engineer (optional after contracts) | `pages/`, page styles/tests | shared contracts, module internals, package files |
| Module engineer (later) | `modules/<slug>/`, domain tests, approved data | other module internals and core shell; request registration change |

One integrator owns dependency edits, shared contracts and merges. Agents exchange proposed prop types, route signatures, tokens and change requests before coding; do not edit the same file concurrently. If only one agent, use slices in order. Use separate branches/worktrees for concurrent work. Do not force reset, overwrite uncommitted changes or replace existing files without inspection.

## Definition of done

| Gate | Evidence required | Initial status |
|---|---|---|
| Build/typecheck/lint | actual commands and output | NOT TESTED |
| Registry | all 15 IDs; unique slugs; valid readiness; planned not launchable | NOT TESTED |
| Routes | all public paths, 404, direct reload, history | NOT TESTED |
| UI | light/dark, mobile/desktop, genuine states, no fake actions | NOT TESTED |
| Accessibility | contrast pairs, keyboard, zoom/reflow, accessible names, manual screen reader where available | NOT TESTED |
| Storage | persistence, invalid schema, denied/quota, reset confirmation | NOT TESTED |
| Performance | bundle report, no eager scientific engines, measured device/browser | NOT TESTED |
| Privacy | no unintended network calls, no secrets or tracking | NOT TESTED |
| Documentation | actual setup, limitations, file ownership and next step | NOT TESTED |

Final agent report format: summary; files created/modified and why; decisions/deviations; commands and outcomes; quality gates PASS/FAIL/NOT TESTED/N/A with evidence; remaining blockers; next bounded task. Never mark a test as passed if not executed. Foundation approval does not approve module science or data accuracy.
