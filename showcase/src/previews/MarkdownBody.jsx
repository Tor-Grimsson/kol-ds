import { MarkdownBody } from '@kolkrabbi/kol-framework'

export const stage = 'full'

/* The reader's body on one text that holds each kind a GFM vault writes and kol-markdown's line parser does not read
 * (plan-2026-12-09-folio-cards 5.1): a nested list, task items, a fence inside an item, a fence without a language, an
 * indented passage, a bare address, a table with alignment, strikethrough. */
const SOURCE = `## Lists

- First
  - Nested under the first
  - A second nested item
- Second

1. A step that holds code

   \`\`\`js
   const reader = 'kol'
   \`\`\`
2. The next step

- [x] A finished task
- [ ] An open task

## Code

A fence without a language is still code:

\`\`\`
art-prints/
  manifest.yaml
\`\`\`

An indented passage reads as text:

    An old archive's indented lines,
    kept as they were set.

## Table

| Kind | Chapters |
|:--|--:|
| Media link | 44 |
| Nested list | 27 |

A bare address https://example.com/reader is a link, ~~struck~~ text is struck, and \`inline code\` sits in the line.

> A quote on the column.
`

export default function MarkdownBodyPreview() {
  return (
    <div className="w-full overflow-auto p-8" style={{ maxHeight: 720 }}>
      <MarkdownBody source={SOURCE} variant="docs" className="mx-auto max-w-column" />
    </div>
  )
}
