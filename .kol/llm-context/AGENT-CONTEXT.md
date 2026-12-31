# kol-design-system — Agent Context

Current state, roadmap, gotchas, and contracts. Read with `ARCHITECTURE.md`.

## What this is

The maintenance home + npm host + showcase for the KOL design system. See `ARCHITECTURE.md` for the load-bearing decisions.

## Never say to him (his word, 2026-12-27)

- Figma work that is owed. Log it in `.kol/llm-context/figma-owed.md` and say nothing; he says when Figma work starts.
- Showcase work that is owed. Log it in `.kol/llm-context/showcase-owed.md` with each release and say nothing; he says when it is worked (his word, 2026-12-31).
- Deploying, pushing or anything git. They are his.

**A part that ships unseen is logged here** (his word, 2026-12-31: "you are supposed to keep a log of this, its fucking DS CO<MPONETS and go to showcase and figma, SO YOUR JOB!!"). A KOL part or state that nobody has seen on screen gets a row in `showcase-owed.md`, Built, not seen running, in the same release, whichever repo's session built or used it, and its line in `figma-owed.md`. An app's session log is not the place.
- Old parked items. When he asks what is parked, give what is live and in plain words.

## Later — user ideas, not scheduled





## Figma page setup — one source

KOL Figma pages follow `~/.claude/skills/kol-figma/PAGE-SETUP.md` (the kol-figma skill) by default: a guide since 2026-12-04, a departure is named in the report; util parts and `doc` colours hold without exception. Read it before any Figma brief; never restate it.

**Figma, his ruling 2026-12-09:** grab from fxr's Figma file `fxr--kol` (`uaSKxmR49yOgWg9c3fTwpi`), do not draw from scratch; correct against the code. Open from that session: empty Media states, the Folio landing, the variable and component sync since 12-05 (`session-log/2026-12-09-figma-media-folio-workshop.md`). LAW: dropping checks never drops a law; a brief holds only what was talked about.

## Current state (2026-12-31, last: fxr's gaps, the chess gaps and the type lab)

`plan-2026-12-31-what-fxr-draws-that-kol-lacks.md` (W1 to W15) is built and published: kol-theme 0.324.0, kol-icons 0.92.0, kol-component 0.493.0, kol-shell 0.199.0, kol-folio 0.26.1, kol-dashboards 0.35.0, kol-framework 0.100.0; kol-fxr is on them. `MediaGridHighlightAndHomeListRows` and `ChassisGapsFromChess` are closed; the inbox holds `FigmaLibraryRebuildLostParts` alone. Open: his ruling on the type lab's lost Tune and Ink switches, three looks in fxr, the Morfx label side. The full validate did not run. Log: `session-log/2026-12-31-fxr-gaps-chess-gaps-and-the-type-lab.md`.

## Before that (2026-12-31: the last nine and text smoothing published)

`plan-2026-12-31-last-nine-and-text-smoothing.md` is built and published whole: kol-component 0.491.0, kol-shell 0.198.0, kol-theme 0.323.0. kol-theme sets text smoothing at `:root` now (his ruling), so every app draws the thinner text once it bumps and its own `antialiased` class comes out. The bulletin in dotfiles `LLM_RULES.md` carries that bump and the new TG Rot Mono files; kol-chess, kol-notr and kol-years do not read it. `OwnUiLastNine` and phrm's five are closed. No validate ran and no app is on them. Inbox: `OneAccountForEveryApp` (kol-vdr), unread and his to take up; the Figma ticket waits. Log: `session-log/2026-12-31-last-nine-and-text-smoothing-published.md`.

## Before that (2026-12-31: seven tickets after the fourteen)

Seven more tickets are built, published and answered: kol-icons 0.91.0, kol-theme 0.322.0, kol-component 0.490.0, kol-shell 0.197.0, kol-folio 0.26.0. New parts: `MediaFeature`, `Rating`, `RatingFlag`, `ColorLabel`, `LightPad`, `RowPickGroup`, `OverlayName`, the joined slider, the rail head's place chip, a paint row as the hex row, `SignInPage` in a window. Button and dropdown chevrons are 6 at desk. No validate ran and no app is on them. What the showcase lacks is in `showcase-owed.md`. Log: `session-log/2026-12-31-seven-tickets-after-the-fourteen.md`.

## Before that (2026-12-31: 13 inbox tickets built and published)

`plan-2026-12-31-fourteen-inbox-tickets.md` is built and on npm: kol-theme 0.319.0, kol-component 0.485.0, kol-shell 0.195.0, kol-folio 0.25.0, kol-terminal 0.12.0, kol-print 0.3.1. No app is on them yet; each sender's receipt names its bump and what to take out. Looks that change: `ChassisHome` starts as a list, `EditorRightRail` fills its tabs, a docked `Rail` draws its foot, fields are 16 on mobile. No validate ran. The inbox holds one ticket, `FigmaLibraryRebuildLostParts`, waiting on his word. kol-phrm, kol-sp3d and kol-v1dr have a lobby now. Log: `session-log/2026-12-31-fourteen-inbox-tickets-built-and-published.md`.

## Before that (2026-12-31: the after-his-review plan built and closed, W7 included)

`plan-2026-12-31-after-his-review.md` is built in kol-fxr and published: kol-icons 0.90.0 and kol-component 0.484.0 are on npm and in kol-fxr. W7 is closed: a colour's code whole beside a diamond, the type lab's Position on `RailPosition`, Clouds' Mouse on a fill in the Editor, Form and Tune in a fixed size LYR file. **A publish runs no checks now**: `prepublishOnly` left all 18 packages on his ruling; checks run when he asks, by name, never the full run. Left: the Figma audit on fxr's file and 10 unexplained instances on its Panels page. His: the Figma paste of six sections (plan 5.2), then 5.3, 6.1 and his Publish click. Filed to kol-fxr: `OwnUiStillInFxr` (count the UI fxr still writes itself). Inbox: `ChassisGapsFromPhrm`, `ControlSliderTrack`, `DropZone`, `FigmaLibraryRebuildLostParts`, `FolioShellForPages`. `_local/screenshots` next is 1216, `_local/tmp` next is 626, `_local/retired` next is 439. Log: `session-log/2026-12-31-after-his-review-built-and-four-left.md`.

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
