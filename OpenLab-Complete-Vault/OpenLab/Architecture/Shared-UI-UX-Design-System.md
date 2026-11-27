---
title: OpenLab Shared UI UX Design System
status: Proposed implementation baseline
updated: 2026-11-27
---

# OpenLab — Shared UI/UX Design System

Related: [[Platform-Architecture]] · [[Platform-Implementation-Handoff]] · [[../OpenLab]]

## 1. Design direction

OpenLab should feel like a professional digital scientific instrument combined with a public educational website. Clarity first, visual impact through real interactive content, not background decoration. The homepage can be expressive; the workspace must be calm and precise. Use neutral surfaces, restrained blue accent, technical diagrams, crisp borders and 4–8 px corner radii. Avoid glassmorphism, excessive gradients, huge blank hero sections, card-in-card nesting, over-rounded controls and unnecessary animations. Give each laboratory a distinct scientific visual language within a common shell. Light/dark/system themes are equally supported. Initial design tokens below are proposed, not immutable branding. All measurements in CSS px at default zoom; implement with rem where appropriate.

## 2. Layout system

Breakpoints: mobile <640; compact 640–767; tablet 768–1023; desktop 1024–1439; wide >=1440. Prefer available container width over device labels; use CSS grid/flex, minmax(0,1fr), min-width:0, wrapping and container queries where justified. Avoid absolute positioning of page content. Test 320/390/768/1024/1440/1920 px and 200% zoom. At 400% zoom verify reflow where required; scientific diagrams needing two-dimensional space may have labelled local scrolling and an alternative representation. No whole-page horizontal overflow.

| Dimension | Mobile | Tablet | Desktop / wide |
|---|---:|---:|---:|
| Global header | 56 | 60 | 64 |
| Content padding | 16 (12 at narrow widths) | 24 | 32 |
| Main content max width (public) | fluid | fluid | 1440 |
| Workspace max width | fluid | fluid | none; use available space |
| Public column gap | 12 | 16 | 24 |
| Card padding | 16 | 16 | 20 |
| Workspace rail width | drawer | 56 optional | 224 expanded / 56 collapsed |
| Inspector width | full / sheet | 280 when fits | 320 default, 280–400 optional |
| Workspace internal gap | 12 | 16 | 16 |
| Main toolbar | 48 min, wraps | 48 min | 48 min |
| Controls | 44 min touch | 40–44 | 36 compact / 40 default |
| Footer padding | 24 | 32 | 40 |

Public grid: 1 column <640, 2 at 640+, 3 at 1024+, 4 at 1440+ if card width >=260. Public max-width 1440 includes content padding (border-box). Home may use mixed feature widths but preserve reading order. Workspace uses three archetypes: A calculator (input/results columns, optional explanatory graph), B visual explorer (main canvas + inspector), C node editor/simulator (tool palette, canvas, inspector + optional bottom console). A/B omit persistent rail unless needed; C rail collapses at narrow widths. At 1024–1199 choose two columns (canvas and inspector); at >=1200 allow all three only if main region retains >=480 px. Below 1024 move inspector under main or to labelled drawer; on narrow phones default stacked view. A mobile user must be able to access controls and outputs without dragging or obscured focus. Use min-height rather than fixed height for ordinary layouts; tool canvas target 360 px desktop and 240–320 mobile where meaningful, with expand action. Workspace may use available viewport height for immersive editors but never trap page scroll. Only one intentional scroll region per panel; sticky controls must not obscure focused content.

## 3. Page-by-page contract

### Homepage `/`
Header: wordmark + icon, Labs link, About, search, theme, favorites; compact screen uses menu with labelled buttons, not icon-only mystery navigation. Active route indication. Hero: concise title “Explore. Experiment. Create.” (draft copy), one-sentence purpose, search field and browse link; 2-column feature composition on wide screens, single column mobile. Hero height content-driven, not full viewport. Featured tools: maximum 4 actual released/preview tools with representative cover or real visualization, status, description, launch link. Categories: icon, title, short description, actual count computed from registry if shown. Recent tools only if data exists. About strip explains browser computation and local data. Footer: About, changelog, credits, privacy and optional real repo link. No fake user counts, testimonials or statistics.

