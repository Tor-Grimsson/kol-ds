---
title: MobileStart
description: An app's first screen on mobile.
related: [MobileFileList, MobileTools, MobileHome]
source: packages/shell/src/MobileStart.jsx
parts:
  - MobileStart
examples:
  - mobile-start
tags:
  - domain/components
  - pattern/mobile-screen
  - pattern/start
---

```jsx
import { MobileStart } from '@kolkrabbi/kol-shell'

<MobileStart name="Preview" line="Open, mark up and share" icon={icon} files={files} menu={rowsOf}
  presses={[{ label: 'New file', icon: 'plus', onClick: add }]} />
```

MobileStart is a name, two big buttons and the files in a rail. It keeps the open folder, the search and the look itself.
