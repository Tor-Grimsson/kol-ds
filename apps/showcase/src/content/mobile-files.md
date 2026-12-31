---
title: MobileFiles
description: An app's files on mobile, in tabs.
related: [MobileFileList, MobileHome, MobileBrowse, Files]
source: packages/shell/src/MobileFiles.jsx
parts:
  - MobileFiles
examples:
  - mobile-files
tags:
  - domain/components
  - pattern/mobile-screen
  - pattern/files
---

```jsx
import { MobileFiles } from '@kolkrabbi/kol-shell'

<MobileFiles onOpen={open} menu={rowsOf} tabs={[
  { value: 'mine', label: 'My files', files: mine },
  { value: 'library', label: 'Library', files: library },
]} />
```

MobileFiles is tabs over MobileFileList, the rows Recents has. A row's dots and a long press open the same menu.
