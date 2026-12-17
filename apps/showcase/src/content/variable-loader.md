---
title: VariableLoader
description: Loads a variable font, from an address or a file dropped on it, and sets its axes with sliders.
related: [VariablePlayer, GlyphMetrics, TypeTester]
source: packages/component/src/molecules/VariableLoader.jsx
parts:
  - VariableLoader
examples:
  - basic
  - drop
tags:
  - domain/components
---

```jsx
import { VariableLoader } from '@kolkrabbi/kol-component'

<VariableLoader src="/fonts/TGRotVF.woff2" axes={[{ tag: 'wght', label: 'Weight', min: 100, max: 900 }]} />
```

Give `axes` the axes your font has, by their four-letter tags. The font loads under a name of its own, so it never changes the page's fonts. Click the sample to write your own.
