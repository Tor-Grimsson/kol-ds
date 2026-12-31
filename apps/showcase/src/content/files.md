---
title: Files
description: Files and folders as columns, rows or a grid, from one flat list of keys.
related: [Tree, Breadcrumb, Media]
source: packages/component/src/organisms/Files.jsx
parts:
  - Files
  - FileRow
  - ColumnBrowser
  - MediaTile
examples:
  - basic
  - rows
  - columns
  - grid
  - picture-row
tags:
  - domain/components
---

```jsx
import { Files } from '@kolkrabbi/kol-component'

<Files objects={[{ key: 'img/cover.jpg', size: 48213 }]} view="rows" />
```

Each key is a path: its slashes are the folders. Every folder is solid. The rows are Tree's rows, each a FileRow with its date and size; the grid is MediaTile; the columns are ColumnBrowser. The media library draws its rows with the same FileRow.

One picked file in a rail section is a FileRow with `flush`, in a `ul`: `size="xl"`, `tree={false}`, a 48 `thumb`, and its remove button as `actions`.
