# @kolkrabbi/kol-workshop

## 0.61.0 — 2026-12-25

- BREAKING: `DocFigure`, `DocsArticle`, `DocsFrontmatter`, `DocsHeader`, `DocTable`, `TagModeGate` and the exhibit parts (`ExhibitCard`, `ExhibitLinkCard`, `ExhibitSidebar`, `useExhibitToc`) are gone. What to write instead is in `docs/operations/01-release/04-retirements.md`.
- BREAKING: `ResultRow` is no longer exported; SearchPage draws it.
- BREAKING: DocumentationReader draws kol-component's DocFrontmatter, so its `fields` is gone.

## 0.60.0 — 2026-12-21

- BREAKING: the old names are gone: `RailRow`, `RailSection`, `ShellSidebar`, and the docs shell names, which are in kol-shell. Each one's replacement is in `docs/operations/01-release/04-retirements.md` under Dropped 2026-12-20.
- The docs shell (ShellLayout, ShellRail, RightRail and their contexts) is in kol-shell, under the same names. The names here point there and go with the other old names.
- `RailRow` and `RailSection` are NavRow from kol-component; the old names warn. The Rails draw as before.
- Its search fields are `<Input type="search">`, and its copy and close buttons are Buttons.
- Needs the kol-component and kol-theme released with it.

## 0.59.2 — 2026-12-19

- Its buttons ask for Button's new names: nav and tab are ghost.
- Needs kol-component >=0.459.0 and kol-theme >=0.300.0.

## 0.59.1 — 2026-12-16

- Its controls pass the new size names, 24 high as before. Needs kol-component 0.456.0 and kol-theme 0.297.0.
- `ShellLayout bar="docs"`: the header is 64 tall, was 72, and draws no Home link when neither `siteMark` nor `mark` is passed. Its tabs are TabsRow's `chip`, the open one filled (was `text`).
- `ShellLayout bar="site"`: that header with 32 tabs (the chip shows on hover only, the open section is the bright one), the Chassis's search field, `barTools` and the theme toggle between dividers, no settings button, no line under it, no filter in the left rail, the rails on the header's 24, and the page 40 under the header. The left rail's line fades at the top and bottom, and neither rail drags wider.
- `ShellLayout bar="site"`: its tabs and icon buttons are one button, 32 high with 8 corners and an 18 icon; a `barTools` entry may carry a `label`.
- `HeadingLink`: the link inside an h2 or h3, with an underline and a # on hover.
- `RightRail`: `title`, `links={false}` (no Links category, no Pin) and `footer`, a block that stays at the rail's foot while the lists above it scroll and fade.
- `openShellSearch(text)` opens the search with a text in it, and `searchLimit` sets how many hits it shows.

## 0.59.0 — 2026-12-15

- `ShellRail`: every level steps in by 24. A group inside a group stepped 48, and a row without an icon started left of its parent's label; it now lines up with it.
- `RightRail`: 12 between the line and the text under This page; a `related` link takes `icon`, the target's kind (`file` when unset).
- `SearchPage` is kol-shell's `CatalogSearch` over kol-search's model. Same name and the same addresses; `limit` is gone, every result is listed. Needs kol-shell 0.168.0.
- `ResultRow`: a highlight inside a word no longer opens a gap in it.

## 0.58.0 — 2026-12-13

- **Rails** (plan-2026-12-13-effects-page-and-rails W3, W4): `RailSection`'s chevron reads `--kol-app-chev-sm` (12, the Workbox size; was 16). `RightRail` draws its icons at 18 like the left rail, gives a related doc the page icon, and marks `This page` with `.shell-rail-toc-list`. Needs kol-theme 0.283.0.

## 0.57.1 — 2026-12-13

- Comments out: every comment the no-comments rule does not allow is gone (`docs/operations/11-development-rules/01-no-comments.md`); the code is unchanged.

## 0.57.0 — 2026-12-13

- **ExhibitLinkCard** (plan-2026-12-13-tracker-to-green 1.2): the label is `kol-eyebrow text-fg-64` in place of the retired `kol-card-kicker` (same look).

## 0.56.0 — 2026-12-13

- **BREAKING: 4 unused parts removed** (plan-2026-12-13-component-families W4): ExhibitOverview, ExhibitPage, WorkshopRail, WorkshopDefaultRail; the `compositions` folder is gone with the last two. Nothing in the estate imported them.

