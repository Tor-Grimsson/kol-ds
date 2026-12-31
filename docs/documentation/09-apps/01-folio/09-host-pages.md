---
title: Host pages
type: reference
status: active
created: 2026-12-15
updated: 2026-12-31
description: The pages an app adds to Folio
sources:
  - packages/folio/src/FolioPhone.jsx
  - packages/folio/src/features.js
  - packages/folio/src/FolioRoutes.jsx
  - packages/folio/src/Shell.jsx
  - apps/folio/src/fixture/pages.jsx
  - apps/folio/src/docs/Docs.jsx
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
  - "[[11-media-place|Media]]"
  - "[[../../10-products/03-media/04-three-forms|Media, three forms]]"
  - "[[../../10-products/08-docs/01-overview|Docs overview]]"
---

# Host pages

The pages an app adds to Folio: Dashboard and Docs are the worked examples, in `apps/folio`.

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

`pages`: `{ id, icon, label, path, element, children }`, or the id of a place or a shelf. Dashboard is one element and no children. `'resume'` and `'brand'` are ids: a place, and a shelf. `'media'` is one too, when the host passes [[11-media-place|`media`]]. A page with its own routes gives one child per page. `apps/folio/src/fixture/pages.jsx` is the list to copy.

`frame: false` is for a page that draws its own rails and top bar: it stands beside the switcher with nothing of Folio's round it. Docs is at `/docs/corpus`, `/docs/reader` and `/docs/search`. It is a page of Docs ([[../../10-products/08-docs/01-overview|Docs overview]]), its files in `apps/folio/src/docs/`.

A page reaches Folio's shell with `useShell()`, from `@kolkrabbi/kol-folio`:

| Field | What it does |
|---|---|
| `menus` | A ref: the menus the page adds to the main menu. `menus.current` is `[{ label, groups }]` |
| `openKeys()` | Opens or closes the shortcuts list |
| `openSettings()` | Opens the Settings window |
| `openSearch()` | Opens the search |

`groups` is `[{ title, rows }]`, `title` optional. A row is `{ label, run, icon, shortcut, check, disabled, submenu }`, `submenu` more groups. Set it in an effect and put `[]` back when the page leaves:

```jsx
import { useShell } from '@kolkrabbi/kol-folio'

const { menus } = useShell()
useEffect(() => {
  menus.current = [{ label: 'Recap', groups: [{ rows: [{ label: 'New week', run: newWeek }] }] }]
  return () => { menus.current = [] }
})
```

A page that has its own search or shortcuts list answers Folio's event on the window and cancels it. Folio's own then stays closed:

| Event | Sent before | From |
|---|---|---|
| `kol:show-search` | the search opens | `openSearch`, ⌘K and the main menu's Search |
| `kol:show-shortcuts` | the shortcuts list opens or closes | `openKeys`, `S` and the main menu's Shortcuts |

```jsx
useEffect(() => {
  const own = (e) => { e.preventDefault(); openMySearch() }
  addEventListener('kol:show-search', own)
  return () => removeEventListener('kol:show-search', own)
}, [])
```

## Parts

Whatever the page draws. For a Dashboard see [[../03-dashboard/01-building-one|Building one]]. Docs draws `DocsArticle` and `MarkdownBody`.

## Keys

⌘K search, `S` shortcuts, ⌘, settings, `\` hides the switcher, Esc closes.

## Search

None of its own. ⌘K searches the library from here, as on every Folio screen, unless the page cancels `kol:show-search`.

## Mobile

The page stands under its place's name as the large title, with the pages under that place as one row of pills. It brings no title of its own there, and keeps the side margin (`--kol-phone-margin`) itself. A page with `frame: false` has the screen to itself and draws its own phone page, as `DocsArticle` with `phone` does.

## States

The page's own. A page with no `element` opens its first child.
