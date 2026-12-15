---
title: Reader
type: reference
status: active
created: 2026-12-15
updated: 2026-12-15
description: One document
sources:
  - packages/folio/src/FolioDocument.jsx
tags:
  - domain/compositions
  - domain/app-shell
  - domain/markdown
related:
  - "[[INDEX|Folio]]"
  - "[[../../04-compositions/29-chassis|Chassis]]"
  - "[[01-library|Library]]"
  - "[[02-landing|Landing]]"
  - "[[04-writer|Writer]]"
---

# Reader

One document, laid out to be read, with its chapters beside it.

![[../_assets/folio/reader.png]]

## Address

`/<collection>/<id>`. `#resume` goes back to where reading stopped.

## Regions

The frame's own rules are on [[../../04-compositions/29-chassis|Chassis]].

| Region | Here it holds |
|---|---|
| Switcher | the pages, none lit |
| Left rail | back to the shelf, the book and its chapters |
| Top bar | the path, language, Originals, Print, Edit in a dev build |
| Canvas | the document |
| Right rail | its contents, tags and related books |

## Host

`library` for the document; `client.read('signin')` and `client.assetUrl` for originals kept behind a sign in.

## Parts

`ReaderPage`, `MarkdownBody`, `CodeBlock`, `FileQuickLook`. A brand book draws with kol-styleguide.

## Keys

⌘K search, `S` shortcuts, ⌘, settings, `\` hides the switcher, Esc closes.

## Search

None of its own. A tag opens the library's results for it; ⌘K searches every text.

## Phone

The library's rail stands over the page in place of the switcher, so every page is reached from every page.

## States

No such document: one line and the way back to the library. Originals you are not signed in for: a button that signs you in. A place in the text is kept in the browser.
