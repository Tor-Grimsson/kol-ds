---
title: VariablePlayer
description: A word in a variable font whose weight moves on its own until you take the slider.
was: [VariableFontSection]
related: [VariableLoader, GlyphMetrics, TypeTester]
source: packages/component/src/molecules/VariablePlayer.jsx
parts:
  - VariablePlayer
examples:
  - basic
  - word
tags:
  - domain/components
---

```jsx
import { VariablePlayer } from '@kolkrabbi/kol-component'

<VariablePlayer fontFamily="TG Rot" text="Variable" min={100} max={900} />
```

It plays from `min` to `max` and back. Take the slider and it stops; press play to start it again. With reduced motion it stands still at 400.
