---
title: Database system
type: reference
status: active
created: 2026-12-25
updated: 2026-12-29
description: A database viewer over a host's own engine
aliases:
  - database viewer
  - kol-database
sources:
  - packages/database/src/DatabaseFilter.jsx
  - packages/database/src/DatabaseScreen.jsx
  - packages/database/src/DatabaseWindow.jsx
  - packages/database/src/DatabaseCanvas.jsx
  - packages/database/src/useDatabase.js
  - packages/theme/kol-components-database.css
tags:
  - domain/compositions
  - domain/app-shell
related:
  - "[[29-chassis|Chassis]]"
  - "[[30-search-system|Search system]]"
  - "[[../00-overview/01-package-topology|package topology]]"
  - "[[../10-products/01-database/INDEX|Database, the product]]"
  - "[[../10-products/01-database/01-overview|Database overview]]"
  - "[[../10-products/01-database/03-look|Database look]]"
---

# Database system

`@kolkrabbi/kol-database` is a screen for reading and questioning tables. Whose engine it is: [[../10-products/01-database/01-overview|Database, Rules]]. Its look, versions and references: [[../10-products/01-database/INDEX|Database, the product]].

## Parts

| Part | What it does |
|---|---|
| `useDatabase` | The state: tables, open tabs, runs, saved queries, history |
| `databaseSections` | The rail: Schemas, the host's groups, Saved queries, History |
| `DatabaseCanvas` | The tabs, the open tab's query and result, the Filter, and the help, peek and search windows |
| `DatabaseScreen` | Both on the Chassis's editor frame, for an app's own screen. `run`, `{ sql, at }`, opens a query from outside in a tab of its own, once for each new `at` |
| `DatabaseWindow` | Both in the Chassis's window over the page, mounted once and opened with `openDatabase()` or `runInDatabase(sql)` |
| `@kolkrabbi/kol-database/core` | The rules with no React: query edits, cells, tabs, keys, completion |

## Setup

```jsx
import { DatabaseScreen } from '@kolkrabbi/kol-database'

const adapter = {
  name: 'My engine',
  listTables: async () => [{ name: 'books', schema: 'main' }],
  describeTable: async (name) => columnsOf(name),
  runQuery: async (sql) => ({ columns, types, rows, ms }),
}

<DatabaseScreen adapter={adapter} groups={groups} suggested={queries} storageKey="my-app" />
```

The props and the keys are listed in the package's README.

## Tabs

| Opened from | The tab holds |
|---|---|
| A table | Its rows, already read |
| A host's group, Saved queries, History | The query, already run |
| `run` on `DatabaseScreen`, or `runInDatabase(sql)` | The query, already run |
| The plus | An empty query |

## Result

Row numbers and one lit cell; the rows and column heads are on [[../10-products/01-database/03-look|Database look]]. A press on a head sorts by rewriting the query, so the reader sees the ORDER BY it makes. Enter opens the row as a list of column and value.

## Filter

The field over the result keeps its rows; `/` focuses it and Escape clears it. It opens the search field's panel ([[30-search-system|Search system]]): a row for each column of the result with its type, and under Recent the last five filters of the tab. A press on a column writes `column:` into the field. Plain words keep the rows that hold them in any cell. A column takes a value, and a number or a date column a comparison or a range. What can be written is tabled in the package's README.

## Limits

| Case | What happens |
|---|---|
| More than 200 rows | The first 200 are drawn; the status line gives the whole count. The filter reads all of them |
| A query that fails | The engine's own message, whole |
| An engine that does not start | The message in the rail and the canvas |
| Two columns of one name | Drawn once |
| A phone | The rail stands under the canvas |

## Users

| App | Frame |
|---|---|
| chess, `kol-chess/docs/documentation/05-app/05-database.md` | `DatabaseScreen`, over its games |
| The showcase, on Products | `DatabaseScreen`, over two small made-up tables |
