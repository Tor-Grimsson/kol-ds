---
title: Embeds
type: reference
status: active
created: 2026-12-09
updated: 2026-12-09
description: How to put an image in a markdown doc or a Folio document, the four embed forms, how a name is found, and where the files live.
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
| none | Nothing found | The embed stays as written, so a missing file shows |

In dev the private files come through record's dev server; in a build they come from the bucket through the sign-in.

## Where the files live

| Now | Later |
|---|---|
| Next to the doc, in `_assets/<section>/` (e.g. `docs/brand/_assets/logos/`), linked by file name | In a bucket; the wikilinks stay as written and resolve through the lookup above |

Keep file names unique across a folder's `_assets/`: an embed carries the name only.

## Source

kol-folio `src/Media.jsx` (`@kolkrabbi/kol-folio`), the one writer for record and kol-fxr.
