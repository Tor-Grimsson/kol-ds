---
title: CardSection
description: One section of a home page, in a box.
related: [Card, Text]
source: packages/component/src/molecules/CardSection.jsx
parts:
  - CardSection
examples:
  - basic
tags:
  - domain/components
---

```jsx
import { Badge, CardSection } from '@kolkrabbi/kol-component'

<CardSection title="Your files" action={<Badge size="sm">12</Badge>}>
  The section.
</CardSection>
```

Use it for the sections of a home page, side by side in a grid. For a single thing and what you can do with it, use a Card.
