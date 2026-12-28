# @kolkrabbi/kol-database

A database viewer any KOL app can host: the schemas and their tables on a rail, a tab for each open table or query, an editor that completes column names, and the result as a grid. The engine is the host's: [rules](https://github.com/Tor-Grimsson/kol-ds/blob/main/docs/documentation/10-products/01-database/01-overview.md).

## Install

```jsx
import { DatabaseWindow, openDatabase, runInDatabase } from '@kolkrabbi/kol-database'

const adapter = {
  name: 'My engine',
  listTables: async () => [{ name: 'books', schema: 'main' }],
  describeTable: async (name) => [{ name: 'title', type: 'VARCHAR' }],
  runQuery: async (sql) => ({ columns: ['title'], types: ['VARCHAR'], rows: [{ title: 'Skipasaga' }], ms: 3 }),
}

<DatabaseWindow adapter={adapter} />
```

| Step | What |
|---|---|
| Consumer | Vite and Tailwind v4, `@source` this package's `src` |
| Peers | `@kolkrabbi/kol-component`, `@kolkrabbi/kol-icons`, `@kolkrabbi/kol-search`, `@kolkrabbi/kol-theme`, `react` and `react-dom` 19 |
| Styles | In kol-theme; nothing of its own to import |
| Adapter | How to make it: [rules](https://github.com/Tor-Grimsson/kol-ds/blob/main/docs/documentation/10-products/01-database/01-overview.md) |
| Test | `pnpm --filter @kolkrabbi/kol-database test` |

## Adapter

| Call | Answers with |
|---|---|
| `name` | The engine's name, shown at the tabs' right end |
| `listTables()` | `[{ name, schema }]`; without a `schema` the tables stand alone |
| `describeTable(name)` | `[{ name, type }]`, the type as the engine writes it |
| `runQuery(sql)` | `{ columns, types, rows, ms }`: names, their types, the rows as objects, and the time. A failed query throws; its message is shown |

Slow calls and a starting engine: [rules](https://github.com/Tor-Grimsson/kol-ds/blob/main/docs/documentation/10-products/01-database/01-overview.md).

## Frames

| Frame | Use |
|---|---|
| `DatabaseScreen` | A whole screen of an app on the Chassis: the viewer's rail at the left, the rest beside it. `run={{ sql, at }}` runs a query from outside in a tab of its own: each new `at` opens it once, the same `at` again opens nothing |
| `DatabaseWindow` | The viewer in a window over any page. Mount it once. `openDatabase()` opens it, `openDatabase(false)` closes it, `runInDatabase(sql)` opens it and runs a query in a tab of its own. The adapter is not called before it first opens |
| Your own | `const db = useDatabase({ adapter })`, `databaseSections(db)` for a `LeftRail`, `<DatabaseCanvas db={db} />` for the rest |

## Props

Both frames take these.

| Prop | What |
|---|---|
| `adapter` | The engine, above |
| `groups` | Lists for the rail: `[{ id, label, icon, items: [{ title, sql }] }]`. A query runs when it is opened |
| `suggested` | Ready queries under Saved queries: `[{ title, sql }]` |
| `storageKey` | The prefix saved queries and history are kept under in the browser; `kol-database` when unset |
| `title`, `place` | The rail's heading and the line under it |
| `drawCell` | `(value, column) => string` or `{ text, href }`; nothing leaves the value as it is |
| `rowActions` | `(row) => [{ label, icon, run }]`, buttons under a peeked row |
| `peekRow` | `(row) => node`, your own picture of a peeked row, over its values |
| `searchRows` | `[{ id, label, group, icon, run }]`, your own rows in the search window |

An address in a cell is drawn as the last part of its path, linked. A grid draws the first 200 rows.

## Filter

The field over the result keeps its rows. It opens the search field's panel: a row for each column of the result, with its type, and under Recent the last five filters of that tab. A press on a column writes its prefix.

| Write | Keeps |
|---|---|
| `sicilian` | The rows with those words in any cell |
| `eco:sicilian` | The rows whose `eco` holds it, as drawn or as stored; `eco:"two words"` for more than one |
| `-eco:sicilian` | The rows whose `eco` does not |
| `rating:1800` | A number column: that number |
| `rating:>1800`, `>=1800`, `<1800`, `<=1800` | A number or a date past it |
| `rating:1800..2000` | From one to the other, both in |
| `played_at:2026-09` | A date column: that month; a year or a day the same way |
| `eco:sicilian rating:>1800` | Both. The same column twice keeps either value |

A column's prefix is its name in small letters, with `_` for what a prefix cannot hold: `count_star()` is `count_star:`. The language is kol-search's `parseQuery`.

## Keys

| Key | Where | What |
|---|---|---|
| F1 | Anywhere | Help, the list of keys |
| ⌘ Enter | Anywhere | Run |
| ⌘S | Anywhere | Save query |
| Q | Outside the editor | Search tables, columns, saved queries and history |
| `/` | Outside the editor | Filter the result |
| Ctrl Space | Editor | Complete a name |
| Arrows | Result | Move the lit cell; Home, End, Page Up and Page Down too |
| Enter | Result | Peek row |
| S | Result | Sort by the column |

⌘K: [rules](https://github.com/Tor-Grimsson/kol-ds/blob/main/docs/documentation/10-products/01-database/01-overview.md).

## Parts

| Layer | Holds |
|---|---|
| `@kolkrabbi/kol-database/core` | Plain JS over kol-search, runs in node: the query edits, the grid's rows and cells, the tab list, the key map, completion and search rows, the kept lists, and `createSession`, the viewer's state |
| `@kolkrabbi/kol-database/sample` | A small adapter over boats and trips, for an example |
| Views | `DatabaseSchema`, `DatabaseTabs`, `DatabaseEditor`, `DatabaseGrid`, `DatabasePeek`, `DatabaseHelp`, `DatabaseSearch` |
| Frames | `DatabaseCanvas`, `DatabaseScreen`, `DatabaseWindow` |

The grid is kol-component's `Table`, a peeked row its `SpecList`, the open tabs its `TabsDocument` in the small size.
