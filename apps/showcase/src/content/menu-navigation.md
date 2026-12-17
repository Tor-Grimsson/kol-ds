---
title: MenuNavigation
aka: [NavigationMenu, Navigation menu]
description: A site's navigation menu, a row of links where some open a card of more links.
related: [Menu, MenuBar, Link]
source: packages/component/src/molecules/MenuNavigation.jsx
parts:
  - MenuNavigation
examples:
  - basic
  - icons
tags:
  - domain/components
---

```jsx
import { MenuNavigation } from '@kolkrabbi/kol-component'

<MenuNavigation items={[
  { label: 'Shop', links: [{ title: 'Prints', description: 'Signed, on cotton paper.', href: '/prints' }] },
  { label: 'About', href: '/about' },
]} />
```

Use it at the top of a website. Point at a name and its card opens; move along the row and the card follows. The arrow keys walk the row and the card, Escape closes it. A MenuBar runs an app's commands; this one only goes to pages.
