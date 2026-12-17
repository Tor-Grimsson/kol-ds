---
aka: [Data Table]
title: Table
description: Rows and columns of data; a column can sort the rows.
source: packages/component/src/organisms/Table.jsx
parts:
  - Table
examples:
  - basic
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
