---
title: The corpus
label: Corpus
icon: library
lede: What a host hands Folio, a library of texts and a client
---

## The library

Folio fetches nothing, names no bucket and knows no corpus. The app that runs it is the host, and the host hands it a library: its own reading of its texts. This app's is `src/lib`.

| In the library | What Folio does with it |
|---|---|
| `BOOKS`, `DOCS` | Every book and every document, shown by shelf or place |
| `SHELVES`, `SUBSHELVES` | The shelves in the rail, each with its count |
| `keyOf`, `findDoc` | A document's key, and the document at an address |
| `relatedOf`, `tagsOfBook` | What stands under a text, and its tags |
| `fmtDate` | A date as it is written on the page |

## The client

Every read and write goes through the client: `list`, `read`, `save`, `create`, `convert`, `meta`, `upload`, `assetUrl`, and the optional `check`. This app's is `src/fixture/client.js`, over a made-up studio's texts.

## The host

`base` is the path Folio is mounted at. `account` draws the chip at the rail's foot. `pages` puts the host's own pages inside Folio, and this page is one of them.

```block host
```

What a reader sees of it is on [[reader|Reader]], and how it is searched on [[search|Search]].
