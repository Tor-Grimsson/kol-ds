---
title: RailAppearance
description: The Appearance section of an editor's right rail: opacity and corner radius.
related: [RailPosition, RailLayout, RailAct]
source: packages/component/src/organisms/RailSections.jsx
parts:
  - RailAppearance
examples:
  - basic
tags:
  - domain/components
---

```jsx
import { RailAppearance } from '@kolkrabbi/kol-component'

<RailAppearance opacity={opacity} onOpacity={setOpacity} radius={radius} onRadius={setRadius} onVisible={hide} />
```

The eye and the blend are in the head. Under them are the opacity, the corner radius and the four corners one by one. A control whose write is left out is dimmed, and its tip says why. A `null` in `opacity`, `radius` or one of `radii` reads Mixed, for several layers whose values differ. `ends={{ opacity, radius, radii }}` puts a node of yours at a field's end, such as a keyframe diamond; `radii` is a list of four, in the order of the `radii` prop.
