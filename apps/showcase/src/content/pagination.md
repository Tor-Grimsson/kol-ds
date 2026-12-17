---
title: Pagination
description: Buttons that move through pages, with the page you are on lit.
source: packages/component/src/molecules/Pagination.jsx
parts:
  - Pagination
examples:
  - basic
  - numbers
  - icons
tags:
  - domain/components
---

```jsx
import { Pagination } from '@kolkrabbi/kol-component'

<Pagination page={page} count={12} onChange={setPage} />
```

Use it under a long list or a table that is cut into pages. With many pages, the ones far from yours fold into dots.
