---
aka: [CollectionTable, RecordManager, CMS]
title: CmsCollection
description: A table of records, and the record a row opens.
related: [Table, Database, FilesList]
was: [CollectionTable]
source: packages/component/src/organisms/CmsCollection.jsx
parts:
  - CmsCollection
examples:
  - basic
tags:
  - domain/components
---

```jsx
import { CmsCollection } from '@kolkrabbi/kol-component'

<CmsCollection columns={columns} rows={rows} fields={fields} />
```

The columns are Table's. A column with `type: 'title'` opens the row's record, and `fields` are the rows of that record. Without `onChange` the record is read only, each field as text. With `onReorder` each row has a handle to drag.
