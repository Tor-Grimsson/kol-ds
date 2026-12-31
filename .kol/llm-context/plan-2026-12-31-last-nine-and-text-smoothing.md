# Plan: the last nine from fxr, text smoothing, and phrm's five

**Raised:** 2026-12-31, his word. Points verbatim: "leave figma, open uilast nine"; "wrap it and then i asked 'does anti alias on text need to be set in every repo? because text seems bolder' in v1dr, they said Yes, each repo sets it: KOL's theme doesn't, so v1dr drew bolder. we need to maintain who has and hasnt". The nine asks are in `lobby/inbox/OwnUiLastNine.md`.
**Status:** built and published 2026-12-31: kol-component 0.491.0, kol-shell 0.198.0. Open: 2.1, his ruling, and the bulletin he asked about.
**Shape:** W › phase › list.
**Laws carried:** ARCHITECTURE §8 (one component set, a theme is values only), §10 (the DS owns the UI), §11 (gates and wide checks last, on his yes), §12 (fxr is the origin). Sizes: `docs/documentation/01-foundations/09-sizes.md`. Type: `docs/documentation/01-foundations/03-typography.md`.
**How a phase closes:** on its measurable acceptance line. The browser look and the gates happen once, when the plan closes, by the size in CLAUDE.md § Checks; motion on a recording.

## W1: The last nine

Checked against the code today: none of the five builds below is in a package yet.

### 1.1: A rail section sets its rows' side space (ask 1): ✅ built 2026-12-31

- `LeftRail variant="editor"` gives Pages rows 8 at each side and Layers rows 0, as fxr's two rules do in `kol-fxr/src/editor/kolbox.css` 91 and 93.
- The value is a theme variable, so no rule names a section from an app.
- Acceptance: in a 240 rail a Pages row measures 224 wide and a Layers row 240, with fxr's two rules taken out.

### 1.2: A name beside an overlay mark and a guide line (asks 6 and 7): ✅ built 2026-12-31

- One cause: `OverlayTag` draws the name and is private (`packages/component/src/utilities/OverlayMark.jsx` 65, not in `index.js`).
- `OverlayTag` is exported, `OverlayMark` takes `label`, and `ConstructionFrameLine` takes `label` at its end in the line's colour.
- Acceptance: `OverlayTag` is in `packages/component/src/index.js`; `OverlayMark label` draws one text 12 right and 10 over the handle, 11 px high at scale 0.5 and at scale 2.

### 1.3: `CanvasFrame`'s fill shows past its picture (ask 4): ✅ built 2026-12-31

- Find why a canvas ends a part of a pixel short of its frame, in `packages/component/src/organisms/Canvas.jsx` 86, before any fix.
- The frame then holds its fill inside what it draws, so fxr drops its `clip-path` in `Stage.jsx` 238 and `Randomiser.jsx` 201.
- Acceptance: at a frame 300.5 wide, the picture's last column and the column after it hold 0 pixels of the frame's fill colour.

### 1.4: A value card at a point (ask 5): ✅ built 2026-12-31

- A new part in kol-component: `at { x, y }`, `rows [[label, value]]`, 12 corners, 14 text, drawn above the point.
- Its name is his to give; the working name is `PointReadout`.
- Acceptance: with `at.x` 10 from the screen's right edge, the card's right edge is at or inside the screen's width; with `at.y` 10 from the top, its top is 0 or more.

### 1.5: `RailTweaks` without its dividing line (ask 9): ✅ built 2026-12-31

- `RailTweaks line={false}` passes to its sections, as `LabeledControlSection line` does (`SettingsPanel.jsx` 207).
- Acceptance: with `line={false}`, 0 of its `.kol-section--rail` sections draw a `::before`.

## W2: Text smoothing

Measured today over `~/dev/projects`: kol-theme sets no smoothing at the root. Of 30 apps on the theme, 3 set it on `body`: kol-fxr, kol-v1dr and this repo's showcase. kol-branding's brand app and kol-hq's social app set it in one file each, not at the root. The other 25 set nothing. kol-phrm, kol-sp3d and kol-mirror are not in that folder and were not read.

