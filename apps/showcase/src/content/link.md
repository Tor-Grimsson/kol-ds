---
aka: [Hover Card]
title: Link
description: A word in a line of text that goes somewhere or does something, with a card that shows where it goes.
was:
  - LinkPreview
related:
  - Button
  - Rich text
source: packages/component/src/atoms/Link.jsx
parts:
  - Link
  - LinkPreview
examples:
  - preview
  - basic
  - text-only
tags:
  - domain/components
---

```jsx
import { Link } from '@kolkrabbi/kol-component'
import { LinkPreview } from '@kolkrabbi/kol-framework'

<p>Forgot your password? <Link onClick={reset}>Reset it</Link></p>

<article ref={article}>…</article>
<LinkPreview root={article} links="a[href]" cardFor={(a) => cards[a.getAttribute('href')]} />
```

Link is a word that does something in a line of text. LinkPreview watches every link under `root`, and `cardFor` says what a link's card shows: a title, a text, the site and a picture, pulled from the page's share image or your own. A link with no card opens none.
