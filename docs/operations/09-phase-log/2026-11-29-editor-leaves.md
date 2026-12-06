---
title: Editor leaves
type: log
status: active
created: 2026-11-29
updated: 2026-12-06
description: The design editor leaves the tree for kol-fxr
tags:
  - domain/workflow
  - audience/agency-internal
related:
  - "[[INDEX|Phase log]]"
---

# Editor leaves

**Run:** 2026-11-29. **Plan:** `.kol/llm-context/plan-2026-11-29-editor-leaves-the-ds.md` (W2, then W5 the same day; W1 checked before it, W3 and W4 not part of the W2 run). **State:** W2 built and checked locally, nothing published; W5 published kol-component 0.383.0 and kol-theme 0.229.0. Everything that left is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/020-editor/editor-leaves/`.

## Phases

| Phase | What was done | Measured |
|---|---|---|
| 2.1 | `packages/design-editor`, `apps/editor`, `apps/editor-hub` and `apps/tuner` moved to `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/020-editor/editor-leaves/` (688 source files, 111,275 lines, without node_modules and dist); the root `build`, `editor`, `editor-hub`, `tuner` and `hubs` scripts, `vercel.json`'s two rewrites, `validate-native-title`, `validate-relative-imports` and `validate-render` forget them; `extract-editor-icons.mjs` moved with them | `@kolkrabbi/design-editor` in every `package.json`, `scripts/` and `pnpm-lock.yaml`: 0; `pnpm install` exit 0; workspace links intact |
| 2.2 | The showcase drops the dependency, the `@source` line, the three Vite aliases, the editor, editor-hub and tuner rows on Apps, the `app` tier on Packages and the package's about page; `figma/TimelineDock.figma.js` points at kol-component's `TimelineDock`; `figma/Timeline.figma.js` (TimelineRail, which only the editor ships) moved out; the usage indexes and the manifest tree regenerated | showcase builds; the nav walk opened 761 pages, no nav row points at an editor app or package page, 9 pages log console errors that are not the editor's (below) |
| 2.3 | ARCHITECTURE §3 and §4 strike the app tier and the build exception with the date and his words (the struck text in `_tmp`); `14-design-editor-system.md` moved out, its index entry and links cleaned (history keeps the words, unlinked); live instructions corrected in the kolbox system, tuner, app anatomy, package topology, technical stack, publishing, the apps tier docs and the shipped packages list | `pnpm validate:vault-links` clean (1006 resolve); install or mount instructions for the package in `docs/` outside dated history: 0 |

| 5.1 | `packages/tuner`, kol-component's `LogoSystem`, `LogoTuner` and `logoBoard.jsx` (with the `logoInks` export and the `@kolkrabbi/kol-tuner` dependency), their 28-line board block in kol-theme, the two showcase previews, their classification and inventory rows, `27-tuner.md` and its index, topology and stack rows moved out; kol-component 0.383.0 and kol-theme 0.229.0 published with BREAKING entries; the drop on the retirements history and the shipped packages list; `@kolkrabbi/kol-tuner` deprecated | `kol-tuner`, `LogoSystem`, `LogoTuner`, `logoBoard` over `packages/*/src`, `showcase/src` and every `package.json`: 0; registry below |
| 5.2 | `apps/mixer`, `apps/mixer-hub`, `apps/rack`, `apps/rack-hub` and the showcase's `sets/mixer.jsx` and `sets/rack.jsx` (each only re-exported its app) moved out; their four Apps rows, two set families, two `@source` lines, the root `build`, `hubs` and four dev scripts and `validate-render`'s two hub entries removed; the four apps tier rows moved to `_tmp` with W2's | `apps/(mixer\|rack)` over `package.json` files, `scripts/`, `vercel.json` and `showcase/src` outside dated open-questions: 0; `pnpm install` exit 0; showcase builds; no link on Apps or the kol-hardware page points at a mixer or rack app (kol-hardware's RackRow, RackCase and RackSlot stay) |
| 5.3 | brand-hub's Editor opt-in row, `/editor` route, `EDITOR_URL` and `EditorDoor` removed (and the `Button` import only they used); the showcase's brand-hub row and `validate-render` forget `/editor` | brand-hub builds; `EDITOR_URL\|EditorDoor` in its App.jsx: 0; `/editor` now lands on the book, 0 console errors on Settings |

W5 moved 26 files (1,996 lines) for 5.1 and 983 files (49,349 lines) for 5.2, without node_modules and dist.

## Decisions

| Who | Ruling |
|---|---|
| user | The editor leaves KOL: *"now fxr has fully taken editor so we dont really need it do we?"* |
| agent, for review | `apps/tuner` left too: it imported the editor's `RightRail` and `TunePanel` by path, and their import tree is the whole editor (603 files). kol-tuner the package stays |
| agent, for review | The showcase's Design editor set stays: it renders kol-component parts only, which are W4's ruling |
| agent, for review | brand-hub's Editor page still opens `/apps/editor/`, which is gone; left for his word (closed by 5.3 the same day) |
| agent, for review | 5.3: brand-hub's Settings keeps its now empty Apps heading and the `editor: true` opt-in default; the brief kept the rest of the file untouched |
| agent, for review | 5.3: the showcase's brand-hub row loses its `/editor` route, the `editor (app)` opt-in and "and the editor as an opt-in app" |
| agent, for review | 5.2: the canvas family and studio adoption docs still name `apps/rack` and `apps/mixer-hub` files as where a pattern came from; left as history |
| agent, for review | `apps/metric`'s `repo-metrics.json` left as it is: it is kol-website's measured data with no generator in this repo |

## Other homes

Not the editor's.

The nav walk's console errors on 9 of 761 pages come from parts this run did not touch: `/components/brand`, `brand-assets` and `brand-book` (a Router inside a Router), `/components/glyph-metrics-grid` (a font file served as HTML), and five dashboard cards (`applied-card`, `card-row`, `quad-split`, `ratio-bar`, `tower`: a hex helper handed no colour). `validate:native-title` reports 13 violations, all in kol-component and kol-framework.