### Catalog `/labs`
Breadcrumb, H1, count computed from filtered items, search, filters (category/readiness/difficulty/offline when meaningful) and sort. Filter chips removable; clear all; URL persists filters and back/forward. Desktop controls in toolbar or filter rail, mobile filter dialog with apply/clear and result count. Cards: cover optional 16:9 (reserve aspect ratio), category label, title, 2–3 line summary, readiness label when not released, launch/overview link, separate favorite button. Do not nest button inside link. Loading skeleton only if async data, empty state with clear filters, planned catalog item explicitly labelled and no enabled launch action. Default sorting stable: released first then title; search uses relevance with title tie-break. Tab order matches visual order.

### Laboratory overview `/labs/:slug`
Breadcrumb (Home > Labs > Lab), title, category, short educational introduction, tool cards, sample use cases, data and assumptions, source links, related labs if actually relevant, planned features clearly separated. Each tool card provides title, purpose, readiness, difficulty, open action, optional example preset. No broken URLs. Overview can be public even if all tools planned, with clear explanation and no fake controls.

### Tool workspace `/labs/:slug/:tool`
Header compact, breadcrumb/parent link, tool name and short description. Toolbar groups: primary action (calculate or run only when needed), play/pause/step if simulation, reset, example/preset picker, share/export if implemented, help. Main work area shows data or visualization with labelled axis/unit, legend and accessible summary. Parameter inspector has logically grouped sections with visible labels, units, defaults, bounds and inline help; output panel highlights primary result, precision, warnings and supporting values. Explanation/source panel below or side tab; model limitations visible near results, not buried. Empty/initial state meaningful default or explicit “Enter values”; loading indicators only for real work; avoid overlaying whole tool during minor update. Input error disables relevant execution and invalidates old result or labels it explicitly stale. Mobile order: title → essential controls if calculator / visual if explorer → inspector → results → explanations; when visual first, provide jump-to-controls button. No permanent full-screen modal for routine settings. On navigation preserve only intentionally stored data; reset does not erase favorites or settings.

### Favorites / settings / about / credits / changelog / 404
Favorites: saved list, recent list, remove buttons, empty states, confirmation only for clear all. Settings: theme radio, motion preference, density, local-data management, explanatory copy; show confirmation for clearing workspaces, distinct from reset theme. About/credits: readable text width 72ch, methodology, links, attribution. Changelog uses actual dated releases. 404: clear title, return to catalog/home. Unsupported capabilities state explains feature and available fallback. Error state shows safe message, retry/navigation, no stack trace or sensitive input.

## 4. Workspace wireframes (1440 desktop, 390 mobile)

Illustrative relative positions; not absolute CSS coordinates. Desktop common shell 64 px header; 32 px side padding; canvas area grows. If rail 224, inspector 320, two 16 gaps and 64 padding, main width is 800 px at 1440. Without rail main is 1040 px. Mobile 390 with 16 padding has 358 px usable. Exact geometry adjusts to module content.

```text
DESKTOP / immersive explorer
┌─────────────────────────────────────────────────────────────┐
│ Logo  Labs  Search                          Theme  Favorites │ 64
├─────────────────────────────────────────────────────────────┤
│ Labs / Chemistry / Periodic Table                           │
│ Periodic Table                       Reset  Presets  Help   │
├──────────┬─────────────────────────────┬────────────────────┤
│ Tools    │ Visual toolbar / legend     │ Parameters         │
│ 224      │                             │ 320                │
│ optional │ Main interactive visual     │ Label + unit       │
│          │ flexible width              │ Input + slider     │
│          │                             │ Result / details   │
│          │ Accessible summary          │ Warnings           │
├──────────┴─────────────────────────────┴────────────────────┤
│ Explanation · formulas · dataset · limitations             │
└─────────────────────────────────────────────────────────────┘
MOBILE / explorer
┌──────────────────────────┐
│ Logo     Search  Menu    │ 56
│ Breadcrumb               │
│ Title                    │
│ Preset  Reset  Help      │ wraps
│ Visual + legend          │ local scroll only if necessary
│ Jump to controls         │
│ Parameters               │
│ Results / accessible data│
│ Explanation & sources    │
└──────────────────────────┘
```

## 5. Design tokens (source of truth)

Proposed `shared/styles/tokens.css`, `themes.css`, `global.css`, reset. Use semantic custom properties rather than raw colors in component modules. Separate category-specific tokens; never repurpose success/error colors as arbitrary series colors. Use `data-theme` on document root resolved from light/dark/system; set `color-scheme` accordingly; read small validated preference before app paint where practical without violating CSP. Theme switching must not reset a tool's state. Use system font stack initially; no external font request. Optional licensed self-hosted font later. CSS examples are starter contract, not actual app files.

