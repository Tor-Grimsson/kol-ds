---
title: Card
description: A title, a description, a body and a footer, together on one fill.
related: [Item, Button]
source: packages/component/src/molecules/Card.jsx
parts:
  - Card
examples:
  - basic
  - media
tags:
  - domain/components
---

```jsx
import { Button, Card } from '@kolkrabbi/kol-component'

<Card title="Title" description="A line about it." footer={<Button>Go</Button>}>
  The body.
</Card>
```

Use it to hold one thing and what you can do with it. A card has no border: its fill sets it apart from the page.
