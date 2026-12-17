---
aka: [Empty]
title: EmptyState
description: What a page, list or rail shows when it has nothing yet.
source: packages/component/src/molecules/EmptyState.jsx
parts:
  - EmptyState
examples:
  - basic
  - text
tags:
  - domain/components
---

```jsx
import { EmptyState } from '@kolkrabbi/kol-component'

<EmptyState icon="folder" title="No projects yet" description="Start one, or bring in a file you have.">
  <Button>New project</Button>
</EmptyState>
```

Say what is missing and give the one or two ways to fill it.
