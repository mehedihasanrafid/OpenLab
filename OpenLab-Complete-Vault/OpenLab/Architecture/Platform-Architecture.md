---
title: OpenLab Platform Architecture
status: Proposed implementation baseline
updated: 2026-11-27
---

# OpenLab — Platform Architecture

Related: [[../OpenLab]] · [[Shared-UI-UX-Design-System]] · [[Platform-Implementation-Handoff]] · [[../Templates/Module-Specification-Template]]

## 1. Product contract

OpenLab is a public, extensible, frontend-only collection of interactive laboratories and utilities. A laboratory is a discoverable domain; a tool is a runnable workflow inside it. The platform shell is not a dashboard with fake widgets. It is a real catalog, navigation system and workspace host. Every released tool has a working computation, understandable inputs, output, examples, limitations and tests. All 15 selected module IDs remain stable; the candidate backlog is not approved scope. No custom backend, login, paid APIs, database server, advertising or analytics required for the foundation. No automatic external uploads. Browser execution does not imply that a page is available offline on first visit; offline installation is deferred.

## 2. Architecture decisions

| Decision | Default | Reason / alternative |
|---|---|---|
| App | React + TypeScript + Vite SPA | Shared workspace, fast iteration; Astro/static prerendering later if public SEO requires it |
| Routing | React Router, browser history | Human-readable routes; host rewrite required; HashRouter only if host cannot support rewrites |
| Structure | Feature-first, single `apps/web` | Existing engineering conventions; no premature packages or API folders |
| Styling | CSS Modules + CSS custom properties | Editable, predictable; Tailwind/shadcn opt-in via explicit decision, never a competing theme |
| State | Local React state, reducer for complex tool state, context for shared preferences | No global state library until a concrete need |
| Data | Versioned static assets, lazy module imports | No database dependency; independent provenance and releases |
| Processing | Pure TS first, workers for expensive computation | DOM/rendering separate from numerical logic |
| UI graphics | SVG → Canvas → WebGL as complexity increases | Accessible HTML controls always remain available |
| Persistence | Small preferences in localStorage; larger workspaces in IndexedDB only where necessary | Storage is optional, local, exportable; handle denial/quota/errors |
| Package manager | npm, lockfile committed | Pin and review compatible versions at implementation; no invented version numbers |
| Quality | TypeScript strict, ESLint, Vitest, React Testing Library, Playwright | Use targeted testing, not just screenshot approval |

Optional per-module dependencies (Three.js/R3F, D3, React Flow, math.js, KaTeX, TensorFlow.js, physics engines) are NOT base dependencies. Check version compatibility, bundle cost, maintenance and licences when adding. Prefer native HTML, CSS, SVG and browser APIs for straightforward controls. No dependency on AI services for runtime operation.

## 3. Information architecture and routing

| Path | Purpose | Required behavior |
|---|---|---|
| `/` | Discover | Featured tools, categories, search entry, continue recent if present; no fabricated statistics |
| `/labs` | Catalog | Search, filter, sort; filter state in URL; published tools usable, planned tools visibly unavailable |
| `/labs/:slug` | Lab overview | Tool cards, examples, prerequisites, data sources and limitations |
| `/labs/:slug/:tool` | Tool workspace | Route-specific controls, visual output, reset, help; optional preset query |
| `/favorites` | Saved tools / history | Local bookmarks and recents; empty state; remove/clear |
| `/about` | Product / methodology | Local-first explanation, accuracy limitations, attribution links |
| `/changelog` | Releases | Real dated records, no invented releases |
| `/settings` | Preferences | Theme, motion, density, privacy, local-data reset/export |
| `/credits` | Attributions | Dependencies/data/assets with licences |
| `/404` or catch-all | Not found | Return home/catalog; distinguish invalid from planned route |

Suggested categories: Chemistry, Physics, Astronomy, Electronics, Mathematics, Computer Science, Computer Engineering, AI, Hardware, Networking, Design, Utilities. Categories are metadata; a lab has one primary category and optional tags. Category filters do not create duplicate lab instances. Search covers names, descriptions, tool labels, synonyms and keywords. Normalize case/whitespace; deterministic title or relevance ordering; no remote search engine required. Initial home catalog must reflect actual readiness. Planned items have no working-tool claim, may link to a genuine overview only.

Route registry (initial IDs and stable proposed slugs):

