---
title: Apps tier
type: index
status: active
created: 2026-09-21
updated: 2026-12-29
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

**The concept is written once, in dotfiles: `~/.dotfiles/docs/operations/systems/apps-tier/INDEX.md`. Read that first: it holds the why, the three-tier table, the data rule and the shared-shell rule. Nothing on this shelf restates it.**

What lives here is this repo's depth: which app is being built, in what order, and which are queued behind it.

**Subdomains are one word, singular, naming the thing** (user ruling 2026-10-28): the app folder, the hosting project and the subdomain carry the same word (`apps/metric`, `kol-metric`, `metric.kolkrabbi.io`), and a renamed subdomain keeps its old name as a permanent redirect. `labs.` is kol-labs' own call. A new app takes its name from the law, which lives in kol-website `docs/operations/02-infrastructure/01-hosting-dns.md` § Subdomain law.

| Page | What it holds |
|---|---|
| [[01-tier-rules\|Tier rules]] | How an app is wired here: shape, publishing, ownership, data, gotchas. Outlives any one app |
| [[05-studio-parity\|Studio parity]] | The checklist every Studio app is read against: the studio hub's rows (`apps/layouts`, `/app/studio`) and the pass that checks them |
| [[06-studio-adoption\|Studio adoption]] | The playbook a sibling repo runs to take the Studio as shipped: nine steps, the in-tree hubs as twins, the pass as the acceptance |
| [[07-app-dev-with-local-worker\|App dev with a local worker]] | The rule for every app with a D1 worker: one `pnpm dev` runs the app and the worker locally, kol-fxr's `scripts/dev.mjs` file for file; dev saves never reach the live database |
| [[08-site-adoption\|Site adoption]] | The playbook a site on the site rail runs to take the frame as shipped: SiteLayout for its BrandLayout, the tree's foldernotes and groups, the pages on the parts, the site hub's walks (`apps/layouts`, `/site/hub`) as the check |
| [[09-app-adoption\|App adoption]] | The playbook a tool on the app rail runs to take the frame as shipped: AppClassic for its hand-rolled layout, the rows and the enter/expand rule, the pages on PageShell, `apps/shell` as the walk's reference. A consumer picks a frame, never a rail |
| [[10-save-to-home-screen\|Save to home screen]] | What an app ships to open from the iPhone home screen (head tags, manifest, icon) and what kol-theme does for it (the ground and the top inset, 0.191.0) |
| [[11-kolbox-audit\|Kolbox audit]] | Every control of `pnpm editor` in the kolbox style driven once (2026-11-19): what it should do, where that comes from, its state; the effects by seven steps, the tools by six, the behaviour set |
| `kol-chess/docs/operations/01-chess-sitemap.md` | Every chess screen, A and B: its address, how you reach it, what its left rail, canvas, right rail and dock hold, Settings as the window, the keys (2026-12-14) |
| `kol-chess/docs/operations/02-chess-review.md` | His review of the chess rebuild and his walk of chess.kolkrabbi.io, in his words with his pictures (2026-12-14) |
| [[02-media-app-plan\|Media app plan]] | The first app: phases, acceptance, and the one decision still held |
| [[03-candidate-apps\|Candidate apps]] | The roster the tier will absorb, one at a time. Only media is committed |
| [[04-stationery-desk\|Stationery desk]] | the stationery desk (kol-branding's since 2026-12-05), every kol-branding stationery layout on a pan-and-zoom desk, on VOYAGER (2026-10-27): documents, quote, header, letterhead set, letter styles, cards, invoices and agreements, the research template, and the Brand comparison paper as the long document |

## The apps

**Naming (ruling D2, 2026-09-29):** `apps/<tool>` is the tool alone, `apps/<tool>-hub` is Shell + Hub + the same tool, `apps/shell` is the Shell alone, `apps/hub` is Shell + Hub around a placeholder, `apps/catalog` is the Catalog alone. `media-shell` became `media-hub` (the old URL 301s) and the old `apps/shell` (which was Shell + Hub) became `apps/hub`. The showcase's `/apps` groups every app by layer and gives each a home at `/app/<name>`: the spec there and this table say the same thing.

| Workspace | Runs on | What it is |
|---|---|---|
| `apps/layouts` | `pnpm layouts` (5212), `/apps/layouts` | **the four frames** (2026-10-28), `SiteLayout`, `AppClassic`, `ShellLayout`, `WebsiteLayout`, every page type under each (placements.js), and since 2026-12-05 the frame apps folded in under their frame (plan-2026-12-05-brand-side-leaves-foundry-retires W3.1, 3.2): the site hub at `/site/hub`, the Studio at `/app/studio`, the media and notes tools on the Hub at `/app/media` and `/app/notes`, the rails reference at `/rails`. Since 2026-12-28 also one tool per page: `/tools/markdown` (kol-markdown alone: a fixture doc or your own text beside what the engine reads), `/tools/search` (the search modal on Cmd K, the results page, `/` focus, RESULTS and GRAPH), `/tools/growth` (kol-growth's line, Orb, Path and Outline; the pointer pushes, a press blasts), `/tools/catalog` (`CatalogPage` with a row for each axis). `/views` holds eight screens the packages ship and no other app here opens (`CatalogLibrary`, `DocsHome`, `EntryScreen`, `MobileScreen`, `ModuleLayout`, `RailRack`, `RailSections`, `SignInPage`), kept from the old showcase's previews. Its brand, print, resume and deck pages left with the brand side |
| the Tools app | retired 2026-12-28 | folded into `apps/layouts` under `/tools` (plan-2026-12-27-next-chess-move-side-rail-folders 3.2); its terminal page is the showcase's `/components/terminal`; the app is in `_local/retired/388-tools-app/` |
| `apps/layouts-fixture` | (private package) | what the staying apps still read from the fixtures that left with the brand side (2026-12-05): VOYAGER's name, marks, business data, ramps, mood, stationery and deck boards, its schedule (`./timeline`), its document library (`./library`) and the Field Manual brief (`./documents/*`); kol-atlas's documents and reviews as markdown with the two images the previews show (`./atlas`) |
| `apps/media` | retired 2026-11-27 | cut with the user (too many apps): its code moved into the old showcase and on 2026-12-28 to `apps/layouts/src/previews/apps/media/`; the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/083-apps-cut/media/` |
| `apps/metric` | `pnpm metric`, `/apps/metric` | kol-website metric's analytics dashboard (`/demo-11`) as the reference page, on static fixture data (`src/fixtures.json`, captured 2026-10-31; `fixtures.js` answers every `/api/*` call): MetricDashboardUpstream |
| `apps/float` | retired 2026-11-27 | float is out (ARCHITECTURE §8): the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/083-apps-cut/float/` |
| `apps/folio` | `pnpm folio` (5217), `/apps/folio` | **Folio** (2026-11-05, plan-2026-11-05-folio W1), kol-website record's ebook library, reader and editor (`apps/record/src/folio` + the catalogue in `src/lib`), copied verbatim: `/` the shelf, `/:collection/*` the reader, `/new` and `/edit/…` the editor (Markdown, code, rich text), `/mockups/*` the static Figma mockups (record's `/demo-3`). Every read and write goes through one client (`src/folio/client.js`: list, read, save, create, convert, meta, upload, assetUrl); `src/fixture` implements it on a dozen public-domain texts in four books, saves kept in localStorage. Its look is its own until his evaluation ruling (W2) |
| `apps/docs` | `pnpm docs:dev` (5220) | Docs by itself (2026-12-28): `ReaderPage` with `DocsRail` over the markdown in `src/docs/`, moved from the old showcase's `sets/docs.jsx`. `pnpm docs` is pnpm's own command, so the script is `docs:dev`. Not deployed |
| `apps/kolbox` | retired 2026-11-19 | **kolbox** is now a style of the editor: `pnpm editor`, Settings › Display › Style set to Kolbox (`#/home`, `#/editor`, `#/labs`, `#/morph`, `#/randomiser`). The old app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/068-kolbox/kolbox-app-retired/`. |
| `apps/media-hub` | retired 2026-12-05 | folded into `apps/layouts` at `/app/media` (plan-2026-12-05-brand-side-leaves-foundry-retires W3.2): the same tool on `AppClassic step="pages"`, Browse and Settings, nothing changed but the prefix; the app is in `_local/retired/143-apps-folded-into-layouts/media-hub/` |
| `apps/note` | retired 2026-11-27 | cut with the user (too many apps): its code moved into the old showcase and on 2026-12-28 to `apps/layouts/src/previews/apps/note/`; the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/083-apps-cut/note/` |
| `apps/note-hub` | retired 2026-12-05 | folded into `apps/layouts` at `/app/notes` (W3.2): Write at `/app/notes`, Notes at `/app/notes/notes`; the app is in `_local/retired/143-apps-folded-into-layouts/note-hub/` |
| `apps/presentation` | retired 2026-11-27 | cut with the user (too many apps): its code moved into the old showcase, `previews/apps/presentation/`, and was retired with it 2026-12-28; the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/083-apps-cut/presentation/` |
| `apps/presentation-hub` | retired 2026-12-05 | kol-branding's (kol-deck went there, plan W4); the app is in `_local/trash/142-brand-apps/presentation-hub/` |
| `apps/brand` | retired 2026-12-05 | kol-branding's (plan W4); the app is in `_local/trash/142-brand-apps/brand/` |
| `apps/brand-sections` | retired 2026-12-05 | kol-branding's (plan W4); the app is in `_local/trash/142-brand-apps/brand-sections/` |
| `apps/brand-hub` | retired 2026-12-05 | kol-branding's (plan W4); the app is in `_local/trash/142-brand-apps/brand-hub/` |
| `apps/document` | retired 2026-12-05 | kol-branding's (plan W4); the app is in `_local/trash/142-brand-apps/document/`. Its fixture's documents, as markdown, are `apps/layouts-fixture` (`./atlas`) |
| `apps/site-hub` | retired 2026-12-05 | folded into `apps/layouts` at `/site/hub` (W3.1): Home, Research (Compare, Sheet, Boards), the Mission log and the rest of the rail, each route under the prefix. Brand and Assets (kol-styleguide's `BrandBook`, `BrandAssets`) left with the brand side, and Home's Styleguide button with them; the app is in `_local/retired/143-apps-folded-into-layouts/site-hub/` |
| `apps/brand-lab` | retired 2026-12-05 | kol-branding's (plan W4); the app is in `_local/trash/142-brand-apps/brand-lab/` |
| `apps/shell` | retired 2026-11-27 | cut with the user (too many apps): the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/083-apps-cut/shell/` |
| `apps/hub` | retired 2026-11-27 | cut with the user (too many apps): its code moved into the old showcase, `previews/apps/hub/`, and was retired with it 2026-12-28; the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/083-apps-cut/hub/` |
| `apps/studio` | retired 2026-11-27 | cut with the user (too many apps): its code moved into the old showcase, `previews/apps/studio/`, and was retired with it 2026-12-28; the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/083-apps-cut/studio/` |
| `apps/catalog` | retired 2026-12-05 | a page of the Tools app (W3.3), in `apps/layouts` at `/tools/catalog` since 2026-12-28, unchanged; the app is in `_local/retired/144-apps-folded-into-tools/catalog/` |
| `apps/editor` | retired 2026-11-29 | left with the editor, which is kol-fxr's (plan-2026-11-29-editor-leaves-the-ds): the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/020-editor/editor-leaves/apps/editor/` |
| `apps/labs` | retired 2026-11-27 | cut with the user (too many apps): the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/083-apps-cut/labs/` |
| `apps/randomiser` | retired 2026-11-27 | cut with the user (too many apps): the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/083-apps-cut/randomiser/` |
| `apps/editor-hub` | retired 2026-11-29 | left with the editor, which is kol-fxr's (plan-2026-11-29-editor-leaves-the-ds): the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/020-editor/editor-leaves/apps/editor-hub/` |
| `apps/panels` | retired 2026-11-27 | cut with the user (too many apps): the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/083-apps-cut/panels/` |
| `apps/voyager-fixture` | retired 2026-12-05 | kol-branding's (plan W4); what the staying apps read (the name, marks, business data, ramps, mood, stationery and deck boards, the schedule, the library, the Field Manual brief) is `apps/layouts-fixture`; the folder is in `_local/trash/142-brand-apps/voyager-fixture/` |
| `apps/fixtures` | retired 2026-11-27 | cut with the user (too many apps): the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/083-apps-cut/fixtures/` |
| `apps/controls` | retired 2026-11-27 | cut with the user (too many apps): its code moved into the old showcase, `sets/controls/`, and was retired with it 2026-12-28; the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/083-apps-cut/controls/` |
| `apps/overlays` | retired 2026-11-27 | cut with the user (too many apps): its code moved into the old showcase, `sets/overlays/`, and was retired with it 2026-12-28; the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/083-apps-cut/overlays/` |
| `apps/rails` | retired 2026-12-05 | folded into `apps/layouts` at `/rails` (W3.2): `/rails/stage`, `/rails/rack`, the keys P, H, E and comma, the Variants button's app and site rails; the app is in `_local/retired/143-apps-folded-into-layouts/rails/` |
| `apps/curves` | retired 2026-11-27 | cut with the user (too many apps): the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/083-apps-cut/curves/` |
| `apps/workshop` | retired 2026-11-27 | cut with the user (too many apps): the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/083-apps-cut/workshop/` |
| `apps/markdown` | retired 2026-12-05 | a page of the Tools app (W3.3), in `apps/layouts` at `/tools/markdown` since 2026-12-28, kol-atlas's documents now from `layouts-fixture/atlas`; the app is in `_local/retired/144-apps-folded-into-tools/markdown/` |
| `apps/search` | retired 2026-12-05 | a page of the Tools app (W3.3), in `apps/layouts` at `/tools/search` since 2026-12-28, unchanged; the app is in `_local/retired/144-apps-folded-into-tools/search/` |
| `apps/growth` | retired 2026-12-05 | a page of the Tools app (W3.3), in `apps/layouts` at `/tools/growth` since 2026-12-28: `/tools/growth/orb`, `/tools/growth/path`, `/tools/growth/outline`; the app is in `_local/retired/144-apps-folded-into-tools/growth/` |
| `apps/tuner` | retired 2026-11-29 | left with the editor, which is kol-fxr's (plan-2026-11-29-editor-leaves-the-ds): the app is in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/020-editor/editor-leaves/apps/tuner/` |
| `apps/workshop-fixture` | (private package) | the invented corpus the three apps above share: 19 markdown docs with frontmatter across documentation, operations, development, 24 components, 3 blocks, 2 sets, the showcase's spaces, built into the vault tree, the component tree and kol-search items |
| `apps/media-fixture` | (private package) | the imagined olina setup both apps run on: a fake bucket (`bucket.js`) and a fake D1 (`d1.js`), the client over them, and `useFixtureMedia`, the wiring both apps share so neither grows a copy |
| `apps/stationery` | retired 2026-12-05 | kol-branding's (plan W4); the app is in `_local/trash/142-brand-apps/stationery/` |

A media feature ships in the DS and shows in the showcase's media page; the media hub (`apps/layouts`, `/app/media`) adds only the Shell and Hub around it. `apps/shell` and `apps/hub` are the references those layers are judged against.

**Checked by rendering, not only by reading (2026-09-29):** `pnpm validate:render` serves the apps a change reaches, opens their routes in Kolbox dark at 1440 and 390, and fails on a row of controls at two heights (R1), overlapping controls (R2), settings dropdowns at two tones (R3) or a page that throws (R0). Once per job, on his yes ([[../01-release/INDEX|release pipeline]], step 3).

**Nothing hidden (2026-09-29):** `pnpm validate:views` (in `pnpm validate`) fails on a view a package exports, a name ending View, Page, Screen, Layout, Editor, Library, Explorer, Dashboard, Book, Hub, Shell, Studio, that no app and no showcase page renders, directly or through a parent. design-editor's `LabsView` and `MobileView` went unmounted here for months; the bug that emptied their media picker had no page to show up on. Packages with no app of their own yet, kol-dashboards, kol-chess, kol-content, kol-foundry, kol-store, are reached through showcase pages and go to the showcase review.

**Save to home screen:** the tool apps carry a web manifest (`public/identity/manifests/<name>.webmanifest`, `display: standalone`) and the Apple meta tags. A consumer repo that wants the same follows [[10-save-to-home-screen|Save to home screen]].

Build order came in as a ticket: `lobby/inbox/apps-tier-media-first.md`.
