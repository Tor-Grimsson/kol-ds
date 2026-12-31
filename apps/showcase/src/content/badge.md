---
aka: [Tag]
title: Badge
description: A small label for a status or a count.
was: [Pill]
related: [Spinner]
source: packages/component/src/atoms/Badge.jsx
parts:
  - Badge
  - Tag
examples:
  - basic
  - icon
  - icon-only
  - dot
  - spinner
  - link
  - colors
  - tag-basic
  - tag-remove
  - tag-count
tags:
  - domain/components
---

```jsx
import { Badge } from '@kolkrabbi/kol-component'

<Badge variant="success">Published</Badge>
```

A badge is for a state or a count: draft, failed, 3 new. Pick the `variant` by what the label means: `error` when something went wrong, `outline` and `secondary` for the quiet ones. A badge with `href` is a link. Use a Tag for a label, such as a hashtag: it can be removed or followed as a link, never switched on. A filter that stays on is a Toggle.
