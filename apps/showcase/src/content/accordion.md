---
title: Accordion
description: A stack of headings that each open to show their content.
source: packages/component/src/molecules/Accordion.jsx
parts:
  - Accordion
  - AccordionPanel
examples:
  - basic
  - meta
tags:
  - domain/components
  - pattern/structure
---

```jsx
import { Accordion, AccordionPanel } from '@kolkrabbi/kol-component'

<Accordion>
  <AccordionPanel title="Section">The content.</AccordionPanel>
</Accordion>
```

One panel is open at a time. Mark the one that starts open with `defaultOpen`.
