---
title: Search system
type: reference
status: active
created: 2026-12-15
updated: 2026-12-29
description: One search, and every place it shows
aliases:
  - search
  - search results
  - command k
sources:
  - packages/search/src/model.js
  - packages/component/src/hooks/useSearch.js
  - packages/component/src/organisms/SearchPopover.jsx
  - packages/shell/src/CatalogSearch.jsx
tags:
  - domain/compositions
  - domain/app-shell
related:
  - "[[29-chassis|Chassis]]"
  - "[[16-app-anatomy|App anatomy]]"
  - "[[../09-apps/INDEX|Apps]]"
  - "[[../09-apps/06-monitor/01-monitor|Monitor app]]"
  - "[[32-database-system|Database system]]"
  - "[[../09-apps/07-showcase/01-showcase|Showcase app]]"
---

# Search system

An app describes what it can search once. The field, its panel, the results, a place's own field and ⌘K all ask that one description, so the same words find the same things everywhere.

## Parts

| Part | Where | What it does |
|---|---|---|
| `createSearch` | kol-search | The model: types, filters, orders and scopes over the app's items. No React |
| `useSearch` | kol-component | Wires the model to a field, the address and the kept searches |
| `HomeRail`, `SearchPopover` | kol-component | The field and its panel: `{...s.field}` |
| `CatalogSearch` | kol-shell | The results view, while `s.open`: `{...s.results}` |
| `Input` | kol-component | A place's own field in a top bar: `{...s.bar}`, from a `useSearch` with a `scope` |
| `CommandOverlay` | kol-component | ⌘K: `s.top(words)` for its rows, `s.allRow(words)` for the last one |

## Setup

```jsx
import { createSearch, dateFilter } from '@kolkrabbi/kol-search'
import { HomeRail, useSearch } from '@kolkrabbi/kol-component'
import { CatalogFrame, CatalogSearch } from '@kolkrabbi/kol-shell'

const model = createSearch({
  given: 'Most recent',
  types: [{ id: 'files', label: 'Files', icon: 'file', items }],
  filters: [{ id: 'in', label: 'In', all: 'All folders', hint: 'Filter by folder', field: 'folder' }, dateFilter()],
  sorts: [{ id: 'title', label: 'Title', by: (a, b) => a.title.localeCompare(b.title) }],
  scopes: [{ id: 'work', label: 'Work', test: (item) => item.folder === 'Work' }],
})

const s = useSearch(model, { address, keep, recent: items, row })

<CatalogFrame sidebar={<HomeRail {...s.field} />}>
  {s.open ? <CatalogSearch {...s.results} onOpen={open} /> : <Listing />}
</CatalogFrame>
```

Make the model once, outside the component, or keep it with its items. Folio's is `packages/folio/src/search.js`, chess's `kol-chess/src/lib/search.js`.

## Data

| The app passes | It is |
|---|---|
| `types` | A tab each, in this order: `{ id, label, icon, items }` |
| An item | `id` and `title`; `tags`, `keywords`, `body`, `date` and any field a filter reads are optional |
| `filters` | `{ id, label, all, hint, field }`; `test(item, value)` with `values` decides for itself; `single` takes one value |
| `sorts` | `{ id, label, by, orders }`; `orders` names the two directions, the first is the one a press gives |
| `scopes` | One place searched alone: `{ id, label, test }`, or its own `types` |
| `given` | The name of the items' own order, shown while no word is typed |
| `address` | `{ read, write }` over the app's router. Without it a search is lost on a reload |
| `keep` | `{ read, write }` for the last five searches |
| `load` | `(state, { signal })`, when the items live on a server |
| `live` | The results stand under the field and follow it as it is typed; without it they wait for Enter |

## Address

The whole search is in the address, so Back, a reload and a sent link all give the same results: `?q=harbour&type=files&in=work&sort=title&dir=desc`. A filter writes its own id, once for each value. `q`, `type`, `sort`, `dir`, `scope` and `view` are taken, and `createSearch` refuses a filter called one of them.

## Typing

| Typed | Reads as |
|---|---|
| `harbour notes` | Both words, anywhere in the item |
| `"harbour notes"` | The phrase |
| `-draft` | Leave these out |
| `in:work`, `by:"Max Reyes"` | The filter of that id, the same as a press |
| `type:files` | The tab |
| `#spring` | The Tag filter, where there is one |
| `rating:>1800`, `>=1800`, `<1800`, `<=1800` | A comparison with a number or a date |
| `rating:1800..2000` | From one to the other, both in |

A prefix starts with a letter and may hold letters, digits, `-` and `_` (`opponent_rating:`). `parseQuery` hands a comparison back in `compare`, beside `filters`; `compares(value, comparison)` answers one for a caller that keeps its own rows. The whole language is in `packages/search/README.md`.

## Panel

Open on a press in the field. Filters come first, then kept searches, then the best five; the last row opens every result. A filter picked here waits until Enter or the last row. Enter keeps the words.

![[../09-apps/_assets/search/panel.png]]

## Results

Tabs with their counts stand at the left, filters, order and grid or list at the right. The busiest tab opens first when none was picked. Filters that do not fit fold into one menu.

![[../09-apps/_assets/search/results.png]]

A place searched alone says so above, with the press that widens it to everything:

![[../09-apps/_assets/search/scope.png]]

## Command

![[../09-apps/_assets/search/command.png]]

The same matches as the panel. Its last row opens the results.

## Limits

Each has a case at `/app/search` in `apps/layouts`.

| Case | What happens |
|---|---|
| Nothing to search | The panel and the view say so; no filter is drawn |
| 10 000 items | A letter answers in under 50 ms in a built app. Rows are drawn 60 at a time |
| A filter with no values | Left out |
| 500 values in a filter | Its menu gets a field of its own past 12 |
| Six filters | What does not fit folds into one Filters menu; `foldFilters` puts them all in one Filter button |
| A long or odd name | One line, cut at the end; accents are ignored when matching |
| No match | The words, and Clear filters when a filter is the cause |
| A slow server | The old results stay, dimmed; a late answer is dropped |
| A server that fails | It says so, with Try again |
| More than the server sent | The count reads with a plus |
| An old or wrong address | What it does not know is ignored |
| One type | No tabs, a plain count |
| A phone | The rail opens from the foot, ⌘K's window is a full page, the results' table takes the phone's text; a new search scrolls to its results |

## Users

| App | Types | Filters |
|---|---|---|
| Folio | Books, Chapters | In, Tag, Date |
| chess | Games, Players | By, Result, Colour, Time class, Opening, Month |
| The showcase | One, its pages | Space, Kind, Category, Tag |
| The showcase's Icons | One, its icons | Group, Cut, Tag |
| The database's Filter | The open result's rows | The result's columns |

The showcase uses it through kol-workshop's `SearchPage`. Its Icons page has a field of its own with the panel under it, and the results `live` in the page (`CatalogSearch flow`).

The database's Filter has no model and no `useSearch`: it draws `SearchPopover` with a row for each column, whose `onPick` writes `column:` into the field, and reads the words with `parseQuery`. See [[32-database-system|Database system]].
