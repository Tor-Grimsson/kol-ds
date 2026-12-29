# Plan — One search for every app, and the controls under it

**Raised:** 2026-12-15, him, on the Folio demo beside Figma. Points verbatim:
- P1 (21, 22): *"isnt the alignment off here? vs figma"*
- P2 (23, 24): *"is this chevron the same icon as"*
- P3 (25): *"if I search 'bingo' it filters the page and a weird gradient faded blue x for close in the search input. I get no options."*
- P4 (26): *"but in figma i get this entire dropdown do we not have this?"*
- P5 (27, 28): *"in community there seems to be a secondary search with all these filters in view. this seems to be the search results view. do we have anything like this?"*
- P6, on the first draft: *"but we are not just doing this for folio, its system level architecture? why leave out extreme scenarios?"*

- P7, on the papers: *"and in the plan is documentation? chassis + each app/feature has documentation space? resume, dashboard, writer, reader, etc etc ?"*

**Pictures:** `_local/trash/_media/259-folio-search/21.png` to `28.png`.
**Status:** DONE 2026-12-15. Built, checked in one round with its two sister plans, and published: kol-theme 0.288.0, kol-search 0.5.0, kol-markdown 0.2.2, kol-component 0.450.0, kol-shell 0.168.0, kol-workshop 0.59.0, kol-folio 0.10.0. Left: his look.
**Shape:** W › phase › list.
**Laws carried:** every part is KOL's and an app passes data only; kol-search stays the one engine, with no React in it; fxr is the origin; other repos get a note, never an edit; no middots; Tailwind first.
**Order (his word, 2026-12-15, replaces two rounds):** *"we only do one round of checks then publish if everything is sorted."* All of W1 to W6 is built, then one round of checks with the Folio switcher and the showcase plan, then one publish.
**How a phase closes:** the measured line under it, gates green (`pnpm validate`, and `pnpm validate:render` before the first publish), then the browser against his words.

## W1 — The controls

### 1.1 — A dropdown's check and label sit where Figma's do (P1)
- Measured on his pictures, from the lit row's left edge: our check starts at 11 and the label at 32, Figma's at 6.5 and 24. The label's 8 extra also cut "Most recent" to "Most r...".
- Cause: the list under a Dropdown (`fused`) has its own two numbers (`packages/theme/kol-components-molecules.css`, `.kol-menu-pick-check` and the 24 label margin). KOL's ordinary menu has others.
- The fused list takes the ordinary menu's: check column 16 wide from 4, label at 24.
- Folio's Sort passes a `menu` with Sort by and Order, and the fused Dropdown ignores it, so Order never shows. Sort becomes `fused={false}`, as fxr's Home has it.
- This replaces "a Dropdown's list measures the same before and after" in 1.5 of the showcase plan.
- **Acceptance:** in Kolbox the check starts 6 to 7 and the label 24 from the lit row's edge, in a fused and an ordinary list; no label in Folio's Sort is cut; Sort shows Order, and a press on it turns the list round.

### 1.2 — One chevron (P2)
- The same `chevron-down` is drawn two ways: 5 wide and full ink in a `MenuTrigger`, 8 wide and `oq-64` in a Dropdown.
- Dropdown and MultiSelect triggers read the `MenuTrigger` chevron's size, stretch, line and ink.
- **Acceptance:** beside Folio and in Sort the chevron's drawn box and colour are equal; the same in fxr's Home head and its Type filter.

### 1.3 — KOL's clear x in the search field (P3)
- Cause: `HomeRail`'s field is `type="search"` and does not hide Chrome's own clear button; `WindowSwatches` has the same fault.
- Both hide it and draw KOL's `CloseButton` while there is text. A press clears the field and keeps the focus in it.
- **Acceptance:** 0 native clear buttons drawn in any `type="search"` field in `packages/`; the x shows only with text in the field; a press leaves it empty and focused.

### 1.4 — W1's papers
- Ruled in the build: a chevron takes its own label's ink. Box and line are equal; Folio's title rests at 80 percent, a Dropdown's is full.
- The inventory rows for `Dropdown`, `MultiSelect` and `HomeRail`, and the changelogs of kol-theme 0.288.0, kol-component 0.450.0 and kol-folio 0.10.0.
- The note to kol-fxr that goes out with the publish names 1.1 to 1.3 beside the search field and the menu icons.
- **Acceptance:** each file names the change.

