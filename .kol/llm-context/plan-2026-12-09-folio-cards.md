# Plan — Folio: home, settings, rail, reader

**Raised:** 2026-12-09, his review of folio's home (localhost:5217). Points verbatim below each phase.
**Status:** W1 to W5 built 2026-12-09, not published. 2.1's paper rows struck 2026-12-28 (plan-2026-12-27-next-chess-move-side-rail-folders W7: no control, no user; his to overturn). Left: W6.
**Build order:** W1, W3, W4 (built) → W5, the reader first (his review of it then rules 2.1's paper rows) → 2.1 → W6.
**Shape:** W › phase › list.
**Laws carried:** the DS owns the UI (ARCHITECTURE §10): the card change lands in ContentCard's record card, folio only passes props. Never touch copy. Folio is `workspace:*`, so nothing here waits on a publish; kol-fxr's `src/writer` is a copy of folio's writer and changes only by ticket.
**How a phase closes:** measurable acceptance line first, gates green, then Playwright against his own words.

## W1 — The book card

### 1.1 — The foot overlays the book, it does not add to it — ✅ built 2026-12-09 (122 cards at 1.4, 0 off; foot 59 on the card's bottom edge inside the border)
His point: *"book card is too big, text part should just overlay the ratio not add to it"*.
Cause: the record card stacks the 59px foot under a cover that already has the book's ratio, so the card is the book plus the foot.

- With `ratio` set, the card itself is the ratio frame: the cover fills it and the foot sits over its bottom edge.
- The foot keeps its 59 height, its glyph, name and meta line; the star, ring and select states stay as built.
- The 59px foot then hides the jacket's own bottom line (its call number and chapter count, at 262 of 282) and the lowest art; the foot repeats both, so nothing is lost. Decided 2026-12-09 (his "just make a decision"): solid.
- Acceptance: card height ÷ width = 281.862 ÷ 201.33 (±1px) on every home card; foot bottom = card bottom; a card without `ratio` measures as before (16:9 cover + 59 foot).

### 1.2 — A selection and a star lead somewhere — ✅ built 2026-12-09 (Escape and an empty click leave 0 selected; left and right arrows walk the pick, up and down not built; Starred lists 1 of 1)
Found in scrutiny (built 2026-12-09 without them): a picked card never unpicks, nothing acts on it, and a starred book appears nowhere.

- Escape and a click on the empty grid clear the pick; arrow keys move it; Enter opens (the card's own key).
- Starred books: a "Starred" place in the rail under Continue reading, as Figma's. Decided 2026-12-09: built.
- Acceptance: Escape leaves 0 `[data-selected]`; the Starred place lists exactly the ids in `settings.starred` and its count matches.

## W2 — Folio's settings window

### 2.1 — The window carries every folio setting — ✅ built 2026-12-09, paper rows struck 2026-12-28
His point: *"are these the entire settings of folio? that cant possible be correct?"*
Cause: 2.3 of ds-owns-the-ui moved only the old popover's rows (Text size, Typeface, Theme), and the popover showed the first two only inside a document. Folio keeps more in its settings store; some have no control anywhere since the 2026-12-06 move into Kolbox.

- Display, everywhere: Mode, Style, Text size, Typeface (not only while reading).
- Paper: palette, accent, light and dark paper (`palette`, `accent`, `kolLight`, `kolDark`) — struck 2026-12-28, was TALK (2026-12-09: *"I didnt get past home"*).
- Editor: canvas, file tree, rail, code zoom, minimap (`canvas`, `editorTree`, `editorRail`, `codeZoom`, `codeMap`), the same values the editor's menus set.
- Library: grid or list, sort (`libraryView`, `librarySort`).
- Tabs: Shortcuts from folio's key list, About from the app's name and links, as media's window has.
- Scrutiny: `DEFAULTS` holds only 11 keys; `libraryView`, `librarySort`, `libraryDir`, `codeZoom`, `codeMap`, `editorPair` live in the store with their defaults written at each read. They move into `DEFAULTS` first, so Reset and the rows read one list.
- Reset was a dead key in folio and never reset Style; fixed 2026-12-09 (kol-shell `resetStyle`, folio's `onReset`), measured: light, 22, Default → dark, 16, Kolbox.
- **Measured:** Display (Mode, Style, Text size, Typeface), Library (View, Sort by, Order), Editor (File tree, Rail, Minimap, Code zoom), a Shortcuts tab from folio's key list; 480 by 656. Nine rows changed and read back from the store; Reset returned all ten keys to DEFAULTS; 0 console errors. Not built: an About tab (folio has no about text and none was written for it; media's window has none either), a row for `canvas` (no code reads the key) and for `editorPair` (which document is paired, not a preference).
- Acceptance: every key in `settings.js` DEFAULTS (after the move) except `reading`, `openDocs`, `starred` and the four paper keys has one row; changing a row changes the store (read back); Reset returns every row to DEFAULTS; the window has Settings, Shortcuts and About tabs; 0 console errors.

## W3 — Folio's rail

### 3.1 — The search field's icon is the rail's size — ✅ built 2026-12-09 (search 18, row glyph 18)
His point: *"the search icon here is way too big"*.
Cause: folio overrides the field's icon to 24 (`apps/folio/src/folio/Browser.jsx:101`, `[--kol-input-icon:24px]`, with its own radius beside it); the KOL `md` field draws 18 and the rail's rows draw theirs.

- Drop folio's two overrides so the field is KOL's `preset="rail"` field as given; if KOL's rail field differs from the rail rows' icon, fix it in kol-theme, not in folio.
- Acceptance: the search glyph's width = a NavRow glyph's width in the same rail (±0.5px), both skins; folio's search Input carries no `--kol-input-*` override.

### 3.2 — One hover for every control in the rail head — ✅ built 2026-12-09
His point: *"hover vs hover, WHY isnt this the same fucking treatment?!"* (the Folio menu trigger, then the theme toggle beside it).
Cause, measured (the first guess, two hover tokens, was wrong): the fill and the corner are already equal in both skins and both modes (Kolbox dark: white 6%, 5px on both). The SIZE differs: the trigger is `lg` (32 high in Kolbox, 40 in Default), the toggle was `md` (24, 32), so one hover box was a third shorter.

- The toggle is `size="lg"`, the trigger's step. Folio's own line; nothing in KOL was wrong.
- Acceptance: trigger and toggle hover fill, radius and height equal in Default and Kolbox, light and dark (measured below).

### 3.3 — The rail's back row wears a chevron, not a long arrow — ✅ built 2026-12-09
His point: *"weird back icon?"* (the "← Work" row at the top of a book's rail).
Cause: folio's back row is a NavRow with `arrow-left` (`FolioDocument.jsx:163`), a full-width arrow beside the rail's outline glyphs; the back verb in Figma's browser (and KOL's breadcrumbs) is a chevron.

- The back row's glyph is `chevron-left`, same size and ink as the rail's row glyphs. His yes, 2026-12-09.
- Acceptance: the glyph is `chevron-left`, its box equals a NavRow glyph's box (±0.5px).

## W4 — The library's toolbar

### 4.1 — The sort menu is Figma's: Sort by, then Order — ✅ built 2026-12-09 (rows 24, titles and labels at 32, check column at 12, rule 7 above and below: Figma's; title ink stays KOL's body role, 64% against Figma's 70%)
His point: *"you see this check menu cant our be the same?"* (Figma's sort menu beside folio's Most recent).
Cause: folio's sort is a plain one-list Dropdown (`FolioShelf.jsx`, `SORTS`); the order (`libraryDir`) only turns by clicking a list column head, so the grid has no way to set it.

- One menu, two titled sections split by a line: Sort by (Most recent, Title, Call number, Shelf) and Order (the two directions), a check on the picked row of each.
- The menu is KOL's `Menu`, which already draws titled groups (`groups: [{ title, rows }]`, Menu.jsx:100) and a check per row; `Dropdown` does not take a heading (Dropdown.jsx:86). So the sort control becomes a MenuTrigger on Menu, or Dropdown passes `title` through: decided at build by which is the smaller change in kol-component.
- The Order words are Figma's, read from its menu in Chrome for each sort (his 2026-12-09: "there is already a reference in figma").
- Acceptance: measured against Figma's sort menu in the browser (row height, section title ink and size, divider, check position, ±1px); picking an Order row changes `libraryDir` and the grid's order (read back); both skins.

### 4.2 — The list's rows sit on the page's edges, as Figma's — ✅ built 2026-12-09 (count, Name head, jacket and card edge all at 274; last cell and toggle at 1366; the row's hover runs 12 past the text on both sides)
His point: *"rows, look at padding left and right vs. figma"* (folio's list view beside Figma's file list).
Cause: folio's Table carries its own inset (`FolioShelf.jsx`, `className="pl-2 pr-8"`), so the Name column starts about 12px from the rail while the title and the count line start 32px in, and the row's hover runs past the toolbar's right edge. In Figma the Name column, the title and the toolbar share one left edge, and rows end where the toolbar ends.

- The Table takes the page's inset from KOL (the browser page's padding), not a folio class: the Name column's text lines up with "All books" and the count line; the last column and the row hover end on the toolbar's right edge.
- Acceptance: Name text left = count line left (±1px); row (and hover) right = view toggle right (±1px); measured against Figma's list in the browser, both skins.

## W5 — The reader

His ruling 2026-12-09: article, site, research, the showcase and folio are the rich-text styles KOL has made; folio is one of them. Scrutiny found the set is already whole in KOL and folio stands outside it:

- `kol-theme/kol-markdown.css`: the five type sets, `data-markdown="article|site|research|folio|workshop"`.
- `kol-framework` `MarkdownPage`: one renderer with `variant` for all five, `folio` included (`markdownVariants.js`), on `kol-markdown`'s parser. It draws a bare fence as a CodeBlock (`MarkdownPage.jsx:227`) and media as a figure grid on the column.
- `kol-content`: the blocks (image, quote, table, video, sticky nav) and `PortableTextRenderer`, reading the same variant map.
- Outside it: folio's own react-markdown map (`FolioDocument.jsx:27-56`), the showcase's MDX map (`showcase/src/lib/mdx-components.jsx`), and kol-website's `components/content/prose/`, seven files the same length as kol-content's, with no `kol-content` in its package.json.

### 5.1 — The differences, counted (no build) — ✅ 2026-12-09
Two parsers stand behind the two renderers: folio's is GFM (react-markdown, `remark-gfm`), KOL's is `kol-markdown`'s own. A switch that drops what one parses and the other does not would break chapters silently, so the differences are counted before anything moves.

- A script runs every vault chapter through both and counts, per kind, what folio draws that KOL's does not (candidates: nested lists, task lists, strikethrough, raw HTML, autolinks, a media link in a list, indented passages, tables with alignment).
- Output: `_local/tmp/NNN-reader-differences/`, one row per kind with its count and three example chapters.
- Acceptance: every chapter parsed by both with 0 thrown errors; every difference kind has a number. The list decides 5.2's scope; a kind with 0 chapters is dropped.
- **Measured** (`_local/retired/411-fxr-forks-staged/189-reader-differences/differences.md`): 200 chapters, 0 thrown. kol-markdown loses media links (44 chapters), heading 5 (39) and 6 (12), bare urls (29), nested lists (27), blocks inside a list item (13), task items (12), hard breaks (5), raw HTML (4), strikethrough (2). It keeps fences with and without a language, tables with alignment, images, quotes.
- **Ruling (agent):** kol-markdown is the research dialect's line parser; the vault is GFM. The shared body parses with GFM and draws KOL's blocks; kol-markdown is not rebuilt into a second GFM parser.

### 5.2 — KOL ships the reader's body: GFM in, KOL's blocks out — ✅ built 2026-12-09
Cause of the gap: `MarkdownPage` is a whole page on kol-markdown's parser, which 5.1 shows cannot read the vault; folio's own map reads it but draws its own blocks.

- kol-framework gains `MarkdownBody`: `source`, `variant` (the `markdownVariants.js` key, so `data-markdown` and the root class are the same as `MarkdownPage`'s), `resolveLink`, `media` (the app's player for an audio or video link). It parses GFM and draws KOL's CodeBlock, Table, Figure and the prose set's lists and quote.
- The two defects are fixed in it, once: a fence without a language is a CodeBlock (only an unfenced, indented passage reads as text); a list item that holds only a media link draws the player on the column, no bullet.
- Headings carry ids (the rail's outline), `data-wide` breakouts stay.
- **Built:** `packages/framework/src/MarkdownBody.jsx`, exported with `mediaKind`, `figureOf`, `headingId`; showcase preview `MarkdownBody` holds every kind from 5.1. It sets `data-markdown` and no root class: `.kol-prose` on folio's root would have restyled every chapter, which nobody asked for. `MarkdownPage` 0 lines changed.
- Acceptance: one fixture string with every kind from 5.1 draws each (read back in the browser: nested list depth 2, a checked task item, a fence in an item, a player with 0 markers before it, a bare fence as CodeBlock); `MarkdownPage` untouched (0 lines changed).

### 5.3 — Folio reads through it — ✅ built 2026-12-09
His points: *"weird margins make things not align"* (Clients) and *"this cant be following any style we have set?"* (Links › Tree).

- The reader's body is KOL's, `variant="folio"`; folio's `MD` map, its fence fallback and `remark-gfm` retire to `_local/retired/`. Folio keeps what is not rich text: the head, reading position, the rail, Edit, quick look.
- Acceptance: 0 `components={` markdown maps in `apps/folio/src`; on Clients, player left = heading left (±1px), 0 list markers before a player; on Links › Tree, 1 CodeBlock and 0 inline chips in it; all 67 bare-fence chapters draw a CodeBlock; every vault chapter renders with 0 console errors; the rail's outline still jumps to each heading.
- **Measured** (all 200 vault chapters in the browser): 0 without a body, 0 page errors; 247 players that stand alone, 0 off the column and 0 with a marker; Links › Tree draws 1 CodeBlock with its Copy; lists keep their 18 indent. The only console errors are third-party PDF previews refused by their hosts (kol-kitchen's Lenovo guide and one other), there before the move. The map and `Player` are in `_local/retired/178-folio-markdown-map/`. The editor's preview keeps its own map (`PREVIEW`, the writing styleset): not part of the reader.

### 5.4 — The showcase reads through it too — ✅ closed 2026-12-09, no build
- The showcase's MDX map points at KOL's blocks (CodeBlock, Table, Figure, the quote) under `data-markdown="workshop"`; its own block markup retires. `Preview`, `Api`, `Install` stay: they are the showcase's, not rich text.
- Acceptance: full-page measure of the showcase's doc pages, 0 differences, or each difference named and ruled.
- **Found:** the showcase's map already draws KOL's parts: `CodeBlock`, kol-workshop's `DocTable` and `DocSection`, the `kol-doc-*` type roles. It is MDX (its pages hold `Preview`, `Api`, `Install`), so it cannot pass through a markdown renderer. What is left is one type set under two names: the `workshop` set in kol-markdown.css holds the same values as the `kol-doc-*` roles (body 14, 22.4, 0.56). That is on kol-markdown.css's own retirement line, not a folio phase.

## W6 — Tickets and records

### 6.1 — Tickets — ✅ filed 2026-12-09
- kol-website: `components/content/prose/` goes; it imports the blocks and `PortableTextRenderer` from `@kolkrabbi/kol-content`.
- kol-fxr: its `src/writer` copy of folio takes W3, W5 and the record card's select and star (after each lands here).
- **Filed:** ProseFromKolContent to kol-website (the seven files confirmed in `apps/web/src/components/content/prose/`, read by `StackArticle.jsx`). FolioHomeFromKol to kol-fxr, narrower than planned: `src/writer` holds folio's editor only, no shelf and no reader, so it asks for the menu check column, `Media.jsx`'s `Player` and `mediaKind`, and points the card at ForksBackToKol.

### 6.2 — Records owed from 2026-12-09's builds — ✅ 2026-12-09
- Showcase previews: `HubSettingsRail` has no `frame="window"` example; `ContentCard`'s preview has `onSelect` and `ratio` nowhere. Both get one, with the inventory rows.
- kol-shell changelog: `resetStyle`. Phase log on each closed W.
- Acceptance: `pnpm validate` clean; each new prop appears in its preview (grep).

<!-- more items from his review go below -->
