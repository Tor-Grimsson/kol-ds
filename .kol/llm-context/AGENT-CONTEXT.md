# kol-design-system — Agent Context

Current state, roadmap, gotchas, and contracts. Read with `ARCHITECTURE.md`.

## What this is

The maintenance home + npm host + showcase for the KOL design system. See `ARCHITECTURE.md` for the load-bearing decisions.

## Never say to him (his word, 2026-12-27)

- Figma work that is owed. Log it in `.kol/llm-context/figma-owed.md` and say nothing; he says when Figma work starts.
- Deploying, pushing or anything git. They are his.
- Old parked items. When he asks what is parked, give what is live and in plain words.

## Later — user ideas, not scheduled





## Figma page setup — one source

KOL Figma pages follow `~/.claude/skills/kol-figma/PAGE-SETUP.md` (the kol-figma skill) by default: a guide since 2026-12-04, a departure is named in the report; util parts and `doc` colours hold without exception. Read it before any Figma brief; never restate it.

**Figma, his ruling 2026-12-09:** grab from fxr's Figma file `fxr--kol` (`uaSKxmR49yOgWg9c3fTwpi`), do not draw from scratch; correct against the code. Open from that session: empty Media states, the Folio landing, the variable and component sync since 12-05 (`session-log/2026-12-09-figma-media-folio-workshop.md`). LAW: dropping checks never drops a law; a brief holds only what was talked about.

## Current state (2026-12-29, last: the second round, built and published)

P10 and P24 to P48 are built and on npm (kol-theme 0.313.0, kol-component 0.473.0, kol-framework 0.96.0, kol-shell 0.189.0, kol-dashboards 0.31.0, kol-folio 0.22.0, kol-terminal 0.10.0); fxr, Monitor, chess, Media, Metric and Record are on them. Open, logged only until he says go: P49, P51 and P52; P50 is parked. His next wishes for chess are logged in `kol-chess/docs/operations/03-play-coach-and-database.md`, not started. Document: `docs/operations/14-reviews/02-2026-12-29-second-round.md`. Log: `session-log/2026-12-29-second-round-built-and-published.md`.

## Before that (2026-12-28: Pulse's large name on load only; published)

kol-pulse 0.3.1 is on npm: the large name shows only on the load screen, for a second at least, and `--once` prints without it. No checks ran for the publish, on his word; pulse.kolkrabbi.io and the showcase change on their next deploy. Log: `session-log/2026-12-28-pulse-large-name-on-load-only.md`.

## Before that (2026-12-28: Pulse has seven screens; published)

`plan-2026-12-28-pulse-screens.md` W1 to W4 are BUILT and published: kol-pulse 0.3.0, kol-terminal 0.8.0. The feed is `/api/pulse?view=` in kol-website's `apps/metric`, live since a deploy of that app alone, from disk: the next kol-website push must hold its three files. Only the touched checks ran, on his word: a check covers what the code touched, never the hours-long run unasked. Log: `session-log/2026-12-28-pulse-seven-screens-published.md`.

## Before that (2026-12-28, later: the CLI tab; published)

`plan-2026-12-28-cli-tab.md` is BUILT and published: the showcase's CLI tab runs Pulse and the database viewer in `TerminalWindow`; `apps/pulse` (pulse.kolkrabbi.io) lives here; new package `packages/database-cli`. Published: kol-theme 0.310.1, kol-terminal 0.7.0, kol-database 0.3.0, kol-pulse 0.2.0, kol-database-cli 0.1.0. `validate:render` was not rerun after two entries were added to its allowed lists, and the live sites change once this work is on GitHub. Log: `session-log/2026-12-28-cli-tab-pulse-moved-database-cli.md`.

## Before that (2026-12-28: chess left, new side rail, old showcase retired; all published)

`plan-2026-12-27-next-chess-move-side-rail-folders.md` is BUILT. Chess lives in `~/dev/projects/kol-chess` with its parts as its own source; kol-chess ended at 0.23.0 and must not come back as a KOL package. The workbench, `apps/tools` and the old root `showcase/` are retired (`_local/retired/384` to `391`); the data scripts read is in `scripts/data/`. Apps are stations: showcase, layouts (frames, `/tools`, `/views`), folio (Chassis, with a Docs slot), docs (`pnpm docs:dev`), media, metric. The app rail is 256 open, 48 folded, with `groups`, `account`, `defaultOpen`. Published: kol-theme 0.310.0, kol-component 0.470.0, kol-shell 0.186.0, kol-framework 0.95.0, kol-database 0.2.1, kol-folio 0.20.0. No middot in prose: the gate `no-middots` is back. Queue: `ShowcaseCliTab`, on his word. Log: `session-log/2026-12-28-chess-leaves-side-rail-old-showcase-retired.md`.

