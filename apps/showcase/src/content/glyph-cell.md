---
title: GlyphCell
description: One glyph of a font in its grid, drawn from its outline, with its name under it.
related: [EditBar, GlyphMetrics, TypeInfoLetter]
source: packages/component/src/atoms/GlyphCell.jsx
parts:
  - GlyphCell
examples:
  - basic
tags:
  - domain/components
---

```jsx
import { GlyphCell } from '@kolkrabbi/kol-component'

<GlyphCell tile={{ c: 'H', name: 'H', d, advance: 700 }} params={{ ascender: 800, descender: -200, capHeight: 700 }} cap={29} name={9} />
```

The outline is SVG path data in font units, and `cap` is the height its capitals are drawn at. A name longer than `name` letters is cut in the middle. `label` gives the cell one of the twelve label colours.
