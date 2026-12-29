---
title: Rich text
description: Long text with its headings, inline code, code blocks, pictures, quotes, lists and pull-outs.
was:
  - Figure
  - ImageBlock
  - VideoBlock
related:
  - CodeBlock
  - LinkPreview
  - Media
parts:
  - Figure
examples:
  - article
  - text-styles
  - inline-code
  - figure
  - figure-crop
  - figure-video
  - figure-natural
  - quote
  - lists
  - pull-out
  - links-and-blocks
tags:
  - domain/components
---

```jsx
import { MarkdownBody } from '@kolkrabbi/kol-framework'
import { CodeBlock, Figure } from '@kolkrabbi/kol-component'

<MarkdownBody variant="article" source={markdown} />

<CodeBlock language="bash" code="pnpm add @kolkrabbi/kol-component" />
```

MarkdownBody draws a whole text from markdown, and puts its code in a CodeBlock and its pictures in a Figure. Use CodeBlock and Figure alone where there is no markdown. A markdown file in a preview is drawn by it too, in the `docs` style.
