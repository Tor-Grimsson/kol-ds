---
title: Breadcrumb
description: The path to the page you are on, one crumb per step, and the count of what is there.
related: [FolderCount, Files, Menu]
source: packages/component/src/molecules/Breadcrumb.jsx
parts:
  - Breadcrumb
  - FolderCount
examples:
  - basic
  - slash
  - folded
  - folder-count
tags:
  - domain/components
---

```jsx
import { Breadcrumb, FolderCount } from '@kolkrabbi/kol-component'

<Breadcrumb size="md" chevron items={[{ label: 'Home', onPress: goHome }, 'Prints']} />
<FolderCount folders={2} files={14} bytes={3400000} />
```

Give each step before the page an `onPress` so it can be pressed. The last crumb is the page you are on. When the row is narrow, the crumbs before it shorten first; with `max`, the middle ones fold away.

FolderCount says what a folder holds: its folders, files and size, and with `scope` the whole of where you are on a second line.