## Current state (2026-12-27: Games cards, Icons page, no em dashes; all published)

Sixteen packages published 2026-12-27 (kol-theme 0.309.0, kol-component 0.468.0, kol-shell 0.184.0, kol-framework 0.94.0, kol-chess 0.23.0 and kol-database 0.2.0 both breaking, kol-search 0.6.0, kol-icons 0.86.0, kol-dashboards 0.30.0, kol-folio 0.19.3, and patches of six more). That release carries both plans of the day: chess as one app with Docs, and `plan-2026-12-27-games-cards-icons-page-no-dashes.md`. No em dash anywhere: the gate `no-em-dashes` reads the whole repo and is at 0; write a colon, a comma or two sentences. `pnpm validate` is 59 of 59. Log: `session-log/2026-12-27-games-cards-icons-page-no-em-dashes-release.md`.

## Repo standup (2026-06-15)

Repo stood up and verified:

- **packages/** — `@kolkrabbi/kol-{theme,loader,component,framework}`, re-split from the recent single-app source into the published 4-package topology. All publishable: `private:false`, `0.1.0`, `publishConfig.access:public`, peers declared, `workspace:*` for internal deps.
- **showcase/** — Vite app consuming the packages via `workspace:*`. Now a **shadcn-style docs presentation**: routes `/` (Home), `/components` (grouped overview grid), `/components/:slug` (per-component page — Preview/Code tabs + copy, install/import, mined usage, prev/next). Sidebar generated from a registry (`showcase/src/lib/registry.js`) that joins `usage-index.json` + live `DEMOS` + descriptions. New presentation files: `lib/ComponentPreview.jsx`, `lib/registry.js`, `pages/ComponentDoc.jsx`. *Not re-built/smoke-tested since this change — HMR-ready; validate live.*
- **Usage reference** — `scripts/extract-usage.mjs` mined 3762 files across 9 consumer roots → 52/55 components have real, attributed examples. Output in `docs/usage/*.md` + `showcase/src/usage/usage-index.json`.
- **Release infra** — changesets configured (`.changeset/`), CI publish workflow at `.github/workflows/release.yml`, initial changeset staged.
- **Benchmark** — `docs/benchmark/INDEX.md` (type: audit): full shadcn⇄KOL comparison + prioritized gaps. Headline: KOL is a design-tool system, shadcn a web-app system. Top KOL gaps — (1) no behavior/a11y primitive layer, (2) no `cn()`/`asChild`, (3) missing web-app staples (Tabs/Card/Alert/Toast/Skeleton/Progress/Dialog), (4) sRGB not OKLCH. KOL moat — opacity token scale, color/transparency + numeric-inspector controls, icon/graphic loaders, mined usage.

## Showcase (2026-07-01) — rebuilt as a shadcn-style docs site

The "does the hand-built showcase earn its keep?" question is effectively answered by investing in it: `showcase/` is now a **shadcn-style docs site** with ONE data-driven pipeline, not a bespoke per-page reimplementation. Architecture (see `session-log/2026-07-01-showcase-shadcn-rebuild`):

- **`lib/DocLayout.jsx`** — the shadcn chrome (top bar + component sidebar + centred content + TOC), shared by every component page.
- **`pages/ComponentPage.jsx`** — the generic component doc at `/components/:slug`, rendered from `registry` + `DEMOS` + `DOC_DATA`. No per-component page files.
- **`demos/*.jsx`** (45) + **`lib/demos-registry.js`** — the **one-file demo** model (shadcn): each demo rendered for Preview AND shown as its own `?raw` source for Code → can't drift. Replaced the old render + hand-typed `code`.
- **`lib/component-docs.js`** — `DOC_DATA` (usage/examples/api per component, props from real source). 43 entries.
- Pages: **Home** (shadcn hero + live bento wall), **Foundations** (live token reference on `.kol-grid`/`.kol-swatch`), **Icons**/**IconsVariants** (ported from the brand app — `SegGroup` + `ContentFilters`).
- **Deleted** the scaffolding (`demos.jsx`, `ComponentPreview`, `BadgeDoc`, `OneFileDemos`, `ComponentDoc`) + dead routes. Pages now: Home, Components, ComponentPage, Foundations, Icons, IconsVariants.

**Drift is now cornered to one file** — `component-docs.js` API tables (hand-authored). Everything else (previews, code, icon inventory) renders from source. Durable fix: generate API tables via `react-docgen`. **Path B / src-first (`migration/2026-06-18-src-first-restructure.md`) remains the open structural option** — the packages-outside-`src` boundary is the underlying driver, but the app-level fix (one page / one chrome / one demo system) removes the day-to-day drift.

