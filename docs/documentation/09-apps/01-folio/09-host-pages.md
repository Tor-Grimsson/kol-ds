---
title: Host pages
type: reference
status: active
created: 2026-12-15
updated: 2026-12-15
description: The pages an app adds to Folio
sources:
  - packages/folio/src/features.js
  - apps/folio/src/fixture/pages.jsx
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

# Host pages

The pages an app adds to Folio: Dashboard and Records are the worked examples, in `apps/folio`.

![[../_assets/folio/host-pages.png]]

## Address

Each page's own `path`. A document's address wins over a page's.

## Regions

The frame's own rules are on [[../../04-compositions/29-chassis|Chassis]].

| Region | Here it holds |
|---|---|
| Switcher | a tile per page, in the order given |
| Left rail | the page's children, none when it has none |
| Top bar | the path |
| Canvas | the page's `element` |

## Host

`pages`: `{ id, icon, label, path, element, children }`, or the id of a place or a shelf. Dashboard is one element and no children. Records holds its own routes and one child per kind, so `/records/award` is a page. `apps/folio/src/fixture/pages.jsx` is the list to copy.

## Parts

Whatever the page draws. For a Dashboard see [[../03-dashboard/01-building-one|Building one]].

## Keys

⌘K search, `S` shortcuts, ⌘, settings, `\` hides the switcher, Esc closes.

## Search

None of its own. ⌘K searches the library from here, as on every Folio screen.

## Phone

The library's rail stands over the page in place of the switcher, so every page is reached from every page.

## States

The page's own. A page with no `element` opens its first child.
