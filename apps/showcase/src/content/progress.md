---
aka: [Spinner]
title: Progress
description: How far along something is.
was: [ProgressBar, Spinner, DocsToc]
source: packages/component/src/atoms/Progress.jsx
parts:
  - Progress
  - Spinner
  - DocsToc
  - StickyNavCard
examples:
  - basic
  - label
  - controlled
  - spinner-size
  - spinner-button
  - spinner-badge
  - docs-toc-rail
  - docs-toc
  - in-this-article
tags:
  - domain/components
---

```jsx
import { Progress } from '@kolkrabbi/kol-component'

<Progress value={3} max={7} caption />
```

The bar takes the width of its parent, and moves to a new value.

A Spinner takes the colour of the text around it, and stands still for people who ask for less motion. When you know the shape of what is coming, use a Skeleton.

For DocsToc, every `id` must be an element on the page. The links jump to it, and the one in view is lit as you scroll.
