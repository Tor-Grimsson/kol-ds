---
title: DocsRail
description: The left rail
---

## Props

| Prop | Use |
|---|---|
| `sections` | `[{ label, groups: [{ slug, title, icon, pages: [{ href, title, description, isIndex }] }] }]` |
| `current` | The open page's `href` |
| `linkComponent` | A router's Link |
| `onPick` | A page row was pressed. Pass the Overlay's close |
| `filterRef` | A ref given `{ focus() }`, which opens find, for a host with its own search |
| `commandKey` | ⌘K opens find too, on by default. `false` in an app whose ⌘K is its own |

## Find

The search icon in the rail's head opens find in the place of the sections, as ⌘F, `/` and ⌘K do. Enter goes to the lit page; Escape puts the sections back.

## Groups

A group is open when it holds the open page. The open page's row is scrolled into view when the page changes and when the Overlay opens. Under 1024 the host draws the key that opens the rail and passes `leftOpen` and `onLeftClose` to [[reader-page|ReaderPage]].