## 0.55.0 — 2026-12-12

- **Mono follows the Style (look, Kolbox only).** Every place that wrote JetBrains Mono itself (Tailwind `font-mono`, `font-family: var(--kol-font-family-mono)`) reads `var(--kol-type-text-font, var(--kol-font-family-mono))`: mono on Default as before, Kolbox's sans on Kolbox (needs kol-theme 0.277.0). AsciiCursor and Folio's Writer keep mono, their layout is fixed-width.

## 0.54.0 — 2026-12-09

- **BREAKING (look): the rails' rows are KOL `NavRow`** (plan-2026-12-08-ds-owns-the-ui 5.2): `RailRow` and `RailSection`'s group row draw it, a section label is `kol-ui-label`, a group's count is a plain number before a chevron at the right. Needs the kol-component release with NavRow's `as` and the kol-theme release with the docs frame.
- `ShellLayout bar="docs"`: one 72 bar (wordmark, the spaces as text tabs, the tools as one joined icon group: search, the host's `barTools`, settings, the mode) in place of the header and tab row. `ShellLayout display`: passed to the settings window (`{ styleDefault }` names the app's skin).
- Settings open as a window on ⌘, (was a side rail on `,`). The left rail has a filter; `/` focuses it.
- The grid no longer pads its sides; `main` does where no rail sits.

## 0.53.0 — 2026-12-08

**BREAKING: the aliases `WorkshopSidebar` and `WorkshopDefaultSidebar` are dropped.** They were `WorkshopRail` and `WorkshopDefaultRail` under their old names, 30 days on the retirement ledger with no importer in the estate. Import the Rail names.

## 0.52.0 — 2026-12-05

**BREAKING: `ShellLayout` draws no wordmark of its own.** With neither `siteMark` nor `mark` passed (and no `brand` or `brandLogoSrc`), the header's two wordmark places are empty: the built-in KOLKRABBI and WORKSHOP marks it read from kol-brand (`Asset name="kol-wordmark"` and `"wordmark-workshop"`) are gone, and so is the `@kolkrabbi/kol-brand` dependency. Pass your own marks, e.g. kol-identity's `kolkrabbi/kolkrabbi-wordmark.svg?raw` and `workshop/workshop-wordmark.svg?raw` inlined. The alias window announced in 0.50.0 is closed early, on his word.

## 0.51.0 — 2026-12-05

