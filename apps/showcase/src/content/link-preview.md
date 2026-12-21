---
aka: [Hover Card]
title: Link Preview
description: A card that shows where a link goes when you point at it.
was:
  - Link
related:
  - Button
  - Rich text
source: packages/framework/src/LinkPreview.jsx
parts:
  - LinkPreview
examples:
  - preview
  - text-only
tags:
  - domain/components
---

```jsx
import { LinkPreview } from '@kolkrabbi/kol-framework'

<article ref={article}>…</article>
<LinkPreview root={article} links="a[href]" cardFor={(a) => cards[a.getAttribute('href')]} />
```

LinkPreview watches every link under `root`, and `cardFor` says what a link's card shows: a title, a text, the site and a picture, pulled from the page's share image or your own. A link with no card opens none.
