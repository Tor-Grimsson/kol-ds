# Plan — Figma: img-* pages, the best view of each app as a picture

**Raised:** 2026-12-09, him: "my idea … look at img-* pages. those pages will structure the optimal screens from each view. dont aim from whats already in the other pages, rather pick the best view that represents xyz. and I think also docs? or?" Earlier, same day (handoff 13:15): "we will make pages for everything but using screenshots, so we can map out what is needed. that way it can be done quickly and we can view what exist".
**Status:** BUILT — 2026-12-09, on his "go" for the whole plan (3.1's layout built without a separate ruling). 13 pages, 102 screens: library img-media, img-folio, img-workshop, img-docs; kol-fxr img-home, img-editor, img-labs, img-monitor, img-write, img-type, img-phone, and the new 08 Deck › img-deck, 09 Docs › img-docs. Renders `_local/trash/_media/screenshots/001-before-888/095` to `107`. Open: his look at the renders; kol-folio 0.3.3 waits on his publish.
**Shape:** W › phase › list.
**Laws carried:** KOL Figma LAW and PAGE-SETUP (`~/.claude/skills/kol-figma/`), read before the first write; nothing deleted, out goes to `_stash` (retired) or `_trash` (drafts); one Figma worker at a time; he sees a picture before anything is called done; the existing Media, Folio and Workshop pages are not the source and are not touched. Library: `❖ library--kol-ds-ui` `n48kE2bJtrFjl7wxst30xH`, section UI Views.
**How a phase closes:** measurable acceptance line first, then a render of the Figma page in `_local/screenshots/` that he looks at.

## W1 — The picks

### 1.1 — One best view per thing an app is for — TALK
- Picked from the live apps, not from the Figma pages. Each pick is the one screen that shows what that view is for, in its fullest honest state (real content, nothing empty).
- Media: the explorer in columns with a file picked; the grid; Quick Look on an image; the search window; the settings window.
- Folio: the library grid; a book open in the reader; the writer in Split; the search window.
- Workshop: home; a component page with its preview; the Group by page; the search window.
- Docs: a doc page on `ReaderPage` (the docs set kol-fxr, folio and the showcase all read in), from the showcase, on `img-docs`.
- Each pick in Default and Kolbox at 1440×900, and its phone at 390×844 in both (his phones ruling, figma-media-folio-workshop 1.2). A view the phone cannot reach is left out and named.
- Acceptance: he says yes to the list; it is written here with each pick's route and state.
- **Ruled 2026-12-09, his "go" on the whole plan.** Captured: media `#img/01-shoots/reykjavik/` tt-02.jpg picked (m1), Grid (m2, no phone), Space on tt-02 (m3), the search window typing "tt" (m4), Display settings (m5); folio `/` (f1), `/vault/projects/03-kol-kitchen` (f2), `/edit/vault/projects/03-kol-kitchen` in Split (f3), Search typing "kitchen" (f4); showcase `/` (w1), `/components/button` (w2), `/components/group-by` (w3), ⌘K typing "button" (w4), `/documentation/02-color` (d1).

## W2 — Capture

### 2.1 — Screenshots from the live apps
- Private headless Chrome (`playwright` from kol-ds-ui's node_modules, `channel: 'chrome'`) at 2x, against the apps he has running or their live URLs; no server started for him.
- One PNG per pick, skin and size: `_local/retired/412-figma-work/199-img-pages/<app>/<view>--<skin>--<width>.png`.
- Acceptance: the file count equals picks × 2 skins × 2 sizes, less the named phone gaps; every PNG is its full width (2880 or 780 px).
- **✅ 2026-12-09:** media 18, folio 16, workshop 16, docs 4, fxr 48. Found on the way: kol-folio 0.3.2's writer threw `Button is not defined` (`packages/folio/src/EditorChrome.jsx` had no import); fixed, bumped to 0.3.3.

## W3 — The img-* pages

### 3.1 — One page laid out first, shown — TALK
- `img-media` built first: one section per view, the view's four pictures in a row (Default desktop, Kolbox desktop, Default phone, Kolbox phone), each a frame at 1x size with the PNG as its image fill and the route as its label.
- A render of the page goes to `_local/screenshots/`; he rules the layout before the other three are built.
- Acceptance: his yes on the layout.

### 3.2 — img-folio, img-workshop, img-docs
- Same layout as ruled in 3.1; `img-docs` exists (he made it 2026-12-09, under UI Views › Docs).
- Acceptance: each page holds exactly its picks from 1.1, 0 overlaps, one render per page in `_local/screenshots/`.

## W4 — kol-fxr, the same system

Raised 2026-12-09, him: "then also we do the same in fxr - same system. -img pages for the views … plus whatever else happened last session?" File: `◇ kol-fxr--fxr` `uaSKxmR49yOgWg9c3fTwpi`, section Screens (01 Home and Library to 07 Phone). Same layout as ruled in 3.1, same capture as 2.1, pictures in `_local/trash/_media/199-img-pages/fxr/`.

### 4.1 — fxr's picks — TALK
- One `img-*` page under each Screens page, as the library's: `img-home`, `img-editor`, `img-labs`, `img-monitor`, `img-write`, `img-type`, `img-phone`.
- Home and Library: Home with recent files; the Library grid. Editor: a file open with the layers rail and a panel open; the settings window (fxr's since 2026-12-09, KOL's `HubSettingsRail frame="window"`); the search window. Labs, Morph, Randomiser: one each with an effect running. Monitor: the rack. Write: the writer with a document. Type and Tuner: one each.
- New since the Screens pages were made, each its own page and row: Deck (`/deck`, `img-deck`) and Docs (`/docs`, fxr's docs on `ReaderPage` since 2026-12-09, `img-docs`). Media is KOL's own explorer, already on the library's `img-media`; not repeated here.
- Phones only where fxr has one (`PHONE_SPACES`: home, editor, labs, morph, randomiser, write, settings); the rest draw the gate card, shown once on `img-phone` with the phone landing and phone settings.
- Acceptance: his yes on the list, each pick written here with its route and state.
- **Captured 2026-12-09:** `#/home` (x01), `#/library` (x02), Poster draft open with its Tagline layer picked (x03; phone through the Home card), Settings (x04; phone `#/settings`), Search typing "study" (x05; phone the card's search), `#/labs` `#/morph` `#/randomiser` (x06 to x08), `#/monitor` (x09, its phone the desktop-only card), `#/write` with two typed lines (x10, fxr has no documents), `#/type` `#/tune` `#/deck` (x11 to x13, no phone), `/docs` (x14). 48 PNGs.

### 4.2 — Capture and build the fxr pages
- Captured from fxr's dev server he runs; built after the library's img-media layout is ruled (3.1).
- Acceptance: each page holds exactly its picks from 4.1, 0 overlaps, one render per page in `_local/screenshots/`.
