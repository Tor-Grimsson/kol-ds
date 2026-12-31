---
aka: [Stars, Star rating, Flag, Color label]
title: Rating
kind: control
description: Stars, a flag and a color label for marking files.
related: [ChassisHome, Toggle, Swatch]
source: packages/component/src/atoms/Rating.jsx
parts:
  - Rating
  - RatingFlag
  - ColorLabel
examples:
  - basic
  - flag
  - label
  - quiet
  - keys
  - read-only
tags:
  - domain/components
---

```jsx
import { ColorLabel, Rating, RatingFlag } from '@kolkrabbi/kol-component'

<Rating value={rating} onChange={setRating} />
<RatingFlag value={flag} onChange={setFlag} />
<ColorLabel value={label} onChange={setLabel} />
```

Each one stands alone and all three are 24 high, so they fit together in the `foot` of a card on [ChassisHome](/components/chassis-home). The stars go at the left and the flag at the right.
