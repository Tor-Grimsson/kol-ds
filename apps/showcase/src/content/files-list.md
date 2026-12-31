---
title: FilesList
description: A list of files, one row each, with the columns you give it.
related: [Table, Files]
was: [FileTable]
source: packages/component/src/organisms/FilesList.jsx
parts:
  - FilesList
examples:
  - basic
  - add-column
  - drop-column
tags:
  - domain/components
---

```jsx
import { FilesList } from '@kolkrabbi/kol-component'

<FilesList
  rows={[{ id: 1, name: 'Harbour', modified: Date.now() - 36e5, created: Date.now() - 864e5, active: Date.now() - 6e4 }]}
  onOpen={(file) => open(file.id)}
/>
```

A row opens on a double click or Enter. With `onStar` a starred row has a solid star in a small square, and the others have the outline while you point at the row. Without `columns` the table draws Name, Last modified, Created and Active in file, and Size when it has `onSettings` or `onRemove`. With `columns` it draws exactly the ones you list, in that order.

The five accessors `name`, `modified`, `created`, `active` and `size` need no more than their name: `{ accessor: 'created' }`. Any key beside it, such as `header`, replaces the one it comes with. An empty value draws a dash.