**2026-07-02 — "one system, five parts"** (see `session-log/2026-07-02-one-system-five-parts`, after the earlier feedback sweep the same day): the showcase's presentation architecture, grounded in shadcn/Carbon/Material research. **(C) Demo stage contract** — `lib/DemoStage.jsx`; demos export `stage = 'hug'|'sm'|'md'|'lg'|'full'`, the stage owns layout, demos own only usage; all ~50 swept. **(D) Content contract** — `DocHeader`/`DocSection`/`ApiTable`/`PreviewCard`; PageSection retired from all showcase pages; `wide` = same centred column, higher cap. **(A) Flat taxonomy** — sidebar/index is flat A→Z (new components slot alphabetically, never reorder); closed function set (`action…utility`) as filter chips/badges only. **(B) Docs section** — `/docs/shell-and-layout`; `Layout`/`AppShell`/`ScrollToTop` are `DOCS_ONLY` (out of the components list), composition diagrammed, **SideNav renders live** (+ own component page). **(E) Blocks** — `/blocks` with 3 composed seeds (Inspector panel / Filter bar / Settings form), same one-file mechanics. Menus demo open via new `defaultOpen`; favicon scheme-aware; `docs/shells/01-reference-shells.md` logs both shells + blocks concept.

**2026-07-02 later passes** (see `session-log/2026-07-02-review-fixes-and-monorepo-ports`): review fixes (selection restored via showcase opt-in over kol-framework's global `user-select:none`; **light theme default** via index.html boot script; TOC rail always reserved; **categories restored** in sidebar/index with A→Z within groups — flat-only was over-rotation; waterfall index with capped cards; Docs in TopBar; prev/next pager). **Menu family unified:** `MenuPopover` = deprecated alias of `MenuItem` (identical APIs; floating-ui implementation wins) + `/docs/menus` standards page. **Three monorepo ports, verbatim (imports-only adapted):** workshop shell → `/workshop-preview` (standalone chrome, ⌘K search, right-rail TOC + quick actions); chess board + pieces + CSS → Blocks (`chess.js` dep, showcase-local); brand-app color/typography reference → `/foundations/color` + `/foundations/typography` (live token tables). Chess apparatus + metrics dashboards deferred (context-entangled / live APIs). Packaging direction: chess ≠ kol-component; workshop shell → kol-framework candidate **after the shell comparison** (both shells now live side-by-side — that comparison is the next decision, then TopBar alignment).

*(Historical — the changeset queue was superseded by direct `pnpm publish`; see SHIPPED-PACKAGES for live versions.)* **8 changesets were staged (held):** the original 4 (loader icon-inventory, social icons, component `defaultOpen`, menu-unify) + 4 from the 2026-07-02 backlog execution (input-uncontrolled-fix, segmented-toggle-chrome, copy-button-atom, taxonomy-restructure). One batched publish when the user unparks it.

**(Closed) The 2026-07-02 backlog was EXECUTED in full** (`session-log/2026-07-02-backlog-execution-phases-0-6.md`): all A/B/C/D/E items closed or gated — showcase bugs fixed (versioned theme boot kills the dark leak for good), Input/Button/SegmentedToggle/CopyButton package fixes staged, `primitives` dissolved under the new `docs/taxonomy/01-component-placement.md` rules (`pnpm validate:taxonomy` green), D1/D2 render source-mined (`pnpm extract:docs`) + react-docgen API tables merged into ApiTable, brand Swatch ported (`showcase/src/lib/Swatch.jsx`), E3 scan reported (`.kol/llm-context/backlog/2026-07-02-brand-extraction-scan.md`), shell verdict recorded in `docs/shells/01-reference-shells.md`. *(That review pass and the changeset queue are moot — publishing moved to direct `pnpm publish` and every item shipped; see SHIPPED-PACKAGES.)* (E3 closed 2026-07-03 — LabeledSection ported to `showcase/src/lib/LabeledSection.jsx`, the other 22 candidates reasoned-rejected; blocks/sets split shipped — see the 2026-07-03 session log.) NB the systemic lesson SegmentedToggle taught: Tailwind never generates utilities from package sources — component chrome belongs in kol-theme CSS (`.kol-seg*` is the pattern).

## Workbench: retired 2026-12-28

The Ladle workbench (78 stories) and its docs chapter are in `_local/retired/384-workbench/` (plan-2026-12-27-next-chess-move-side-rail-folders 3.1). The showcase's examples do its job.

## Hard blockers — all cleared (2026-07-01) 🎉

- **Published to npm** — `@kolkrabbi/kol-{theme,loader,component,framework}` are live at **0.1.1** (0.1.0 first-published manually, 0.1.1 via CI). Verified resolvable. KOL is publicly installable. (`session-log/2026-07-01-first-npm-publish.md`)
- **Version control + GitHub** — repo git-initialised, `.gitignore` hardened (`build/`, `.playwright-mcp/`, `.env*`, `.npmrc`), security scan clean, pushed. Fonts (~17 MB) tracked — LFS later if bloat bites.
- **CI release pipeline — proven end-to-end (2026-07-01).** `pnpm changeset` → push → merge the auto-opened "Version Packages" PR → CI publishes. 0.1.1 went out this way. *(Historical — superseded by direct `pnpm publish`; `release.yml` retired 2026-09-22.)*

### Loose ends / notes
- **Repo URL** — fixed + shipped in **0.1.1** (`repository.url` ×4 + component README now point at `github.com/Tor-Grimsson/kol-ds`). Only the orphaned **0.1.0** carries the old dead link.
- **CI setup gotchas (for reference / other repos):** required (a) repo Settings → Actions → "Allow GitHub Actions to create and approve pull requests" ON (else the Version PR can't be opened), and (b) `NPM_TOKEN` = a **Granular token with "Bypass 2FA" checked + Read/Write on `@kolkrabbi`** — a classic "Publish" token throws `EOTP` in CI.
- **Token cleanup (next rotation):** current `NPM_TOKEN` is over-scoped with Organizations Read/Write — tighten to `No access` on Orgs (packages R/W + bypass-2FA is all publishing needs). Granular tokens expire → rotation will be needed.

## Gameplan (2026-06-26, updated 2026-07-01) — pick up here

Sequence: ~~**1.** workbench Controls (`args` knobs)~~ (still open, polish) → **2.** `git init` + `.gitignore` + commit + push ✅ **done (2026-07-01, on GitHub)** → **3.** prove external install: `npm pack` → fresh Vite app → render ✅ **done (2026-07-01) — clean** → **4.** real `changeset publish` ✅ **done (2026-07-01) — 0.1.0 live on npm** → **5.** showcase = `ladle build` vs a polished catalog (open fork; lean to the Ladle build) ← **next** → **6.** write the 4-point contract into every package README. The past consume-pain = KOL's unwritten **4-point consumer contract** (cascade order / `@source` at package `src` / React dedupe / fonts at `/fonts/`), now **proven** by the step-3 install test. Detail: `session-log/2026-07-01-prove-external-install-npm-pack.md`.

## Roadmap

- Migrate `kol-monorepo` and the ~25 consumer apps onto the published `@kolkrabbi/kol-*` versions (deprecate the local copies — §2).
- Deploy the showcase (GitHub Pages / Vercel).
- Expand live demos to overlay/menu/Table components (currently only ~25 of 55 have previews); add per-component **props/API tables** (data extractable from package source — see benchmark Rec 4).
- Act on benchmark recommendations: a11y baseline + shared behavior hooks; add `cn()`/tailwind-merge + `asChild`.

## Gotchas

- **Tailwind v4 `@source` is a hard consumer requirement** — KOL packages ship raw JSX, and Tailwind's auto-detection skips `node_modules`, so utility classes used *inside* KOL components never get generated unless the consumer adds `@source "../node_modules/@kolkrabbi/kol-*/src"` to their CSS. Without it the framework chrome (SideNav etc.) renders unstyled. The showcase's `index.css` carries this; it belongs in the package READMEs too (still undocumented there).
- **Cascade order** (§5) — never reorder the CSS imports.
- **Vite-only loader** — `import.meta.glob`; the packages assume a Vite consumer.
- **Re-mining usage** — re-run `node scripts/extract-usage.mjs` after consumer apps change; it reads sibling repos under `~/dev/projects` by absolute path (`ROOT_DEFS` in the script).
- **Showcase bundle is large** (~6.5 MB) — the loader eagerly globs all 341 icons for the gallery. Fine for the showcase; real consumers tree-shake what they import.
- **Fonts are a consumer contract, not shipped** — the theme typography CSS references brand fonts at absolute `/fonts/…` paths. The packages do **not** bundle font files; the consuming app must serve them from `/fonts/`. This repo carries them in the root `public/fonts/` (~17 MB; ONE public at root per ARCHITECTURE §7 — apps point via Vite `publicDir`); a consumer without them falls back to system fonts. Noted in the theme README.

## Contracts

- Package public API = each package's `src/index.js` (or the theme barrel). Don't break exports without a changeset + major bump.
- `workspace:*` is replaced with the real version at publish time by changesets — never hand-write versions into internal deps.
- **Fonts** — served by the consumer at `/fonts/`, never bundled in `@kolkrabbi/kol-theme` (see Gotchas).