| Has it at the root | Has it in part | Has none |
|---|---|---|
| kol-fxr, kol-v1dr, kol-ds-ui showcase | kol-branding brand, kol-hq social | kol-atlas website and workspace; kol-branding lab, site and workspace; kol-chess; kol-ds-ui docs, folio, layouts, media, media-fixture, metric, pulse and vcap; kol-foundry typelab; kol-hq recap, docs-hq and folio-hq; kol-monitor; kol-website cli, foundry, media, metric, record and web |

### 2.1: kol-theme sets it once: ruled yes 2026-12-31 ("yes every app uses antialiasing I think"), ✅ built and published 2026-12-31 as kol-theme 0.323.0; the bulletin carries it and the Rot Mono files

- One rule at the theme's root sets `-webkit-font-smoothing: antialiased` and `-moz-osx-font-smoothing: grayscale`. Every app on the theme then draws the same weight, and no list of who has it is needed past one release.
- It changes the look of 25 apps on a Mac: their text gets thinner. That is his ruling.
- Acceptance: in an app with no class of its own, `getComputedStyle(document.body).webkitFontSmoothing` reads `antialiased`.

### 2.2: The list of who has it: ✅ built 2026-12-31

- The table above goes into `docs/documentation/01-foundations/03-typography.md` with the rule a new app follows, and the three unread repos are read and added.
- If 2.1 is ruled yes, the list becomes who has taken that kol-theme release, and each app's own class comes out.
- Acceptance: the table's row count equals the count of apps whose `package.json` lists `@kolkrabbi/kol-theme`.

## W3: Media place and Home rail, from kol-phrm

Added on his word, "ok include". The asks are in `lobby/inbox/MediaPlaceAndHomeRailFromPhrm.md`. His rule in it, for every app: "we never want a single click to do anything, we would use context menus and click to focus/highlight and another click or double click to open". Checked against the code today: none of the five is built.

### 3.1: A right click in Media highlights its file (ask 1): ✅ built 2026-12-31

- The file rows open the menu without selecting (`packages/component/src/organisms/MediaLibraryPages.jsx` 1809 and 1865); the tile row at 815 selects first.
- A right click on a file that is not selected selects it, then opens the menu.
- Acceptance: after a right click on file B while A is selected, the selection holds B alone and the menu's targets are B.

### 3.2: The Insert row (asks 2 and 3): ✅ built 2026-12-31

- `MediaFeature` and `MediaLibrary` take `insertLabel` (default `Insert`) and `insertIcon` (default `plus`).
- The row at `MediaLibraryPages.jsx` 2170 calls a `close` that is not in reach, so the browser's `window.close` runs; it closes the menu instead.
- Acceptance: with `insertLabel="Develop"` the row reads Develop; a click on it calls `onInsert` once and `window.close` 0 times.

### 3.3: Home's grid with thousands of cards (ask 4): ✅ built 2026-12-31

- A card that did not change is not drawn again on a click, and only the cards near the screen are drawn.
- Measure first on 5,000 cards, as kol-phrm did: 32 ms a frame today.
- Acceptance: with 5,000 cards a draw while scrolling takes under 16 ms, and a click on one card draws 2 cards at most.

### 3.4: A rail row's count gives way to its button (ask 5): ✅ built 2026-12-31

- In `HomeRail` a row with `count` and `action` hides the number while the button shows, on hover and on focus.
- Acceptance: on hover the count is hidden and the button shows; at rest the count shows and the button is hidden.

## Waiting

- kol-fxr swaps three itself, no build here: the start picker rows to `OptionRow as="button" icon trailing` (ask 2), the glyph buttons to `ButtonGroup`'s own 8 (ask 3), the logo board's `title` to `Tooltip asChild label` (ask 8).
- His ruling if 4 is wanted between glyph buttons: then `ButtonGroup` takes a `gap`.
- Five of the nine have no picture; fxr could not reach them on screen.
- His, 2026-12-31: "we need also either ticket every repo we have or make bulletin in init about setting font to anti alias, and to take tg-rot mono update ?". The bulletin is the one: one entry reaches every repo at init. It waits on 2.1, because the entry reads "bump kol-theme" if the theme sets it and "set it on your body" if not. The Rot Mono entry: copy the 2026-12-30 `TGRotMonoVF.woff2` and `TGRotMonoItalicVF.woff2` from kol-foundry's web export.
