---
title: Writer
type: reference
status: active
created: 2026-12-15
updated: 2026-12-15
description: Writing and editing a document
sources:
  - packages/folio/src/FolioWrite.jsx
  - packages/folio/src/Writer.jsx
tags:
  - domain/compositions
  - domain/app-shell
  - domain/markdown
related:
  - "[[INDEX|Folio]]"
  - "[[../../04-compositions/29-chassis|Chassis]]"
  - "[[01-library|Library]]"
  - "[[02-landing|Landing]]"
  - "[[03-reader|Reader]]"
---

# Writer

Writing and editing a document: rich text, markdown, plain text or code.

![[../_assets/folio/writer.png]]

## Address

`/new` and `/edit/<collection>/<id>`. An unsaved document keeps its draft id, `?d=`.

## Regions

The frame's own rules are on [[../../04-compositions/29-chassis|Chassis]].

| Region | Here it holds |
|---|---|
| Switcher | its mark opens the main menu, which also holds File, Edit, Insert, Format, View, Tools and Help |
| Left rail | the file name with its File menu, then the shelf as a list |
| Canvas | the page, its tool row above and the footer below |
| Right rail | Export, Text and Code, then the document and the page |

## Host

`client.save`, `create`, `convert`, `meta`, `upload` and `assetUrl` (`packages/folio/src/client.js`). It works in a dev build only.

## Parts

`Menu`, `RailHeader`, `LabeledControlSection`, CodeMirror for markdown and code.

## Keys

⌘S saves, ⌘B ⌘I ⌘K format, `[` and `]` hide the rails. With the text in focus every single key takes ⌥. `S` or ⌥S lists them all.

## Search

None of its own. ⌘K searches the library from here, as on every Folio screen.

## Phone

One column. The file name's menu holds every menu.

## States

In a build: "Writing lives on the dev machine" and nothing to press. A failed save says so beside the file name, with its reason, and the text stays.
