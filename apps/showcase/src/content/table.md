---
aka: [Data Table]
title: Table
description: Rows and columns of data; a column can sort the rows.
source: packages/component/src/organisms/Table.jsx
parts:
  - Table
examples:
  - basic
  - footer
  - picked
  - caption
  - right
  - data-table
  - sort-controls
tags:
  - domain/components
---

```jsx
import { Table } from '@kolkrabbi/kol-component'

<Table
  columns={[{ header: 'Name', accessor: 'name', sortable: true }, { header: 'Size', accessor: 'size' }]}
  rows={[{ id: 1, name: 'Harbour', size: '40 by 50' }]}
/>
```

A column with `sortable` sorts the rows when its header is pressed: up, down, then back. The table keeps that state itself, or you hold it with `sort`, `dir` and `onSort` and pass the rows sorted. `footer` adds a last row, such as a total.

A row lights under the pointer. `selected` lights the rows you name as picked. A column with `align: 'right'` sets its head and its cells against the right edge. `captionSide="bottom"` shows the caption under the table; without it the caption is for screen readers.

With `toolbar` or `foot` the table stands in three rows: yours over it, the table, yours under it. `selection` and `onSelection` add a checkbox column, `hidden` leaves columns out, and a column of `type: 'actions'` draws a menu at the end of each row from the items you give for it. Filtering and pages are yours: pass the rows already cut.