**`ShellRail iconComponent`: a route's `icon` is drawn by the host's renderer** (AppHub's seam and contract: an `ElementType` given `{ name, size, className }`, default kol-icons `IconLoader`), on the row and beside a group's label. Not passed, nothing changes. The showcase passes one that draws its marks from `@kolkrabbi/kol-identity`.

## 0.50.0 — 2026-12-05

**`ShellLayout siteMark` and `mark`: the header's two wordmarks are the host's** (plan-2026-12-05-brand-side-leaves-foundry-retires W5.1).

- `siteMark` (the first wordmark, links to `/`) and `mark` (the second, links to `basePath`) take nodes, drawn 24 tall where the built-in KOLKRABBI and WORKSHOP marks stood. `brandLabel` still wins over `mark`, `brand` over both.
- Not passed, the built-in wordmarks read from `@kolkrabbi/kol-brand` are drawn as before: an alias until 2027-01-04, and the `@kolkrabbi/kol-brand` `^0.2.2` dependency stays for that window only.
- The workspace dependencies are `workspace:^` in the manifest (published as the versions of the day).

## 0.49.0 — 2026-12-03

Needs kol-component ≥ 0.396.0 (peer floor raised).

- **SearchPage's token chips name their dismiss:** `removeLabel` ("Remove <token>") in place of `aria-label` on the Tag, which is a span since kol-component 0.396.0.

## 0.48.0 — 2026-11-08

- **`WorkshopDefaultRail`** is the right-rail example composition's name (same law: *"ITS RAIL"*). Same component, same props; `WorkshopDefaultSidebar` stays as a deprecated alias on the 30-day ledger.

## 0.47.0 — 2026-11-08

- **`ShellRail`** is the left rail's name (user: *"if it comes to view form the sides ITS RAIL"*), and **`WorkshopRail`** the example composition's. Same components, same props, same `.shell-sidebar-*` classes. `ShellSidebar` and `WorkshopSidebar` stay as deprecated aliases on the 30-day ledger. `NavRail preset="workshop"` renders ShellRail.

## 0.46.0 — 2026-11-08

- Renders `IconLoader` (kol-icons' `Icon`, renamed; `Icon` is its deprecated alias). Peers `@kolkrabbi/kol-icons` >=0.68.0, `@kolkrabbi/kol-component` >=0.355.0.

## 0.44.0 — 2026-10-29

- **Settings › Search › Scope** (WorkshopSearchScope, kol-hq): the This space only switch is now a `type: 'choice'` row, **All · This · Pick**; Pick lists one switch per space. One pref, `scope: 'all' | 'this' | string[]`, replaces `limitToSpace` (an old `true` reads as This). Quick search, `SearchPage` (through the new `ShellSearchScopeContext`) and the tab bar cover only the scoped spaces; the active space's tab always stays. A Pick with nothing ticked reads as This.

## 0.43.0 — 2026-10-29

- **`DocumentationReader blocks`** (ReaderBlockRenderers, kol-hq): `{ [blockType]: (block, ctx) => node | null }`, where `ctx` is `{ docId, file, metadata, key }`. The consumer's renderer is asked first; a missing entry or `null` falls through to the reader's own. Without the prop nothing changes. The prop only, no views.

## 0.42.0 — 2026-10-29

- **The hub's settings rail and shortcuts modal, and the two bars can hide** (WorkshopSettingsRailAndBars, kol-hq). `,` opens kol-shell's `HubSettingsRail` (Settings · Shortcuts · About · Docs; new `app` prop for About and Docs) instead of `SettingsPanel` and its Keys section; `S` opens AppHub's `CommandOverlay mode="shortcuts"` instead of `ShortcutsOverlay`. `<` hides the top bar, `>` the tab bar, `|` both — in the map and as switches in Settings, remembered like the rails. Needs `kol-shell` ≥0.89.0 and `kol-framework` ≥0.63.0.

## 0.41.3 — 2026-10-29

- ShellLayout's two rails fade at both edges where they clip (`kol-scroll-fade` + `useScrollFade`), not a permanent foot mask (TimeSetAndSiteRailFade).

## 0.41.2 — 2026-10-29

- **Contexts are made once** (WebsiteFrameContextStillSplit, kol-website): every `createContext` is created on a global key, `globalThis[Symbol.for('@kolkrabbi/<pkg>/<Name>')] ??= createContext(…)`. On Vite 5 a barrel's re-exports carry `?v=` and the package's inner imports do not, so a context module loaded twice and a provider and its hook held two contexts (kolkrabbi.io's `/work`). A second copy now hands back the first one's context. `validate-relative-imports` refuses a bare `createContext(`. No behaviour change.

## 0.41.1 — 2026-10-28

- **Relative imports name their file** (WebsiteFrameDuplicateModules, kol-website): every `./x` import now carries its extension. Vite serves raw source by the URL it was imported with, so `./Ctx` and `./Ctx.jsx` were two modules in dev and a provider and its hook held two contexts. `validate-relative-imports` keeps it from coming back. No behaviour change.

## Unreleased — 2026-10-23

- **No `kol-helper-*` on a sentence** (kol-ds-ui `validate:helper-text`, 2026-10-23 — the helper scale is single-line chrome, 01-foundations/03-typography.md:29). Empty states and notes that are sentences wear `kol-mono-*` at the same size; labels are untouched.

## 0.40.0 — 2026-10-17

- The workshop shell uses `Rail` and `CommandOverlay` (kol-component's new names for ShellDrawer and ShellSearchOverlay). Needs kol-component ≥0.266.0. No visual change.

## 0.39.0 — 2026-10-06

- **New: the doc reader takes a consumer's field config and page actions** (reader-takes-field-config-and-page-actions, kol-website).
  - `DocumentationReader fields` → `DocsFrontmatter fields`: per key `{ label, icon, order, hidden, render(value, metadata) }`, merged over the block's own tables. No config is the output as before, apart from the two defaults below.
  - A frontmatter value that is a URL renders as a link (no protocol shown, new tab), as a single value and inside an array.
  - A key with no icon entry takes a default glyph — no iconless row.
  - `DocumentationReader actions`: a node under the title, before the intro.
  - `RailRow` opens an `http(s)` `href` in a new tab; `RightRail` actions accept `href`.

## 0.38.0 — 2026-10-02

- **Fixed: a rail title opens its page and expands nothing.** Landing on a group's own home leaves its fold as it was — open stays open, folded stays folded; only the chevron folds. It opened the group (2026-10-01), and in a rail whose chapter home is also a row (the vault's `About`) every title click expanded its chapter.
- **New: `T` opens the whole tree** — every space's rail side by side, every fold open, as an overlay; a row closes it and goes there. Listed on the `S` sheet. New rail mode `full` on `ShellRailModeContext`; `renderSidebar` is called once per space with `mode: 'full'`. Needs kol-theme ≥0.165.0.
- **Changed: a markdown link that leaves the site opens a new tab.**

## 0.37.0 — 2026-10-02

- **New:** the left rail's third state, icons only — a strip of one glyph per group that opens on hover. `ShellNavColumn` (the rail's column, exported) and `ShellRailModeContext`; `ShellSidebar` reads the state itself. `ShellLayout` gains an "Icons only" row in Settings › Layout and passes `mode` to `renderSidebar`.

**The question round** (2026-10-01 — the review's open calls, ruled and built). Needs kol-search with `indexGraph`.

- **`ResultRow` `icon`** — a glyph before the title. **`SearchPage` `kindIcons`** (`{ kind: iconName }`) puts one on each row and **`rowMeta="path"`** prints the route as the second line.
- **⚠ `DocSection`** keeps its own distance: a section that follows a sibling takes `mt-10` unless its parent is a flex container (which spaces it with `gap`). Pages that stacked sections in a fragment had the rule flush under the content above.
- **`ShellSidebar`** — a route may carry `icon` (a glyph on the row or beside the group's label); `section: true` children are `#` anchors on their parent's page, not leaves; `label={null}` draws the tree with no category over it. **`RailRow`** — a `to` with a `#` is a Link whose active state is the hash. **`RailSection` `glyph`**.
- **`TagGraph`** — `files`, `orphans`, `filter`, `labels` (`auto · all · none`), `nodeScale`, `linkScale`, `onFileClick`: docs and untagged docs as nodes beside the tags, a text filter and display settings.
- The shortcuts sheet lists `C` as "Fold / expand all" — it always did both.

## 0.36.0 — 2026-10-01

**Review round two** (plan-2026-10-01-showcase-review-round-2). Needs kol-component ≥ 0.235.0 and kol-theme ≥ 0.162.0.

- **⚠ `SearchPage`** — rebuilt as a results page: one heading line with the count (only once there is a query), the box, ONE row of chips for the first facet, and scope · the other facets · read-as behind a `+` that opens by itself while one of them narrows the list. No eyebrow, no second count, no tab strip. New `resultsPath`: the box writes its query to that route. The box owns its text, so fast typing is never dropped.
- **⚠ `ShellSidebar`** — a group's own home keeps the group open (it used to fold it).
- **`ShellLayout`** — Back/Forward restores the scroll position of the entry you return to; `onOpenResults` is wired so ⌘Enter and the palette footer open `searchPath`; the rails take `pb-14` for the theme's fade.
- **`DocumentationReader`** — the title leads the outline (`#page-top`), so a doc with no h2 no longer hands the rail an empty list.

## 0.35.0 — 2026-10-01

**The showcase review** (plan-2026-09-30-showcase-review, W1–W21). Needs kol-component ≥ 0.234.0 and kol-theme ≥ 0.161.0; adds `gsap ^3.13.0` as a peer.

- **⚠ `ShellSidebar` nests to any depth** — a group's children may be groups (`.shell-nav-nest` per level); the rail opens one chain to the page you are on, deepest match first; a pathless group is never "here"; consecutive leaf rows share one `nav.shell-nav-items`.
- **`RailSection`** — a long label truncates; the count never wraps.
- **`RightRail`** — **Tags** is its own section (Tag graph, All tags via the new `tagsHref`, then the page's tags by namespace), out of Quick actions and Links; each tag's hash wears its namespace color.
- **`DocsFrontmatter`** — tags carry their namespace color (`getTagColor`); `status` renders as a `Badge` on its tone (active success · canonical info · draft warning · archived/superseded/deprecated error).
- **`DocumentationReader`** — a markdown table column is `kol-doc-table-copy` when any cell is prose, else `kol-doc-table-token`.
- **`SearchPage` / `ResultRow`** — scope, read-as and facet chips are `Tag` sm; facets fold into a `TabsRow`; tag facets are colored; the input is md; result rows lose the 80 % dim.
- **`TagGraph`** — rewritten: one force simulation, pre-settled before the first frame, GSAP entrance and focus.
- **`ShellLayout`** — `\` hides or shows both rails; the shortcut and settings labels say what the key does in one or two words.

## 0.34.0 — 2026-09-30

**The review's corrections** (plan-2026-09-30-showcase-corrections).

- **⚠ `ResultRow` is back** — un-deprecated, `underline` (default) and `wash`; `SearchPage` uses it again, `rowVariant` restored. The `ContentRow` swap in 0.33.0 had overridden a ruling.
- **⚠ Rails:** `RailSection` draws its own chevron (no `icon` prop needed — the right rail had none); a rung's label opens its page at both levels and only the chevron folds; `ShellSidebar` opens only the chapter holding the page you are on and starts every other folded, including ids it has not seen; a childless entry is a plain row, not an empty L2.
- **`DocumentationReader` takes `rail={false}`** — render the article without taking the right rail (a home sits on a page whose sections the rail must list).
- **The shell** passes `suggestions` (the spaces) to `ShellSearchOverlay`; the shortcut sheet lists "Search everything" once, `⌘ K , /`. Needs kol-component ≥ 0.231.0.

## 0.33.0 — 2026-09-30

**The shipped parts, not local ones** (the reuse pass — UI built fresh last night swapped for what the DS already ships).

- **⚠ The settings drawer is kol-component's `SettingsPanel`** — the drawer media's Display settings and Trash wear (title header, divided sections). It was a hand-built `ShellDrawer` + eyebrow + undivided `SettingsSections`.
- **⚠ The rails resize with the DS gesture** — `useDragResize` + the `.kol-rail-grab` pill (SideNav's, EditorShell's): drag resizes, a click or a drag under the snap hides the rail, arrows step, release near 256 lands on it; width lasts the session (`persistWidth` off, the 2026-09-03 ruling). Replaces 0.32.0's local grip, which also persisted the width against that ruling.
- **`SearchPage` rows are kol-component's `ContentRow`** (`variant="article"`, `media={false}`). **`ResultRow` is deprecated** — it forwards to ContentRow and is on the retirement ledger; `rowVariant` is gone.

## 0.32.0 — 2026-09-30

**Resizable rails, the header cluster** (the names audit built — plan-2026-09-29-phase-log-and-showcase-review, second goal).

- **⚠ Rails resize.** A 6px grip on the edge facing the page: drag sets the width (200–420px, remembered), double-click resets to 256. Through `--kol-shell-nav-w` / `--kol-shell-toc-w` on the shell root.
- `ShellLayout` passes `menuBelowLg` — the header's hamburger shows only below the desktop width.

## 0.31.0 — 2026-09-30

**The names audit** (plan-2026-09-29-phase-log-and-showcase-review — the names audit + W3–W6).

- **`DocumentationReader`** takes `docId` (render a doc at any URL — a home) and `showFrontmatter` (default `true`).
- **`ShellLayout`** — **⚠ new keys:** `[` and `]` toggle the left and right rails (remembered), `C` folds or opens every chapter in every rail; a `shortcuts` prop adds the consumer's own keys (`{ id, label, combo, key, run }`) to the `S` sheet and the handler. Tooltips are one word (Search · Settings).
- **`ShellSidebar`** listens for the fold broadcast (`RAIL_FOLD_EVENT`, exported).
- **⚠ `RightRail` — own tags only, grouped by namespace, the leaf printed** (`topTags` is accepted and ignored); an empty chapter does not render; a folded THIS PAGE / LINKS shows its count; **Pin / Unpin** in Quick actions and a **Pinned** chapter on every page (localStorage).
- **`ResultRow`** (new) — one search result, `variant="underline"` (default) or `"wash"`; `SearchPage` renders its rows with it (`rowVariant`) and its empty state with kol-component's `EmptyState`.

## 0.30.1 — 2026-09-29

- `TagGraph` reads its graph from kol-search's `tagGraph` (kol-markdown's `buildTagCooccurrence` is deprecated). Same drawing.

## 0.30.0 — 2026-09-28

**The shell, refined** (plan-2026-09-28-showcase-refinement — the user's review of the showcase).
Peers: kol-component ≥0.228.0 · kol-framework ≥0.45.0 · kol-theme ≥0.155.0.

- **One scroll region, edge to edge** (`#shell-scroll`, exported as `SHELL_SCROLL_ROOT`). Each rail
  and `#main` scrolled themselves inside the chrome inset, so the scrollbar sat inside the frame.
  **BREAKING for a consumer that observed `#main`** — `useScrollSpy(ids, { root: SHELL_SCROLL_ROOT })`.
  A new page starts at the top.
- **256px rails on their own tokens, one space between a rail and the page** — seams on the
  rails, main pads the page ladder only on a side that has a rail. Pages do not pad themselves.
- **Rails per space.** `renderSidebar` and a function `defaultTocContent` receive `{ activeRoute }`
  — the header route you are in — so a consumer draws each space's rails.
- **`usePageMeta({ tags, related })` / `usePageMetaValue()`** — a page tells the right rail what it
  is about; cleared on unmount. The rail had been handed empty lists on every route.
- **Search on kol-search.** The palette ranks (title › tag › heading › …), underlines every hit,
  reads `atom` as the Atoms category, and takes items in kol-search's shape or the older
  `label/sectionLabel` rows. **`searchPath`**: Enter opens `${searchPath}?q=…`; without it Enter
  keeps the in-place tag browser. **`/`** opens search (it fell through to the browser's find).
- **`SearchPage`** (new) — the results page: the query in the URL, a scope row, facets (kind ·
  category · tags) that write `kind:` · `cat:` · `tag:` tokens back into it, "read as" chips,
  ranked results. Back returns to it; a search is a link.
- **Settings** — a right drawer on the header's gear and `,`: the rails, "quick search in this
  space only", the consumer's own `settings` sections, the keymap. Remembered per viewer.
- **The sheet is kol-component's `ShortcutsOverlay` on `S`** (`?` still opens it).
- **`brandLabel`** — the second wordmark as typed Right Grotesk Tight, a string or
  `({ activeRoute }) => string` naming the space; aligned with the page text.
- **The rail follows you** — arriving in a group opens it and folds its siblings. A collapsed L1
  eyebrow shows a state glyph and how much it holds (it read as an empty category).
- `ExhibitSidebar`'s copy button lost its native `title`.

- **The engine left for the engine tier** (ARCHITECTURE §3). `src/engine/` is gone: the markdown
  half is `@kolkrabbi/kol-markdown`, the matcher `@kolkrabbi/kol-search` — both now dependencies.
  Nothing a consumer imports breaks: the root barrel and `./engine` re-export the same names (plus
  kol-markdown's `splitFrontmatter` / `joinFrontmatter`). New code imports the engines directly.
- *(0.29.0 was published without an entry here.)*

## 0.28.0 — 2026-09-03

- **The `?` shortcuts sheet wears `.kol-overlay-scrim`** (overlay-scrim-outliers
  sweep) — it drew `bg-fg-48`, the ink wash, not the class's ab-black 48.

## 0.27.0 — 2026-09-01

- **`ShellNavCollapsedContext` — a page can shed the left rail.** The TOC has
  had `ShellTocCollapsedContext` since the rails were made collapsible; the
  nav never got the matching seam, so a page could hide one rail and not the
  other. A landing page wants neither: the showcase home's docstring claimed
  "top nav (no sidebar)" and rendered under both. Same contract as the TOC
  seam — set on mount, restore on unmount, the header's own toggles keep
  working on top of it. Nothing moves for a page that does not call it.

## 0.26.0 — 2026-09-01

- **Closing the search palette survives its own query reset.** Close-and-clear
  was two calls — `closeTagMode()` then `setSearchQuery('')` — and on the
  provided path the second is `TagModeContext.setText`, which force-opens, so
  both landed in one React batch and the final state was OPEN. Scrim tap AND
  desktop scrim click were undone in their own event (Escape only worked
  because the context's window listener runs after and wins); `onSelect`'s
  destination branch carried the same pair and navigated with the palette
  still up. One `closeSearch` helper now: the provided path is
  `closeTagMode()` alone (it already resets `text`), the local path closes and
  clears. `setText` keeps its open-on-type behaviour — its call sites are all
  palette-open paths. (WorkshopSearchCloseUndoneBySetText, kol-website)

> **Gap:** 0.3.4 → 0.21.0 shipped without entries (that history lives in the repo's
> session logs). Resumed 2026-08-14 — from here every publish adds an entry, and
> breaking or global-surface changes (token renames, default flips, new bare-element
> rules) are flagged **BREAKING**.

## 0.25.0 — 2026-08-31

- **`TagModeOverlay` reads the query.** Pressing return set `expanded`,
  `ShellLayout` swapped its body for this component, and the component consulted
  `activeTags` and nothing else — so a typed query was replaced by the complete
  unfiltered tag census and ZERO document rows, by construction. Searching `rf`
  listed `project/kol-monorepo 85`, `domain/design-system 13` … not one of which
  contains `rf`.
- Document rows now render on a query OR a chip, matched with the engine's own
  `matchSearchItems` rather than a second predicate, so committed and
  uncommitted results rank identically. The tag cloud narrows to the tags present
  in the result set with counts recomputed over it; an empty query keeps the full
  census, which is a good browse state. A query that matches nothing says so.
  (TagModeOverlayIgnoresQuery, kol-website)

## 0.23.0

### Minor Changes

- **BREAKING — the DS tier is a peer, not a dependency.** kol-component · kol-icons · kol-framework · kol-theme move from
  `dependencies` to `peerDependencies` with a `>=` floor (>=0.68.1 · >=0.18.0 · >=0.23.0 · >=0.51.0).
  A 0.x caret in `dependencies` had pnpm nesting a private, stale copy of the tier
  under this package — a consumer bumped to kol-component 0.68.1 was still rendering
  this package's imports from the pinned line, so no DS fix since could reach those
  surfaces. The consumer now supplies ONE copy; the floor is the version this
  package's named imports were walked against. Same shape as kol-dashboards and
  kol-shell. Consumers: install the tier yourself and drop any `pnpm.overrides`
  forcing one copy.

## 0.22.0

### Minor Changes

- **Exhibit sections — the scaffold moves into the package.** The workshop shell
  was already shared, but the sections _above_ it were not: every consumer
  rebuilt the same landing page, the same specimen-grid page, the same prose
  companion and the same rail block by hand, so adding the next exhibit meant
  rebuilding all of it. Six new exports, all content-injected:

  - **`ExhibitOverview`** — the landing: concept, one opt-in action (the live
    instance an exhibit documents), every child page as a card.
  - **`ExhibitPage`** — an inner page as a list of sections. The two page shapes
    consumers hand-built collapse into one component, because they were never
    structurally different: a section carrying `specimens` renders a grid of
    `ExhibitCard`-headed demos, one carrying `children` renders anything, and
    `prose: true` adds the reading measure.
  - **`ExhibitSidebar`** + **`useExhibitToc`** — the rail block (on-this-page ·
    doc links · quick actions) and the hook that registers it into the shell's
    TOC slot. The hook keys its effect on the _content_ of its props, not their
    identity, so a page can pass an inline array literal without setting shell
    state in a loop — which is the trap the copied six-line `useLayoutEffect`
    block left open at every call site.
  - **`ExhibitCard`** — the specimen header (name · description · details ·
    code) inside a section.
  - **`ExhibitLinkCard`** — the child-page card on a landing grid. It arrives
    carrying its own request: the consumer's copy was annotated _"vendored
    verbatim from elder @kol/ui (no DS twin); lobby to the DS if a second
    consumer appears."_

  **Drift fixed on recreation**, in the same pass rather than reproduced: the
  source's rail block hand-rolled a collapsible section with
  `.shell-sidebar-toggle` **and** `.shell-sidebar-label` stacked on one element,
  inline `paddingRight`/`paddingBottom`/`justifyContent`, and its own chevron at
  L1. All four are things `RailSection` exists to prevent — the eyebrow-box law
  says an eyebrow wears ONE box class and sets no y-spacing inline, and the
  2026-08-01 ruling says L1 draws no chevron. The rungs come from `RailSection`
  now, so the block cannot drift from either rail; `validate:rails` R3 + R4
  assert both halves. The landing card also loses its `uppercase` utility — the
  no-`text-transform` law.

## 0.3.4

### Patch Changes

- Updated dependencies
  - @kolkrabbi/kol-framework@0.8.0