| ID | Slug | Initial example tool slug (proposal) |
|---|---|---|
| OL-01 | periodic-table | explorer |
| OL-02 | universal-converter | unit-converter |
| OL-03 | electronics-toolbox | ohms-law |
| OL-04 | solar-system | explorer |
| OL-05 | physics-lab | projectile-motion |
| OL-06 | algorithms | sorting |
| OL-07 | graph-theory | graph-editor |
| OL-08 | mathematics | function-plotter |
| OL-09 | digital-logic | gate-playground |
| OL-10 | number-systems | base-converter |
| OL-11 | machine-learning | regression |
| OL-12 | molecular-explorer | viewer |
| OL-13 | pc-hardware | build-planner |
| OL-14 | networking | subnet-calculator |
| OL-15 | design-studio | contrast-checker |

Tool slugs can be refined in the module specs before release. Once public, preserve URL or redirect old paths. Module ID never recycled. Tool identity is `moduleId:toolSlug`, independent of displayed name.

## 4. Repository layout

```text
openlab/
  README.md                     # Setup, scripts, scope, contribution
  AGENTS.md                     # Short AI execution contract + doc pointers
  docs/                        # Copy/sync approved OpenLab Markdown notes
  apps/web/
    package.json
    package-lock.json
    vite.config.ts
    tsconfig.json
    index.html
    public/                    # favicon, explicitly public assets
    src/
      main.tsx
      app/
        App.tsx                # Providers + router
        router.tsx             # Route composition and fallbacks
        providers/             # Theme, preferences; error boundaries
      pages/
        home/                  # Thin page + local components
        catalog/
        lab-overview/
        favorites/
        settings/
        about/
        changelog/
        credits/
        not-found/
      modules/
        registry.ts            # Lightweight metadata, no graphics/data imports
        loaders.ts             # Explicit dynamic import map for available labs
        contracts.ts           # Module metadata/route types
        periodic-table/
          entry.tsx            # Public lazy entry point
          pages/               # Thin tool coordinators
          components/          # Element tile, inspector, etc.
          domain/              # Pure logic, domain types, validation
          data/                # Versioned datasets + provenance
          hooks/               # React orchestration
          workers/             # Optional isolated compute
          styles/              # Optional feature-level style sheets
          tests/               # Fixtures + tests
      shared/
        ui/                    # Button, field, slider, tabs, dialog...
        layout/                # AppShell, workspace, panel, page frame
        visualization/         # Legend, axes, viewport utilities
        lib/                   # Format, storage, safe import/export
        styles/                # tokens.css, themes.css, reset.css, global.css
        types/                 # Truly cross-domain contracts only
    tests/e2e/                 # Cross-module browser flows
```

Folders are created only when needed. No empty boilerplate, duplicate design system, giant utils file, or barrel that eagerly imports all labs. Co-locate `Component.module.css` with the component by default. Module notes remain the product contract; code and tests are the implemented behavior. Copy documentation into `docs/` deliberately; avoid conflicting copies of the same spec. Repository root holds documentation, not a second app.

Dependency rules: `app` → pages/modules/shared; pages → shared and public registry; modules → their own internals and shared; shared never imports app/pages/modules. No module-to-module private imports. Pure domain functions do not import React, DOM, storage or charts. Components derive results from domain functions. Move code into shared only after real reuse or explicit platform need. Prefer named components and small functions. Use aliases only if TS and Vite agree.

## 5. Module registry contract

Illustrative TypeScript contract (adapt into code, not a claim that it already exists):

```ts
export type Readiness = 'planned' | 'preview' | 'released' | 'retired';
export type Offline = 'not-tested' | 'session-local' | 'verified-offline' | 'network-required';
export interface ToolMeta {
  slug: string;
  title: string;
  summary: string;
  readiness: Readiness;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  keywords: readonly string[];
  offline: Offline;
  presetIds?: readonly string[];
}
export interface LabMeta {
  id: string; // validate /^OL-\d+$/ and uniqueness
  slug: string;
  title: string;
  summary: string;
  category: string;
  tags: readonly string[];
  readiness: Readiness;
  tools: readonly ToolMeta[];
  icon: string; // allowlisted icon key
  coverAsset?: string;
}
// entry.tsx exports a default React component receiving a validated tool slug.
export interface LabEntryProps { toolSlug: string; }
```

Metadata is serializable, cheap to import and searchable. Loader map holds explicit `() => import('./periodic-table/entry')` functions only for implemented modules; planned items cannot accidentally load nonexistent files. Use `React.lazy` once per loader (stable identity), Suspense and a per-tool error boundary; on invalid/retired/planned tool render appropriate state before loader invocation. Route boundaries reset on navigation. Loading errors provide retry or return to catalog; repeated chunk failure may require reload after deployment. Registry tests verify unique IDs and slugs, legal slug syntax, unique tool slugs, readiness/loader consistency, valid categories and presets. No eagerly loading all scientific datasets or engines.