| Semantic token | Light | Dark | Usage |
|---|---|---|---|
| bg | #F4F6FA | #0C111B | page |
| surface | #FFFFFF | #141C29 | cards, panels |
| surface-alt | #E9EEF5 | #202C3D | secondary panels |
| text | #182235 | #EAF0F9 | primary text |
| text-muted | #475569 | #ACBBD0 | secondary text |
| border | #CFD8E4 | #364559 | decorative separators |
| control-border | #64748B | #8292A8 | input outlines / meaningful boundaries |
| accent | #1D4ED8 | #8AB4FF | links, selected, focus |
| on-accent | #FFFFFF | #0C111B | filled primary control text |
| success | #166534 | #86EFAC | meaningful success text |
| warning | #854D0E | #FDE047 | warning text |
| danger | #B91C1C | #FCA5A5 | error text |
| info | #075985 | #7DD3FC | information text |

Contrast: verify text on each intended surface, primary button label on accent, meaningful input border on surface, and focus on adjacent surfaces. Decorative border is not sufficient as only input boundary. Status text use with icon and message; backgrounds may be surface-alt only if contrast checked. Chart series colors require separate accessible palettes with shape/dash/labels. Initial named palette contrast check is not a WCAG conformance claim. WCAG 2.2 AA target: ordinary text 4.5:1, large text 3:1, essential non-text UI/graphics 3:1 where applicable; exceptions per standard. See https://www.w3.org/TR/WCAG22/ .

```css
:root {
  --font-ui: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Consolas, monospace;
  --space-1: .25rem; --space-2: .5rem; --space-3: .75rem;
  --space-4: 1rem; --space-5: 1.25rem; --space-6: 1.5rem;
  --space-8: 2rem; --space-10: 2.5rem; --space-12: 3rem; --space-16: 4rem;
  --radius-sm: 4px; --radius-md: 6px; --radius-lg: 8px;
  --control-sm: 2.25rem; --control-md: 2.5rem; --control-touch: 2.75rem;
  --duration-fast: 120ms; --duration-normal: 180ms; --duration-panel: 240ms;
  --ease-standard: cubic-bezier(.2,.8,.2,1);
  --focus-width: 2px; --focus-offset: 2px;
  --z-sticky: 10; --z-popover: 30; --z-dialog: 50; --z-toast: 60;
  --content-max: 90rem; --reading-max: 72ch;
}
:root, :root[data-theme="light"] {
  color-scheme: light;
  --bg: #F4F6FA; --surface: #FFFFFF; --surface-alt: #E9EEF5;
  --text: #182235; --text-muted: #475569; --border: #CFD8E4;
  --control-border: #64748B; --accent: #1D4ED8; --on-accent: #FFFFFF;
  --success: #166534; --warning: #854D0E; --danger: #B91C1C; --info: #075985;
  --shadow-popover: 0 8px 24px rgb(24 34 53 / 12%);
}
:root[data-theme="dark"] {
  color-scheme: dark;
  --bg: #0C111B; --surface: #141C29; --surface-alt: #202C3D;
  --text: #EAF0F9; --text-muted: #ACBBD0; --border: #364559;
  --control-border: #8292A8; --accent: #8AB4FF; --on-accent: #0C111B;
  --success: #86EFAC; --warning: #FDE047; --danger: #FCA5A5; --info: #7DD3FC;
  --shadow-popover: 0 8px 24px rgb(0 0 0 / 35%);
}
:focus-visible { outline: var(--focus-width) solid var(--accent); outline-offset: var(--focus-offset); }
@media (prefers-reduced-motion: reduce) {
  :root { --duration-fast: 0ms; --duration-normal: 0ms; --duration-panel: 0ms; }
}
```

Typography: body 16/24; dense labels 14/20; captions 12/18 only for ancillary information; H1 public 36/44 desktop, 28/36 mobile; H1 tool 24/32; H2 22/30; H3 18/26; card title 16/24 semibold; major number 28–36, tabular numbers; code/math mono for literals, KaTeX optional for formula rendering. Use weights 400/500/600/700. Do not use all caps for long labels. Keep text line lengths sensible. Avoid low-contrast tiny labels. Links recognizable by underline or other non-color cue. Buttons sentence case. Use 4 px base spacing, major sections 32–48 public, 16–24 workspace. Cards radius 8, controls 4–6, badges 4 or small rounded label; border 1 px; shadows only overlays/raised elements, not every card. Hover/focus/pressed states can use surface-alt/borders without lowering text contrast; validate actual pairs. Disabled controls visibly unavailable and not the only means to explain why.

