---
aka: [SQL, Query editor, DuckDB, SQLite, Data viewer]
title: Database
description: A database viewer in a window.
related: [Terminal, Table, CmsCollection, TabsDocument, CommandOverlay, ModalShell]
source: packages/database/src/DatabaseWindow.jsx
parts:
  - DatabaseWindow
  - DatabaseScreen
  - DatabaseCanvas
  - DatabaseGrid
  - DatabasePeek
  - DatabaseEditor
  - DatabaseSchema
  - DatabaseTabs
  - DatabaseSearch
  - DatabaseHelp
  - CmsCollection
examples:
  - window
  - grid
  - editor
  - schema
  - collection
tags:
  - domain/components
---

```jsx
import { DatabaseWindow, openDatabase } from '@kolkrabbi/kol-database'

const adapter = {
  name: 'My engine',
  listTables: async () => [{ name: 'books', schema: 'main' }],
  describeTable: async (name) => [{ name: 'title', type: 'VARCHAR' }],
  runQuery: async (sql) => ({ columns: ['title'], types: ['VARCHAR'], rows: [{ title: 'Skipasaga' }], ms: 3 }),
}

<Button onClick={() => openDatabase()}>Open the database</Button>
<DatabaseWindow adapter={adapter} />
```

Mount one DatabaseWindow near the root of the app. `runInDatabase('SELECT * FROM books')` opens it and runs the query in a tab of its own.

The adapter is your engine. Make it outside the component, so it stays the same between renders. A query that fails throws, and its message is shown.

DatabaseScreen is the same viewer as a whole screen, on the [Database page](/products/database). Give it `run={{ sql, at }}` to open a query in a new tab from outside. For a frame of your own, call `useDatabase({ adapter })`, give `databaseSections(db)` to a LeftRail and draw `<DatabaseCanvas db={db} />` beside it.

To draw one part on a page, put it in `<div className="kol-database">`, which sets its type and colours.
