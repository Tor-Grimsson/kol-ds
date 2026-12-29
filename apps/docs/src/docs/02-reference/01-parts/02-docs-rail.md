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
| `filterRef` | A ref given `{ focus() }`, which goes to the filter, for a host with its own search field |
| `commandKey` | ⌘K goes to the filter too, on by default. `false` in an app whose ⌘K is its own |
| `footer` | A row that stays at the rail's foot |

## Filter

The filter stands at the rail's head. It leaves the pages whose title or description holds the text, their groups open. `/` and ⌘K go to it, Enter opens the first page left, Escape clears it.

## Groups

A group is open when it holds the open page. The open page's row is scrolled into view when the page changes and when the Overlay opens. Under 1024 `DocsSite` opens the rail from the top bar's Menu button.