## Where search stands (read 2026-12-15)

- **The engine is one.** `kol-search` reads words and filters (`kind:`, `in:`, `tag:`, `-word`, dates), ranks, and counts every filter's values.
- **The surfaces are five and share nothing above it.** ⌘K (`CommandOverlay`), the panel (`SearchPopover`, fxr only), the field in Home's rail (filters the page in Folio and chess), `SearchPage` (showcase and kol-website) and `ContentFilters`. Each app wires its own query, filters, recents and address.
- **Nothing is Figma's results view.**

## W2 — One model under every surface

### 2.1 — `useSearch`, the one wiring (P4, P5, P6)
- New in kol-component, over kol-search. An app describes its content once, and the hook returns the props for the panel, the results view and ⌘K.
- What an app passes:

```
types     [{ id, label, icon, items }]            Files, Folders, People; Books, Chapters; Games, Players
filters   [{ id, label, hint, field, values? }]   Type, By, In, Tag, Date, anything; values come from the items when unset
sorts     [{ id, label, by }]                     Relevance is always first
scope     { id, label, items }                    one place searched alone: a shelf, a folder, Community
load      (query, { signal }) => results          when the items live on a server
address   { read, write }                         react-router, fxr's hash, or nothing
keep      { read, write }                         where recent searches are kept
```

- A filter picked in the panel, in the results view or typed as `type:book` is one state. The address holds all of it: word, tab, filters, sort, scope and view.
- **Acceptance:** one runnable check with no browser covers it: read then write gives the same address for every combination; a filter picked and the same one typed give the same results; a filter no item has is left out of the panel.

### 2.2 — The extreme cases, as one fixture (P6)
- `apps/layouts` gets a Search page on a made-up library holding every case below, switched from its settings. It is where each surface is built and checked before any app takes it.

| Case | What it must do |
|---|---|
| 10 000 items | type without a stall; results drawn a screenful at a time |
| 0 items, 0 matches, 0 recents | say which, and offer to clear the filters when they are the cause |
| A tab with 0 | stays, dimmed, with its 0 |
| Over 100 in a tab | the count reads 100+ when a server stops counting there |
| 8 tabs, 8 filters | tabs scroll sideways; filters that do not fit fold into one Filters menu |
| A filter with 500 values | a search field inside its menu |
| Several values in one filter | Type: Book, Deck and 2 more |
| 120 letter names, emoji, Icelandic letters | cut with the full name on hover; `ð` and `þ` typed or not |
| A slow server | the old results stay, dimmed, until the new ones come; a late answer never replaces a newer one |
| A failed server | one line and Try again |
| Locked, deleted or moved results | shown as such, never a dead link |
| No filters, one type | no tab row, no empty bar |
| 390 wide, touch, keyboard only, light | all of it reachable |

- **Acceptance:** each row is a switch on the page and passes as written; with 10 000 items a key press is drawn within 50 ms.

## W3 — The surfaces

### 3.1 — The panel (P3, P4)
- `SearchPopover` takes `useSearch`'s panel props: any number of filters, kept searches, then files, or the best matches once there is text. It gains up and down keys through all rows, a remove x on a kept search, and a last row, "All results for ...".
- Typing changes the panel only. Enter, or that last row, goes to the results.
- `HomeRail` takes it through `recent`, as now; the page behind no longer filters while typing in any app that has results.
- **Acceptance:** focus opens it; every row is reached by keys; the page behind has not changed before Enter; Escape closes and keeps the text.

### 3.2 — The results view (P5)
- New in kol-shell: `CatalogSearch`, beside `CatalogHome`. From KOL parts: `TabsRow` chip with counts, the filters as `Dropdown`, `CatalogGrid` with `ContentCard`, `Table` for the list; an app may draw its own card.
- Top: the path, or the sentence "Search results for ... from ..." in a scope. Then related places as links, when the app passes them. Then tabs at the left, and the filters, Sort and grid or list at the right.
- **Acceptance:** pictures 27 and 28 can both be drawn from the fixture by data alone; each filter changes the list, the counts and the address; Back and a reload return the same list.

### 3.3 — The second field, for a scope (P5)
- In a place with its own content, the top bar holds a field that searches that place only, as Figma's Community has. It is the same part and the same state with `scope` set; the sidebar's field always searches everything.
- The results say where they are from, and one press widens the search to everything.
- **Acceptance:** the two fields never show each other's word; a scoped address opens scoped.

