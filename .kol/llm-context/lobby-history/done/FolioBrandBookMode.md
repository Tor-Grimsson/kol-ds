---
component: Folio
source: kol-website/docs/brand/ (fixture), kol-website/docs/documentation/00-docs/03-embeds.md
staged: 2026-12-09
status: draft
deps: [Folio, Media.jsx]
---

# FolioBrandBookMode

Folio's reader gets a brand-book mode (or a markdown parser feature) that draws a brand book written as markdown: swatches, logo grids, type specimens. From kol-website plan `2026-12-09-record-into-folio` W2 2.3.

## The fixture
- kol-website's brand book is now markdown: `docs/brand/` (INDEX plus 01-about to 08-social), its 27 images in `docs/brand/_assets/<section>/` as `![[name.svg]]` wikilinks. Values sit in tables (ramps with every hex, anchors, type families and scale, logo and favicon tables), words in the body.
- A copy is in `lobby/_assets/2026-12-09-folio-brand-book/brand/`.
- Record's `/brand`, `/assets` and `/guide/brand` still draw kol-styleguide's `Brand` and `BrandGuide` over `src/brand/brand/manifest.js`; `docs/brand/` is that manifest written out (a walk finds 0 of its values missing).

## Ask
- A reader mode that draws these files: a ramp table as swatches, a logo or favicon table with its embeds as a logo grid, the type tables as specimens; plain prose as Folio reads it now.
- Ship `03-embeds.md` (below, whole) with kol-folio's own docs, as the instructions for writing images into a Folio document.

## Done when
A kol-folio release where the fixture opens in the brand-book mode with swatches, logo grid and specimens drawn, and kol-folio's docs carry the embeds page.

## Return
Record mounts its brand book from `docs/brand/` through Folio; `/brand`, `/assets` and `/guide/brand` hand off; `manifest.js` and its data retire.

## Attached: `docs/documentation/00-docs/03-embeds.md`, whole

````markdown
---
title: Embeds
type: reference
status: active
created: 2026-12-09
updated: 2026-12-09
description: How to put an image in a markdown doc or a Folio document — the four embed forms, how a name is found, and where the files live.
aliases:
  - embeds
  - wikilink-images
tags:
  - project/kol-website
  - domain/documentation
  - framework/conventions
related:
  - "[[INDEX|docs overview]]"
  - "[[02-conventions|conventions]]"
  - "[[../../brand/INDEX|Brand]]"
---

## The four forms

| Form | Example | Renders |
|---|---|---|
| Markdown image | `![The logomark](https://r2.kolkrabbi.io/brand/logomark.svg "Logomark")` | The image at that URL, the caption under it, the title on hover |
| Embed by name | `![[kolkrabbi-logomark.svg]]` | The file found by that name, no caption |
| Embed with a width | `![[kolkrabbi-logomark.svg\|300]]` | The same, drawn 300 px wide (`300x200` reads the width only) |
| Embed with a caption | `![[kolkrabbi-logomark.svg\|The logomark]]` | The same, with the caption under it |

Every image renders as a figure with its caption. An option that is all digits (or `NxN`) is a width; anything else is a caption.

## How a name is found

| Order | Where | Matched on |
|---|---|---|
| 1 | The private bucket's index (`data/records/bucket.json` in record) | The full key, then the file name |
| 2 | The first public bucket, listed live the first time a document holds an embed | The full key, then the file name |
| — | Nothing found | The embed stays as written, so a missing file shows |

In dev the private files come through record's dev server; in a build they come from the bucket through the sign-in.

## Where the files live

| Now | Later |
|---|---|
| Next to the doc, in `_assets/<section>/` (e.g. `docs/brand/_assets/logos/`), linked by file name | In a bucket; the wikilinks stay as written and resolve through the lookup above |

Keep file names unique across a folder's `_assets/`: an embed carries the name only.

## Source

kol-folio `src/Media.jsx` (`@kolkrabbi/kol-folio`), the one writer for record and kol-fxr.
````


## ✅ RESOLUTION — 2026-12-09

kol-folio **0.5.0**: a document with frontmatter `type: brand` or the tag `type/brand-book` reads in brand-book mode: ramp tables as KOL's swatch rows, runs of embeds as an asset grid, the families and scale tables as specimens, the rest as Folio's prose (`packages/folio/src/brandBook.js`, `MarkdownBrandBook.jsx`). On the fixture: 40 of 40 ramp hexes as swatches, 7 of 7 embeds in 04-logos and 20 of 20 in 07-assets in grid cells, 4 of 4 families as specimens; the 8 pages open with 0 page errors. `docs/03-embeds.md` ships with the package, whole. Also: a Print action on every document opens kol-print's PrintStudio (PDF, DOCX, MD).

**Remainder for kol-website:** the fixture's pages say `type: reference`; the tag `type/brand-book` (or `type: brand`) switches the mode. Record mounts `docs/brand/` through Folio; `/brand`, `/assets` and `/guide/brand` hand off; `manifest.js` retires.
