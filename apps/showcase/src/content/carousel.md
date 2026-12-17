---
title: Carousel
description: A row of slides that you drag or step through with two arrows.
related: [Media]
source: packages/component/src/molecules/Carousel.jsx
parts:
  - Carousel
examples:
  - basic
  - several
  - loop
tags:
  - domain/components
---

```jsx
import { Carousel } from '@kolkrabbi/kol-component'

<Carousel sides slideClassName="w-full">
  <img src="/one.jpg" alt="" />
  <img src="/two.jpg" alt="" />
</Carousel>
```

Each child is a slide. Set their width with `slideClassName`: `w-full` for one at a time. With `sides` a round arrow stands on each side; without it, the two arrows stand under the slides. It is built on Embla, and `options` goes straight to it.
