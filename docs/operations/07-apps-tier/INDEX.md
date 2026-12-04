---
title: Apps tier
type: index
status: active
created: 2026-09-21
updated: 2026-12-03
description: Products proved as real apps before publishing
tags:
  - domain/workflow
  - pattern/workflow
  - audience/agency-internal
related:
  - "[[../INDEX|Operations]]"
  - "[[04-stationery-desk|Stationery desk]]"
  - "[[10-save-to-home-screen|Save to home screen]]"
  - "[[11-kolbox-audit|Kolbox audit]]"
---

# Apps tier

**The concept is written once, in dotfiles: `~/.dotfiles/docs/operations/systems/apps-tier/INDEX.md`. Read that first — it holds the why, the three-tier table, the data rule and the shared-shell rule. Nothing on this shelf restates it.**

What lives here is this repo's depth: which app is being built, in what order, and which are queued behind it.

**Subdomains are one word, singular, naming the thing** (user ruling 2026-10-28): the app folder, the hosting project and the subdomain carry the same word (`apps/metric` · `kol-metric` · `metric.kolkrabbi.io`), and a renamed subdomain keeps its old name as a permanent redirect. `labs.` is kol-labs' own call. A new app takes its name from the law, which lives in kol-website `docs/operations/02-infrastructure/01-hosting-dns.md` § Subdomain law.

| Page | What it holds |
|---|---|
| [[01-tier-rules\|Tier rules]] | How an app is wired here — shape, publishing, ownership, data, gotchas. Outlives any one app |
| [[05-studio-parity\|Studio parity]] | The checklist every Studio app is read against — studio-hub's rows and the pass that checks them |
| [[06-studio-adoption\|Studio adoption]] | The playbook a sibling repo runs to take the Studio as shipped — nine steps, the in-tree hubs as twins, the pass as the acceptance |
| [[07-app-dev-with-local-worker\|App dev with a local worker]] | The rule for every app with a D1 worker — one `pnpm dev` runs the app and the worker locally, kol-fxr's `scripts/dev.mjs` file for file; dev saves never reach the live database |
| [[08-site-adoption\|Site adoption]] | The playbook a site on the site rail runs to take the frame as shipped — SiteLayout for its BrandLayout, the tree's foldernotes and groups, the pages on the parts, site-hub's walks as the check |
| [[09-app-adoption\|App adoption]] | The playbook a tool on the app rail runs to take the frame as shipped — AppShell for its hand-rolled layout, the rows and the enter/expand rule, the pages on PageShell, `apps/shell` as the walk's reference. A consumer picks a frame, never a rail |
| [[10-save-to-home-screen\|Save to home screen]] | What an app ships to open from the iPhone home screen — head tags, manifest, icon — and what kol-theme does for it (the ground and the top inset, 0.191.0) |
| [[11-kolbox-audit\|Kolbox audit]] | Every control of `pnpm editor` in the kolbox style driven once (2026-11-19): what it should do, where that comes from, its state; the effects by seven steps, the tools by six, the behaviour set |
| [[02-media-app-plan\|Media app plan]] | The first app — phases, acceptance, and the one decision still held |
| [[03-candidate-apps\|Candidate apps]] | The roster the tier will absorb, one at a time. Only media is committed |
| [[04-stationery-desk\|Stationery desk]] | `apps/stationery` — every kol-branding stationery layout on a pan-and-zoom desk, on VOYAGER (2026-10-27): documents, quote, header, letterhead set, letter styles, cards, invoices and agreements, the research template, and the Brand comparison paper as the long document |

## The apps

**Naming (ruling D2, 2026-09-29):** `apps/<tool>` is the tool alone · `apps/<tool>-hub` is Shell + Hub + the same tool · `apps/shell` is the Shell alone · `apps/hub` is Shell + Hub around a placeholder · `apps/catalog` is the Catalog alone. `media-shell` became `media-hub` (the old URL 301s) and the old `apps/shell` (which was Shell + Hub) became `apps/hub`. The showcase's `/apps` groups every app by layer and gives each a home at `/app/<name>` — the spec there and this table say the same thing.