## 6. Component inventory and behavior

| Component | Contract / initial variants |
|---|---|
| Button / IconButton | primary, secondary, outline, ghost, danger; small/default/touch; icon-only accessible name; loading keeps width, prevents duplicate action; no navigation button masquerading as link |
| Link / Breadcrumb | normal, active, external indication where useful; native anchor; current page semantic |
| TextField / SearchField | visible label or accessible name, helper/error, clear action, no placeholder-only labels |
| NumberField | raw text while editing; decimal/scientific input as needed; unit suffix, range, increment, parse/commit, invalid/empty distinct; don't clamp silently |
| UnitSelect / Select | native select for small simple options, accessible combobox for searchable large sets only; labels and keyboard behavior |
| Slider | linked exact numeric field where precision needed, min/max/step + current value, keyboard arrows; unit shown |
| Checkbox / Radio / Switch | native semantics, labels; switch only immediate on/off; radio for exclusive options |
| Tabs | accessible tablist, keyboard arrows, selected panel, active underline; lazy panels only if state handled |
| Accordion / Disclosure | native details/summary where suitable; open state and meaningful headings |
| Card / LabCard | semantic heading, link and separate controls, 1 px border, optional thumbnail, status, no nested interactive controls |
| Badge / Status | short label only, semantic color plus text; planned/preview/released not decorative |
| Dialog / Drawer | focus trap, labelled title, escape and close, restore focus, no hidden inaccessible content; use native/dialog or reviewed headless primitive |
| Tooltip / Popover | supplementary help, keyboard reachable, dismissible; critical info inline, no hover-only functionality |
| Toast / InlineNotice | polite live region for copy/save, persistent inline warning/error for important issues; never repeat every frame |
| Skeleton / Spinner / Progress | genuine load; determinate only with known denominator, status text + cancel if job supports it |
| EmptyState / ErrorState | reason, recovery, no fake data; distinguish unsupported, no results, not yet implemented |
| AppShell / PageFrame | header, nav, skip link, main landmark, public content width, footer |
| Workspace / Panel / Toolbar | responsive layouts A/B/C, grouped actions, labelled inspector and results |
| ResultValue / ResultTable | units, precision, stale/invalid status, copy only when valid, semantic table, tabular numbers |
| Legend / PlotFrame / Viewport | title, legend, units, controls, accessible summary; optional zoom/pan/reset, local overflow |
| PresetPicker / ResetButton / ExportMenu | deterministic examples, reset to defaults, only supported formats, no fake export |

Implementation state matrix for interactive controls: default, hover (pointer capable), focus-visible, active/pressed, selected/checked, disabled, loading, invalid, success (where meaningful), read-only. Every component documents its props, semantic HTML, controlled/uncontrolled contract, keyboard interaction, disabled reason and tests. Prefer native elements and CSS; adopt headless primitives for complex accessibility when justified, not copy entire UI library. Keep global reset minimal; use CSS Modules and semantic tokens. If Tailwind selected later map its theme to these tokens, no second source of truth.

### Scientific number input contract

Separate raw string from validated domain value; `''`, `'-'`, `'1e'` may be temporary edits, not valid outputs. Commit on Enter/blur or update live when valid (choose per tool). Invalid message identifies acceptable range/format. `min/max/step` are UI constraints, domain validates independently. Do not block paste or keyboard; use appropriate inputMode where practical. Use real label associations and aria-describedby for helper/error. Preserve user precision in domain; format with Intl or explicit scientific notation at display. Do not make all slider changes announce huge live updates. Reset only tool state. Show result stale immediately if current input invalid or worker pending.

## 7. Visualization rules

