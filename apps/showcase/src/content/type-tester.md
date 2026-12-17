---
title: TypeTester
description: A line of type to write in, with its style, size, leading and spacing over it.
related: [ControlsCard, VariablePlayer, VariableLoader, GlyphMetrics]
source: packages/component/src/molecules/TypeTester.jsx
parts:
  - TypeTester
examples:
  - basic
  - ladder
tags:
  - domain/components
---

```jsx
import { TypeTester } from '@kolkrabbi/kol-component'

<TypeTester fontFamily="Your Font" styles={[{ label: 'Regular', value: 400 }, { label: 'Bold', value: 700 }]}
  text="Quiet harbours keep the old boats." />
```

Click the sample and write your own. The menu sets the weight; the sliders set size, leading and spacing. On a phone only the size shows.