| Workspace | Runs on | What it is |
|---|---|---|
| `apps/media` | retired 2026-11-27 | cut with the user (too many apps): its code moved into the showcase at `showcase/src/previews/apps/media/`, the page that mounted it; the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/083-apps-cut/media/` |
| `apps/metric` | `pnpm metric` · `/apps/metric` | kol-website metric's analytics dashboard (`/demo-11`) as the reference page, on static fixture data (`src/fixtures.json`, captured 2026-10-31; `fixtures.js` answers every `/api/*` call) — MetricDashboardUpstream |
| `apps/float` | retired 2026-11-27 | float is out (ARCHITECTURE §8): the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/083-apps-cut/float/` |
| `apps/folio` | `pnpm folio` (5217) · `/apps/folio` | **Folio** (2026-11-05, plan-2026-11-05-folio W1) — kol-website record's ebook library, reader and editor (`apps/record/src/folio` + the catalogue in `src/lib`), copied verbatim: `/` the shelf, `/:collection/*` the reader, `/new` and `/edit/…` the editor (Markdown, code, rich text), `/mockups/*` the static Figma mockups (record's `/demo-3`). Every read and write goes through one client (`src/folio/client.js`: list · read · save · create · convert · meta · upload · assetUrl); `src/fixture` implements it on a dozen public-domain texts in four books, saves kept in localStorage. Its look is its own until his evaluation ruling (W2) |
| `apps/kolbox` | retired 2026-11-19 | **kolbox** is now a style of the editor: `pnpm editor`, Settings › Display › Style set to Kolbox (`#/home`, `#/editor`, `#/labs`, `#/morph`, `#/randomiser`). The old app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/068-kolbox/kolbox-app-retired/`. |
| `apps/media-hub` | `pnpm media-hub` (5175) · `/apps/media-hub` | the same tool on kol-shell's `AppHub` — Browse at `/` and Settings, nothing else (2026-09-29: Library, Notes, Decks and Brand left — notes/decks/brand are their own apps). No Home; one settings place (the tool's gear hands over through `onOpenSettings`); the phone bar |
| `apps/note` | retired 2026-11-27 | cut with the user (too many apps): its code moved into the showcase at `showcase/src/previews/apps/note/`, the page that mounted it; the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/083-apps-cut/note/` |
| `apps/note-hub` | `pnpm note-hub` (5187) · `/apps/note-hub` | Shell + Hub + notes — Write (a blank note, `/`) and Notes (`/notes`) on one rail |
| `apps/presentation` | retired 2026-11-27 | cut with the user (too many apps): its code moved into the showcase at `showcase/src/previews/apps/presentation/`, the page that mounted it; the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/083-apps-cut/presentation/` |
| `apps/presentation-hub` | `pnpm presentation-hub` (5188) · `/apps/presentation-hub` | Shell + Hub + decks — Edit (a blank deck, `/`) and Decks (`/decks`) on one rail |
| `apps/brand` | `pnpm brand` (5179) · `/apps/brand` | **the brand home** (2026-10-27) — the front door over `apps/brand-sections` and `apps/brand-lab`: kol-framework's `SiteLayout`, a Home of two cards, and a rail row per app that hands over to it |
| `apps/brand-sections` | `pnpm brand-sections` (5207) · `/apps/brand-sections` | **the brand catalogue** (2026-09-29; `apps/brand` until 2026-10-27) — every building block a brand is made of, one route each, on VOYAGER: color (ramps · swatches · anchors · combinations), type (families · scale), logo (displays · clearspace · scaling), stationery (business card · set), assets (downloads · imagery · business data). kol-framework's `PageLayout` is its frame, so the brand-book frame is proved here too. Real paths under the Vite base |
| `apps/brand-hub` | `pnpm brand-hub` (5193) · `/apps/brand-hub` | **a client's home on VOYAGER** — what `apps/brand` showed until 2026-09-29: kol-styleguide's `Brand` (the book at `/`, the assets at `/assets`) on kol-framework's `SiteLayout` and the site rail (2026-10-27; it was `AppHub`), with the guide outline blank and filled at `/guide`, notes · decks · media as opt-in tools and the editor as an opt-in app, switched in Settings (per browser). What a `brand.<domain>` site is made of |
| `apps/document` | `pnpm document` (5208) · `/apps/document` | **the document space** (2026-10-28, plan-2026-10-28-document) — kol-atlas's client-visible documents and research reviews (`apps/document-fixture`, copied as they are) as pages: the site rail on the left, kol-atlas's tabs header on top of every page (the client's name, a tabs row with the groups as menus), the sheet under it, no TOC rail; a switch shows the same in `AppShell`. `MarkdownPage` is born here: kol-markdown's blocks written as the `.kol-sheet` markup kol-theme already styles — the markdown page kol-website's brand will render its folder with, moving to kol-framework after his review |
| `apps/site-hub` | `pnpm site-hub` (5205) · `/apps/site-hub` | **the site-rail shape made once** (2026-10-24) — kol-framework's `PageLayout` with `NavRail variant="site"` around a client's brand site on VOYAGER: Home (the landing hero), Brand (kol-styleguide's `BrandBook`, its chapters as the rail's sub-rows), Assets (`BrandAssets`), Research — three shapes of a research page: Compare (`PageControls` over columns), Sheet (`.kol-sheet`, the Research-Spec on itself, its headings on the TOC rail), Boards (a gallery by set), its overview the foldernote `CategoryPage` — and the rest of the rail as rows. The reference for brand.kolkrabbi.io and every `brand.<domain>` site, as studio-hub is for the Studio apps; which pages and how they look is the user's (plan-2026-10-24-site-hub W2) |
| `apps/brand-lab` | `pnpm brand-lab` (5203) · `/apps/brand-lab` | **where a brand is made** (2026-10-20) — kol-styleguide's lab — TypeLab, ColorLab, ComboLab and LockupLab (`kol-styleguide/lab`) (carried from kol-atlas's Assets pages) over one draft; Guide draws the draft's brand book in its own colors and faces, Export prints the draft and its CSS. The Kolkrabbi revamp is the first draft (`src/drafts/kolkrabbi.js`), separate from `@kolkrabbi/kol-brand` |
| `apps/shell` | retired 2026-11-27 | cut with the user (too many apps): the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/083-apps-cut/shell/` |
| `apps/hub` | retired 2026-11-27 | cut with the user (too many apps): its code moved into the showcase at `showcase/src/previews/apps/hub/`, the page that mounted it; the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/083-apps-cut/hub/` |
| `apps/studio` | retired 2026-11-27 | cut with the user (too many apps): its code moved into the showcase at `showcase/src/previews/apps/studio/`, the page that mounted it; the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/083-apps-cut/studio/` |
| `apps/catalog` | `pnpm catalog` (5189) · `/apps/catalog` | the Catalog alone — `CatalogPage` on the kol-search engine, with the masthead option (DISPLAY · MONO) |
| `apps/editor` | retired 2026-11-29 | left with the editor, which is kol-fxr's (plan-2026-11-29-editor-leaves-the-ds): the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/020-editor/editor-leaves/apps/editor/` |
| `apps/labs` | retired 2026-11-27 | cut with the user (too many apps): the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/083-apps-cut/labs/` |
| `apps/randomiser` | retired 2026-11-27 | cut with the user (too many apps): the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/083-apps-cut/randomiser/` |
| `apps/editor-hub` | retired 2026-11-29 | left with the editor, which is kol-fxr's (plan-2026-11-29-editor-leaves-the-ds): the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/020-editor/editor-leaves/apps/editor-hub/` |
| `apps/panels` | retired 2026-11-27 | cut with the user (too many apps): the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/083-apps-cut/panels/` |
| `apps/voyager-fixture` | — (imported) | VOYAGER, the fake client: its files carried from `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/087-kol-client` (7 marks · 7 stationery · 7 deck · 10 diagrams · 41 graphics · 4 mood · Playfair's two variable files — anything over 2 MB as a 1600px JPEG render, 9.7 MB in all), a manifest in kol-brand's shape (`VOYAGER_BRAND` + `VOYAGER_LOGO_SOURCES`, so kol-styleguide's `Brand` renders it) and invented business data in the client sites' shape (`BRAND_INFO` · `BIO` · `TIMELINE` · … · `OPEN_QUESTIONS`, every link on `.example`). `node src/fixture.test.mjs` checks both |
| `apps/fixtures` | retired 2026-11-27 | cut with the user (too many apps): the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/083-apps-cut/fixtures/` |
| `apps/controls` | retired 2026-11-27 | cut with the user (too many apps): its code moved into the showcase at `showcase/src/sets/controls/`, the page that mounted it; the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/083-apps-cut/controls/` |
| `apps/overlays` | retired 2026-11-27 | cut with the user (too many apps): its code moved into the showcase at `showcase/src/sets/overlays/`, the page that mounted it; the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/083-apps-cut/overlays/` |
| `apps/rails` | `pnpm rails` (5206) · `/apps/rails` | the rails reference (2026-10-24, RailKit) — the kit's parts on their own at the tier's width, then the whole rails each opened from its button: the settings rail (`SettingsPanel tier`), an inspector like fxr's (tabs, rows, a hint, actions, the pinned foot with a transport row), a list rail like monitor's patch table (rows with a per-row action, an add section), and the bottom rail like monitor's edit rail (resizable, no scrim, a push side rail inside it, the view filling); the Variants button picks the tier, app · site. Reference only, nothing wired |
| `apps/curves` | retired 2026-11-27 | cut with the user (too many apps): the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/083-apps-cut/curves/` |
| `apps/workshop` | retired 2026-11-27 | cut with the user (too many apps): the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/083-apps-cut/workshop/` |
| `apps/markdown` | `pnpm markdown` (5184) · `/apps/markdown` | kol-markdown alone — a fixture doc or your own text beside what the engine reads: rendered · frontmatter and its round-trip · structure · tags · inventory · corpus counts |
| `apps/search` | `pnpm search-app` (5185) · `/apps/search` | every search surface — the ⌘K search modal, the results page (the query, how it was read, results with their reasons, facets), `/` focus, and RESULTS · GRAPH (the index's tags as a network, kol-search `tagGraph`). `pnpm search` is pnpm's own registry search, hence the name |
| `apps/growth` | `pnpm growth` (5215) · `/apps/growth` | kol-growth alone (2026-10-30) — kol-component's `GrowthLineStage` full-bleed on AppHub: Orb (kol-fxr's signed-out stage) · Path (a hexagon `d` at gaps 8 · 32) · Outline (kol-atlas's solid hexagon, `seed="outline"`, fills inward); the pointer pushes, a press blasts |
| `apps/tuner` | retired 2026-11-29 | left with the editor, which is kol-fxr's (plan-2026-11-29-editor-leaves-the-ds): the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/020-editor/editor-leaves/apps/tuner/` |
| `apps/workshop-fixture` | — (private package) | the invented corpus the three apps above share: 19 markdown docs with frontmatter across documentation · operations · development, 24 components, 3 blocks, 2 sets, the showcase's spaces — built into the vault tree, the component tree and kol-search items |
| `apps/media-fixture` | — (private package) | the imagined olina setup both apps run on: a fake bucket (`bucket.js`) and a fake D1 (`d1.js`), the client over them, and `useFixtureMedia` — the wiring both apps share so neither grows a copy |
| `apps/stationery` | `pnpm stationery` (5202) · `/apps/stationery` | **the stationery desk** (2026-10-20) — Kolkrabbi's printed set on a pan-and-zoom canvas (kol-component's `PanZoomViewport` over rack's dot grid): the brand sheets and the real invoices as references, the brand book's card · envelope · letterhead · signature at print size wearing kol-brand's marks and facts, and the quote and invoice layouts being designed on A4. See [[04-stationery-desk\|Stationery desk]] |

A media feature ships in the DS and shows in `apps/media`; `apps/media-hub` adds only the Shell and Hub around it. `apps/shell` and `apps/hub` are the references those layers are judged against.

**Checked by rendering, not only by reading (2026-09-29):** `pnpm validate:render` serves every app here, opens its routes at 1440 and 390, and fails on a row of controls at two heights (R1), overlapping controls (R2), settings dropdowns at two tones (R3) or a page that throws (R0). Required before a publish.

**Nothing hidden (2026-09-29):** `pnpm validate:views` (in `pnpm validate`) fails on a view a package exports — a name ending View · Page · Screen · Layout · Editor · Library · Explorer · Dashboard · Book · Hub · Shell · Studio — that no app and no showcase page renders, directly or through a parent. design-editor's `LabsView` and `MobileView` went unmounted here for months; the bug that emptied their media picker had no page to show up on. Packages with no app of their own yet — kol-dashboards · kol-chess · kol-content · kol-foundry · kol-store — are reached through showcase pages and go to the showcase review.

**Save to home screen:** the tool apps carry a web manifest (`public/identity/manifests/<name>.webmanifest`, `display: standalone`) and the Apple meta tags. A consumer repo that wants the same follows [[10-save-to-home-screen|Save to home screen]].

Build order came in as a ticket: `lobby/inbox/apps-tier-media-first.md`.
