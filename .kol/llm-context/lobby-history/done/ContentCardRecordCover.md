---
component: ContentCard
source: kol-fxr/src/editor/ui/FileCard.jsx
staged: 2026-12-09
status: draft
deps: [ContentCard]
---

# ContentCardRecordCover

`ContentCard` record card: an SVG cover, cover fit, the kind's tile, foot actions on coarse pointers only, `fileAgo` in the index. From kol-fxr ticket ForksBackToKol (plan-2026-12-08-ds-owns-the-ui 1.4): fxr's copy of `ContentCard` goes back to KOL's, and this is what KOL's lacks. Read on kol-component 0.416.0, kol-shell 0.144.0, kol-theme 0.265.0.

## KOL today
The record card (`molecules/ContentCard.jsx:641-693`) draws only `file.thumb` (`:660`) with `object-contain`; the foot's glyph is `IconGlyph file.icon ?? 'file'` (`:674`); the cog and bin show on every pointer (`:684`). `fileAgo` (`:633`) is reachable only by the deep path, not from the index.

## fxr's copy
fxr's copy: (1) turns `file.coverSvg` into the cover (`src/editor/ui/FileCard.jsx:31`); Home sets it from its live covers (`src/editor/pages/Home.jsx:187`), so on KOL's card Home's covers are blank. (2) Fits the cover with `object-cover`, centred (`:44`), his ruling recorded at `:8`. (3) Draws the kind's tile in the foot, `IconFrame` of `kindTile(file.kind)` (`:60`), for Home and the Library. (4) Shows the cog and bin on coarse pointers only (`:70`, `pointer-fine:hidden`); on KOL's card every desktop card gains both. (5) Exports `ago` (`:20`), used by FolderCard and the table rows; KOL's `fileAgo` in the index would replace it. Also differs, a look and **his call**: the star is a ground-less `IconToggle xs` hidden with `invisible` in fxr (`:56`), a pressed `Button size-6` shown on the selected card in KOL. After this lands fxr moves Home to ContentCard's `onSelect` and `selected` (ticket FolioHomeFromKol's third ask).

## Done when
On Home with KOL's card: the covers draw from `coverSvg`, filling the 16:9 cover; the foot shows the kind's tile; at a fine pointer no cog or bin; `fileAgo` imports from `@kolkrabbi/kol-component`.

## Return
fxr imports `ContentCard` from KOL at that version and retires `src/editor/ui/FileCard.jsx` to `_local/retired/`; ForksBackToKol in fxr closes when all eleven have returned.


## ✅ RESOLUTION — 2026-12-09 · kol-component 0.418.0

`file.coverSvg`, `fit="cover"`, `file.icon` as a node, the cog and bin on a coarse pointer only when `onMenu` is given, `fileAgo` and `fileDay` in the index. fxr: the cover fills 301 by 169, the foot leads with the kind's tile, Home selects through `onSelect` and `selected`.

**Remainder here:** his call: the star's look, a pressed Button here against a ground-less IconToggle in fxr
