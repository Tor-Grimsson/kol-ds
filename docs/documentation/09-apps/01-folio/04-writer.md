---
title: Writer
type: reference
status: active
created: 2026-12-15
updated: 2026-12-29
description: Writing and editing a document
sources:
  - packages/folio/src/FolioWrite.jsx
  - packages/folio/src/Writer.jsx
  - packages/folio/src/WriterPhone.jsx
  - packages/folio/src/WriterReader.jsx
  - packages/folio/src/DrawingPad.jsx
  - packages/folio/src/drawing.js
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

### Print

Print, in the tool row, the File menu and More on mobile, opens the text in [[06-print|Print]]. One up and Two up show [[../../04-compositions/34-pages-on-screen|the page]].

### Name

A press on the file's name edits it; only the chevron opens the File menu. A name you give stays: a heading in the text no longer changes it.

### Reading

Preview opens the document in Folio's reader, in the place of the canvas. Back to editing or Esc returns to the text, with its undo steps kept.

### Drawing

Drawing, in the tool row and in Insert, opens a sheet of paper over the canvas in a Text or Markdown document. Code has none.

| Part | What it does |
|---|---|
| Pen, Highlighter, Eraser | finger, mouse or Apple Pencil; the pen follows pressure where there is any |
| Colours | the ink, red, yellow, green and blue |
| Undo, Redo, Done | Done, or Esc, puts the drawing at the cursor |

A press on a drawing opens it again with its strokes. In Markdown the press is on the line in the source or on the picture in the preview.

The drawing is saved in the document as an SVG picture that holds its strokes. In Markdown the text has one line, `![Drawing][drawing-1]`, and the picture is a reference at the end of the file, which the writer does not show. The drawing has no paper of its own, and its first colour is saved as the ink: the writer and Folio's reader draw it in the page's ink, light or dark. Another tool shows it black or white by the system's mode.

## Host

`client.save`, `create`, `convert`, `meta`, `upload` and `assetUrl` (`packages/folio/src/client.js`). It works in a dev build only.

`setWriterHost` takes `remove(id)`, optional: it takes the open document away, and More on mobile then has Delete last. Without it there is no Delete.

## Parts

`Menu`, `RailHeader`, `LabeledControlSection`, CodeMirror for markdown and code.

## Keys

⌘S saves, ⌘B ⌘I ⌘K format, `[` and `]` hide the rails. With the text in focus every single key takes ⌥. `S` or ⌥S lists them all.

## Search

None of its own. ⌘K searches the library from here, as on every Folio screen.

## Mobile

The writer takes the whole screen. A saved document opens to be read; a new one opens in Edit.

| Part | Holds |
|---|---|
| Top | back, the name (a press edits it), Read or Edit, More |
| Text | the full width with a 16 margin; no ruler and no zoom |
| Row over the keyboard | Aa, the style, a picture, a drawing, undo and redo |
| Aa | bold, italic, underline, strike, highlight, link, lists, and the way back |
| More | Document, Page, Export, Share, Version history, the Insert and Format menus, Find & replace, New document, Delete |

Document, Page and Export open in the rail. Share is there when the browser can share a file. Markdown has no underline or highlight, so its Aa row has inline code instead. An upright tablet is the same, with the rail at the right.

## States

In a build: "Writing lives on the dev machine" and nothing to press. A failed save says so beside the file name, with its reason, and the text stays.