Use real visuals derived from data; no fake animated graphs. Define model and view coordinate conversion explicitly. Axes include labels/units and meaningful ticks; legends map shape, dash or label as well as color. Explain if logarithmic, normalized, simulated or not to scale. Prefer zero baseline when appropriate for bar charts; disclose truncation or log axes. Chart hover details also reachable by keyboard or table. For 3D: visible orbit/zoom/pan/reset controls, keyboard equivalents, named object list, quality toggle, accessible description; avoid auto-rotation by default or offer pause. For diagrams: selected elements use outline + text, not color alone. Simulations: explicit play/pause/step/reset, speed indicator, duration/time units, reduced-motion behavior and no seizure-inducing flashes. Default viewport fits content; preserve selection on resize, do not reset data. Dense periodic table supports grid/list alternative and local pan/scroll if necessary. Colors for element families or graph series are module-owned and reviewed for both themes; category tint never overrides common action semantics.

## 8. Accessibility and responsive interaction

Target WCAG 2.2 AA; actual validation separate. Use landmark structure, one main H1, logical heading order, skip link, labelled controls, visible focus and reading order. Minimum AA target size 24x24 CSS px subject to standard exceptions; project touch default 44x44, compact pointer controls 36–40 with sufficient spacing. Do not rely on drag, hover, color, audio, orientation or gestures alone; offer button/keyboard alternatives. Native HTML buttons/links, no div role button when avoidable. Modal focus management and restoration; no keyboard traps; escape closes modal not entire tool. Live regions announce completed actions and errors, not rapidly changing graph values. Respect reduced motion and pauseable motion; no essential transition requires animation. Text scales and wraps; 200% zoom and 320 CSS px reflow, scientific local scrollers labelled and accessible. Contrast against actual backgrounds for both themes including hover/selected/focus, not just base colors. Manual screen-reader check (NVDA/VoiceOver/TalkBack as available), keyboard and touch; automated axe optional, not proof alone. Provide clear failure path when WebGL, storage, worker or import unavailable.

## 9. Motion, loading and feedback

Fast 120 ms color feedback, normal 180 ms, panel 240 ms; animate transform/opacity when appropriate, avoid layout thrash; reduced motion zero decorative durations. Scientific motion separate from UI animations: user controls play/pause and speed, preserve educational meaning in static/step mode. No infinite background animation. On slow tasks show message, progress if measurable, cancel and retry; do not falsely report percentage. Instant local actions update immediately, toast only if feedback useful. Preserve layout dimensions during loading; no unexpected jump after lazy import. Error messages describe what happened and what to do, no generic “something went wrong” without recovery. Status labels always textual, not just color.

## 10. Component gallery and quality gate

Create a development-only component gallery (route or Storybook only if justified) with all variants in both themes, interaction states, long text, narrow width, loading/error and reduced motion. No gallery bundled in production unless intentionally shipped as OpenLab Design Studio with separate scope. For every tool, record screenshots desktop/mobile and theme states, keyboard pass, accessible labels/alternative controls, actual contrast, scientific known-answer tests, responsive checks, live performance and code review. Mark PASS / FAIL / NOT TESTED / N/A with evidence. No WCAG conformance claim from palette calculation alone. Proposed palette, sizing and brand are open to review; no visual assets generated or code run as part of this document.

## Appendix A — Calculated contrast evidence (2026-11-27)

WCAG relative luminance formula applied to proposed opaque sRGB hex values. Worst ratio across bg, surface and surface-alt is reported; primary button uses on-accent vs accent. This tests static pairs only, not rendered UI or full WCAG conformance.

| Pair | Light min | Dark min | Target | Status |
|---|---:|---:|---:|---|
| text | 13.66:1 | 12.31:1 | 4.5:1 | PASS |
| text-muted | 6.50:1 | 7.23:1 | 4.5:1 | PASS |
| accent | 5.75:1 | 6.75:1 | 4.5:1 | PASS |
| success | 6.12:1 | 10.04:1 | 4.5:1 | PASS |
| warning | 5.88:1 | 10.70:1 | 4.5:1 | PASS |
| danger | 5.55:1 | 7.43:1 | 4.5:1 | PASS |
| info | 6.49:1 | 8.46:1 | 4.5:1 | PASS |
| control-border | 4.08:1 | 4.45:1 | 3:1 | PASS |
| on-accent | 6.70:1 | 9.04:1 | 4.5:1 | PASS |

Focus accent also meets 3:1 against the three tested base surfaces. Focus around accent-filled buttons, hover/selected/disabled states, chart palettes, actual component rendering and keyboard/screen-reader behavior remain NOT TESTED. Use an offset or dual-color ring where adjacent fill matches focus color.
