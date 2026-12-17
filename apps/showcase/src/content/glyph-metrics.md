---
title: GlyphMetrics
description: One glyph drawn large on the lines of its font, with the set to pick it from.
was: [GlyphMetricsGrid, GlyphMetricsSection]
related: [VariablePlayer, VariableLoader, TypeTester]
source: packages/component/src/molecules/GlyphMetrics.jsx
parts:
  - GlyphMetrics
examples:
  - basic
  - set
tags:
  - domain/components
---

```jsx
import { GlyphMetrics } from '@kolkrabbi/kol-component'

<GlyphMetrics fontFamily="TG Rot" initialGlyph="g" />
```

The ascender, cap height, x-height and descender are measured from the font as the browser draws it, in units of a 1000 em. Hover a glyph to see it on the lines; press it to keep it there.