## 6. Shared state, storage and presets

State scope: tool inputs, selection and play state local to tool; complex simulations use reducers or an engine ref; derived outputs computed from validated inputs (do not persist duplicates). Global preferences and favorites accessible through small contexts; no scientific results in a global store. URL is source of truth for catalog filters and small shareable presets. Route changes release animation frames, workers, observers, audio, canvas and WebGL resources. Never write storage on every animation frame; debounce intentional edits.

Local keys (proposed): `openlab:preferences:v1`, `openlab:favorites:v1`, `openlab:recents:v1`. Defaults: theme system, density comfortable, motion system, recents enabled. Cap recents at 20 and favorites at a documented reasonable limit (200 initially). De-duplicate by stable tool ID, most recent first, no tracking of sensitive inputs. Validate decoded JSON and migrate known old schemas; on invalid data offer reset, do not overwrite user data silently. If storage denied, keep in-memory state and notify once. Listen to storage changes for preferences/favorites across tabs, or document unsupported cross-tab edits. Reset preferences and clear saved projects are separate actions with confirmation for destructive clearing.

IndexedDB optional per-tool saved workspaces: store key/id, moduleId, toolSlug, schemaVersion, updatedAt, payload; transactions, migration, size caps and quota handling. Not required for shell. Export portable JSON envelope:

```json
{"format":"openlab-workspace","schemaVersion":1,"moduleId":"OL-01","toolSlug":"explorer","payload":{}}
```

Each tool defines payload schema, units, maximum size, supported versions and migration behavior. Import as untrusted data; parse, validate keys/types/ranges and show preview before replace; never execute scripts or imported HTML. Default JSON cap 2 MiB until tool-specific review; binary/media caps separate. Export creates Blob download, revokes object URL; copy requires user gesture and fallback. Preset URL uses only small non-sensitive fields, target <= 1,500 characters (project budget, not browser guarantee), parse defensively; use JSON export for larger or private states. No credentials, user data or API keys in URLs.

## 7. Scientific data and domain rules

Every dataset or asset has a manifest: ID, version, source URL, creator, licence, attribution, retrieval date, checksum where practical, transformations, field units, known gaps, validation method. Keep source and derived data separate; missing value is null, not 0. Reference data read-only and independent of preferences. Verify licences before public shipping; no scraping restricted content or copyrighted asset packs. Store quantities in canonical units (usually SI), convert at boundaries; dimensional validation for converters; preserve exact integer arithmetic with BigInt where needed (serialize as string); distinguish approximations and scientific constants by source/version. Use explicit rounding only for display; label precision, units, uncertainty, assumptions and model limits. Do not display NaN/Infinity as valid results; domain errors are typed, user-friendly, and prevent stale outputs from appearing current.

Suggested result contract: `type Result<T> = {ok:true; value:T; warnings?:string[]} | {ok:false; code:string; message:string; field?:string}`. Parse text without accepting blank as zero or partial numeric tokens; locale support deliberate. Constrain input length, ranges, total nodes/particles/samples before allocation. Formula tools use bounded parser/allowlist, never eval or Function, no arbitrary JS. Tests include known results, edge cases, conservation or invariants where relevant, precision tolerances, independently sourced fixtures. A working animation is not proof of physical accuracy.

## 8. Computation and rendering

Use HTML/CSS for ordinary controls, SVG for small interactive diagrams, Canvas for dense pixels/plots, WebGL only for 3D or demonstrated workload. SVG/Canvas coordinates derived from layout/viewBox, not fixed absolute viewport assumptions. Canvas handles ResizeObserver and device pixel ratio (cap default DPR at 2; test), pointer/touch, keyboard alternatives, textual result/accessible equivalent. WebGL feature detect, handle context loss, dispose geometry/materials/textures, offer reduced quality or meaningful text/2D fallback. Avoid global 3D engine import. No autoplay audio.

Simulations use explicit play/pause/reset/step; physics timestep independent of frame rendering, capped catch-up after hidden tab; deterministic seeds for reproducible examples; preserve input state on pause. Use requestAnimationFrame only while needed, pause when hidden or unmounted, cancel on cleanup. Avoid React setState for every object/frame; render via refs/engine and sample UI stats at reasonable rates. Worker protocol typed: `{type:'run', requestId, payload}` / `{type:'progress'|'result'|'error', requestId, ...}`; cancel messages only if worker cooperatively yields, else terminate/recreate. Ignore stale results by request ID; reject oversized payloads; avoid unnecessary structured cloning; transfer large buffers when ownership is clear. Heavy jobs must provide meaningful progress where calculable, cancel and recovery. No worker for simple arithmetic. WebAssembly only if measured bottleneck and reviewed binary licence.

