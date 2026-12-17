---
title: CodeBlock
description: Code in color, with its file name, wrap, download and copy.
related:
  - Rich text
source: packages/component/src/molecules/CodeBlock.jsx
parts:
  - CodeBlock
examples:
  - overview
  - basic
  - header
  - floating
  - line-numbers
  - start-line
  - wrap
  - highlight
  - diff
  - height
  - long-code
  - small-code
  - error
  - tabs
  - terminal
  - languages
  - file-tree
  - dashboard
tags:
  - domain/components
---

```jsx
import { CodeBlock } from '@kolkrabbi/kol-component'

<CodeBlock language="bash" code="pnpm add @kolkrabbi/kol-component" />
```

Always give the `language`. Without it the code is not colored. A `filename` puts the header on.
