---
title: MobileBrowse
description: A page on mobile that looks through one place's content.
related: [MobileFileList, MobileFiles, MobileTools]
source: packages/shell/src/MobileBrowse.jsx
parts:
  - MobileBrowse
examples:
  - mobile-browse-files
  - mobile-browse-numbers
tags:
  - domain/components
  - pattern/mobile-screen
  - pattern/browse
---

```jsx
import { MobileBrowse } from '@kolkrabbi/kol-shell'

<MobileBrowse title="Media" onSettings={openSettings} search={{ value: query, onChange: type }}
  pick={{ name: 'Buckets', value: bucket, onChange: setBucket, options: buckets }}>
  {list}
</MobileBrowse>
```

MobileBrowse looks through one place: the app's name, the place as a split button and Settings in one row, the search under it, then a row of the app's buttons or the list's own row.
