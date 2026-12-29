---
title: Database overview
type: reference
status: active
created: 2026-12-26
updated: 2026-12-29
description: What the database viewer is, and its versions
tags:
  - domain/compositions
  - domain/app-shell
related:
  - "[[INDEX|Database]]"
  - "[[02-references|References]]"
  - "[[03-look|Look]]"
  - "[[../../04-compositions/32-database-system|Database system]]"
---

# Database overview

## Parts

| Part | From | What it is |
|---|---|---|
| `DatabaseScreen` | kol-database | A whole screen of an app, the usual way in |
| `DatabaseWindow`, `openDatabase`, `runInDatabase` | kol-database | The same viewer in a window over any page |
| `useDatabase` | kol-database | The viewer's state, for a frame of your own |
| `databaseSections` | kol-database | The rail's sections, handed to a `LeftRail` |
| `DatabaseCanvas` | kol-database | Everything beside the rail |
| `@kolkrabbi/kol-database/core` | kol-database | The core alone, with no React; `createSession` is the viewer's state |
| `@kolkrabbi/kol-database/sample` | kol-database | Boats and trips in memory, for an example |
| `kol-database` | kol-database-cli | The viewer in a terminal |

Each part and prop: [[../../04-compositions/32-database-system|Database system]].

## Adding it

```sh
pnpm add @kolkrabbi/kol-database
```

```jsx
import { DatabaseScreen } from '@kolkrabbi/kol-database'

const adapter = {
  name: 'My engine',
  listTables: async () => [{ name: 'books', schema: 'main' }],
  describeTable: async (name) => [{ name: 'title', type: 'VARCHAR' }],
  runQuery: async (sql) => ({ columns: ['title'], types: ['VARCHAR'], rows: [{ title: 'Skipasaga' }], ms: 3 }),
}

<DatabaseScreen adapter={adapter} />
```

As a window, mounted once and opened from anywhere:

```jsx
import { DatabaseWindow, openDatabase, runInDatabase } from '@kolkrabbi/kol-database'

<DatabaseWindow adapter={adapter} />
```

`openDatabase()` opens it and `runInDatabase(sql)` opens it on a query. The consumer is Vite and Tailwind v4 with `@source` on the package's `src`; the peers are listed in the package's README.

## Terminal use

```sh
npx @kolkrabbi/kol-database-cli shop.db
```

It opens SQLite with the reader built into Node (22.13 or newer), and DuckDB, Parquet and CSV through the `duckdb` command. With no file it opens the sample. `--query "SELECT ..."` prints one result, `--write` allows changes. F1 lists the keys. The rest: `packages/database-cli/README.md`.

## Rules

| Rule | Why |
|---|---|
| The host hands it the engine. The package holds none | Any app can open its own data in it |
| The adapter is one object made outside the component | It stays the same between renders |
| Every call of the adapter may take its time. `listTables` and `describeTable` also stand for the engine starting, and the rail says so until they answer. `runQuery` can be called before they do, so it waits for the engine itself | An engine is often slow to start |
| A file opens read only in the terminal, unless `--write` is given | Looking at a file never changes it. DuckDB's own read-only mode still writes files with `COPY` and runs dot commands, so the program refuses both |
| ⌘K is left to the host's own search | One search in an app |

## Versions

| Version | Look | State |
|---|---|---|
| In the Chassis | The Mac database apps: the app's face, mono in the query alone | Built 2026-12-26, published 2026-12-27 as kol-database 0.2.0 |
| Standalone | Its own window, the same look | Not started |
| Terminal | Mono, boxes and a key bar, as vi-sql and pulse | Built and published 2026-12-28 as kol-database-cli 0.1.0 |

## Where

| What | Page |
|---|---|
| The parts, their props, setup and limits | [[../../04-compositions/32-database-system\|Database system]] |
| The Filter over a result, and `run`, which opens a query from outside | [[../../04-compositions/32-database-system\|Database system]] |
| Chess's own use of it | `kol-chess/docs/documentation/05-app/05-database.md` |
| The frame it stands in | [[../../04-compositions/29-chassis\|Chassis]] |

## Users

| App | Frame |
|---|---|
| Chess | `DatabaseScreen`, over its games |
| The showcase, on Products | `DatabaseScreen`, over two small made-up tables |
| The showcase, on CLI | The terminal viewer, over the same tables |