### 3.4 — ⌘K and the showcase's results page
- ⌘K keeps its look and takes the same items, filters and kept searches, plus the app's commands. Its last row goes to the results too.
- Ruled 2026-12-15 (*"agreed"*): one results page. `SearchPage` keeps its name and props, and draws 3.2 as a list.
- **Acceptance:** the same word gives the same first five in the panel, in ⌘K and in the results; every `SearchPage` address from before still opens.

## W4 — The apps take it

### 4.1 — In this repo
- **Folio:** types Books and Chapters, so "bingo" says which of Knowledge's 15 chapters has it; filters Type, In (a shelf), Tag and Date; a shelf as scope. `/?q=` stays its address. No By, since a book has no author; the model has it.
- **chess:** types Games and Players; filters By (a player), Result, Opening, Time control and Date.
- **The showcase:** through 3.4.
- **Acceptance:** "bingo" in Folio names the chapter and opens it; in chess a player's name lists their games; no app keeps its own query, filter or recents code.

### 4.2 — Outside this repo
- Notes go out with the publish. fxr: its own filters and kept searches give way to `useSearch`, and it gets the results view. kol-website: record and the site. kol-monitor: ⌘K.
- **Acceptance:** each note names the version, what to pass and what to remove.

## W5 — Papers

### 5.1 — Docs and changelogs
- `29-chassis.md`: the Search row becomes panel, results, scope and ⌘K, with who has which, and a picture of each from the fixture.
- A new system doc for search: the data an app passes, the address, and the table of extreme cases.
- The inventory rows for `Dropdown`, `MultiSelect`, `HomeRail`, `SearchPopover` and `CatalogSearch`, the READMEs and the changelogs.
- Versions: kol-theme 0.288.0, kol-component 0.450.0, kol-workshop 0.59.0 and kol-folio 0.10.0 are not published yet and carry this; every other package it changes goes up one.
- **Acceptance:** an app can be wired from the system doc alone, proved by wiring chess from it.

## W6 — A space for every app and feature (after W4)

What is there (read 2026-12-15): the Chassis has its page, and dashboards and chess have a page on their parts. `03-components/families/` lists the Dashboard, Workbox and Reader parts. No page says what the library, reader, writer, Resume, Print or Workbox is; Folio has only its README.

### 6.1 — The section and its one page shape (P7)
- New section `docs/documentation/09-apps/`, a folder per app, a page per feature, and an INDEX that lists them all. `docs/documentation/INDEX.md` and the Chassis link to it.
- Every page has the same parts: what it is for, a picture, its address, its Chassis regions, what the host passes, its parts, its keys, its search (types, filters, sorts, scope), its phone, and its empty and failed states.
- A page links to the parts' own pages and never repeats them. The Chassis keeps the frame's rules; a feature's page only says what it puts in each region.
- The shape is written into `.kol/docs-framework/02-archetypes.md`, so the next feature gets the same page.
- **Acceptance:** the INDEX has one row per page; every page has every part, or says "none".

### 6.2 — The pages (P7)
- **Folio:** library, landing, reader, writer, Resume, Print, Workbox, settings, and the host's own pages (Dashboard and Records as the worked examples).
- **chess:** one page per screen in its switcher, from `docs/operations/07-apps-tier/12-chess-sitemap.md`.
- **Dashboard:** one page on building a dashboard, over `09-dashboards-system.md`; metric is its example.
- **media and tools:** one page each.
- **Acceptance:** every place in Folio's and chess's switchers has a page, counted by a script from the code; every picture is from the running app.

### 6.3 — What lives in another repo (P7)
- The INDEX has a row for each, with the page's path there: fxr's own docs (Home, the editor, Write and the rest), record and metric in kol-website, Resume's and Print's drawing in kol-branding.
- A missing page there becomes a note to that repo, never a copy here.
- **Acceptance:** every path in those rows exists.

### 6.4 — It stays true
- `29-chassis.md` § Building one and the apps tier's rules gain one line: a new app or feature is not done until its page is in the INDEX.
- The script from 6.2 joins `pnpm validate`, so a place in a switcher with no page fails it.
- **Acceptance:** removing one row makes `pnpm validate` fail and name the page.
