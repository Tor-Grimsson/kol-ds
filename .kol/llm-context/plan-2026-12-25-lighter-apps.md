# Plan — Lighter apps: the workbench, the old showcase, tools and layouts

**Raised:** 2026-12-25, him. Points verbatim: P1 "is all of this neccessary? what about the old showcase at root? and workbench? how do these things tie into the report and usage" P2 "we cant retire chess yet at least it was put on ds and the other repo hasnt taken anything back." P3 "why do you want to keep layout and tools" P4 "put it in a seperate plan, so we can finish this plan".
**Status:** TALK — 2026-12-25. Not approved: every phase below is my proposal, none ruled by him ("i ddint approve what you wrote ... its just planned TALK"). Only ruled: chess stays. Nothing built.
**Shape:** W › phase › list.
**In one line:** `apps/` becomes showcase, chess, folio and metric with their fixtures; the workbench, the media app, tools, layouts and the old root showcase's pages leave.
**How it ties to usage:** a file in `apps/` counts as a user of a part. 24 parts are alive only through a demo app: 9 charts through metric, 10 through chess, 4 through layouts, 2 through tools.
**Laws carried:** nothing deleted (to `_local/retired/` with an INDEX row); no git; `pnpm validate` once, at the end.
**How a phase closes:** on its acceptance line. One look at the showcase when the plan closes.

## W1 — The workbench and the media app leave

### 1.1 — Out of the tree — TALK
- `workbench/` (78 stories; the showcase examples do the job) and `apps/media` (a copy of kol-website's app) go to `_local/retired/`, out of the workspace file and the root scripts. `apps/media-fixture` stays while layouts reads it.
- Stays, his word: `apps/chess` ("we cant retire chess yet ... the other repo hasnt taken anything back"). Stays: `apps/metric`, the one place the dashboard charts are drawn; `apps/folio`, the host of kol-folio.
- **Acceptance:** `pnpm install` resolves; 0 mentions of `workbench` or `apps/media/` in `package.json`, `pnpm-workspace.yaml` and `scripts/`.

## W2 — Tools and layouts fold into the showcase

### 2.1 — Pages and full-screen routes — TALK
- The five tools pages (markdown, search, growth, catalog, terminal) become showcase pages. The four frames and their demo apps become full-screen showcase routes, outside the showcase's own frame. `apps/tools` and `apps/layouts` go to `_local/retired/`; the fixtures only they read go with them.
- Every script, doc and gate that names `apps/layouts` or `apps/tools` (`validate-open`, the frame docs, `placements.js`) points at the new routes.
- **Acceptance:** every page the two apps showed opens in the showcase, within 1px of before; 0 mentions of `apps/layouts` or `apps/tools` outside `_local/`.

## W3 — The old showcase at the root

### 3.1 — Data stays, pages go — TALK
- 46 scripts read its data (`showcase/src/nav`, `showcase/src/usage`). That data moves to one home beside the scripts; the scripts follow. Its pages, previews and homes go to `_local/retired/`, with anything the public showcase still lacks moved over first and named.
- **Acceptance:** `showcase/` is gone from the workspace; every extract and validate script runs clean; `pnpm validate` passes.

## W4 — Recount

### 4.1 — Usage without the retired apps — TALK
- `pnpm extract:figma-sync` again: parts whose only user was a retired app are listed with a proposed verdict, for one ruling.
- **Acceptance:** the list exists; 0 parts counted as used by a path that no longer exists.