## 9. Security, privacy and resilience

- No custom backend, analytics, tracking, telemetry or credentials by default. Browser bundles are public; `VITE_*` env is not secret. Optional network feature requires explicit review of CORS, licences, freshness, user consent and unavailable state.
- Avoid dangerouslySetInnerHTML; render imported text as text; sanitize approved markdown or SVG if introduced. Reject unsafe URL schemes, validate filenames, revoke object URLs; do not embed untrusted remote content by default. No arbitrary code execution from user files.
- Configure host CSP where supported, with explicit sources for assets/workers; avoid unsafe-eval; document any unavoidable exceptions, and test production behavior. Use HTTPS, dependency lockfile, review audit findings and licences. Browser-only cannot guarantee private local data on shared devices; state this in settings.
- Distinguish loading, empty, invalid input, unsupported capabilities, computation failure and network failure. Per-tool boundary isolates render failure; async/worker errors handled explicitly. No fake success. Reset returns to documented default; destructive clear asks confirmation. Data fetch failure must not break shell. Never label stale cached live data current.

## 10. Deployment and performance

Use static host supporting SPA fallback to `index.html` for application routes but not missing static assets. Default browser history, explicit base path (`/` for root, `/repo/` for project subpath) and router basename matching build config. If GitHub Pages cannot provide chosen rewrite, use hash routes or another host and document URL trade-off. Test production build direct deep links, reload, back/forward, invalid routes and asset requests. Vite deployment reference: https://vite.dev/guide/static-deploy.html . SPA may have limited crawlability/social previews; add per-route prerendering later, not a backend requirement. First-load shell works on network; previously loaded tools can compute locally but not guaranteed reopen offline. Service worker/PWA deferred until versioned caching, update flow, cache quota, offline matrix and recovery tested.

Proposed budgets (measure and adjust with justification; not achieved results): shell entry JS <= 200 KiB gzip excluding optional module chunks; CSS <= 40 KiB gzip; no initial WebGL/ML/data chunks; target LCP <= 2.5 s and CLS <= .1 on representative mobile lab test, record conditions; input feedback within 100 ms for ordinary controls; target 30 fps minimum during default simulation on modest hardware, with quality fallback. Track transfer size, memory, long tasks and worker time separately; use dynamic imports and progressive asset loading, optimized thumbnails, no autoplay video. Benchmark on 8 GB laptop/integrated graphics and Android phone when available; DevTools throttling is proxy, not physical test. Performance failures must be reported, not hidden by increasing budgets without approval.

## 11. Testing and release

Scripts contract: `npm run dev`, `npm run build`, `npm run preview`, `npm run typecheck`, `npm run lint`, `npm run test`, `npm run test:e2e`. Configure actual scripts in app; CI from app root uses npm ci and exact lockfile. Vitest unit/fixture tests; React Testing Library for semantic interactions; Playwright Chromium plus other browsers when available. Test 320, 390, 768, 1024, 1440, 1920 CSS px; both themes, keyboard, reduced motion, zoom, storage denial, unknown routes and error boundary. Verify catalog filters and bookmarks persist, actual tool computation, import/export and reset. No browser testing claim if only unit tests ran. CI blocks on failing required checks; review dependency/asset licence and data manifest. Release only when tool-specific accuracy and shared accessibility gates pass. Status values: PASS / FAIL / NOT TESTED / N/A with evidence. Preview status for incomplete tools only if honestly labelled and useful; do not publish empty placeholders.

## 12. Delivery order

P0 scaffold, contracts, tokens, shell, registry, routes, settings and primitive UI. P1 catalog and favorites, documented component gallery, error/loading/empty states, tests. P2 first real vertical slice OL-01 after its approved module spec; verify lazy loading, dataset provenance, controls and responsive workspace. P3 OL-02 and OL-03 reuse proven primitives, refine shared contract explicitly. P4 expand remaining selected labs in module priority order; no mandatory implementation of backlog. Optional PWA, i18n (English first, Bangla later), search indexing and external data after foundations proven.

## 13. Decision log / unresolved

- Proposed: browser router + rewrite-capable static host, npm, no new global state library, no base graphics framework, CSS Modules. These choices are reversible before implementation.
- Pending: product name/trademark check before public launch, final visual identity, hosting provider, package versions/compatibility, actual datasets and licences, module-specific tool slugs, real performance baselines, physical device checks.
- Evidence: architecture is a specification; no code implemented, runtime or release checks executed here. Accessibility targets reference https://www.w3.org/TR/WCAG22/ ; implementation conformance remains NOT TESTED.
