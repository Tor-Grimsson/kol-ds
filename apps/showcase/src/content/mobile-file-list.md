---
title: MobileFileList
description: Files on mobile, as rows down the page.
related: [MobileFiles, MobileHome, MobileStart, FilesList]
source: packages/shell/src/MobileFileList.jsx
parts:
  - MobileFileList
examples:
  - basic
tags:
  - domain/components
  - pattern/mobile-screen
  - pattern/files
---

```jsx
import { MobileFileList } from '@kolkrabbi/kol-shell'

<MobileFileList files={files} onOpen={open} menu={rowsOf} />
```

Each row has its picture with its kind's badge, its name over its place, and its dots. A long press opens the dots too. Home, Files and Preview start draw it.
