import { ReaderPage } from '@kolkrabbi/kol-shell'
import { MarkdownBody, headingId } from '@kolkrabbi/kol-framework'

export const meta = {
  title: 'Article',
  description: 'A reading page in the article text style',
  category: 'content',
  featured: false,
  type: 'reference',
  status: 'active',
  updated: '2026-12-09',
  tags: ['domain/content', 'pattern/blocks'],
}
export const stage = 'full'

const SOURCE = `## What the style is for

The article style is for **long reading**: a piece on the website's stack, an essay, a case. One column, the text larger than an interface's, with [links](#links) in the line.

- A list sits in the column
- Its items read as the body does
- Nothing here is a control

### A quote

> A quote keeps the column and takes a line at its side.

### A table

| Year | Work | Where |
| --- | --- | --- |
| 2024 | Identity | Reykjavik |
| 2025 | Typeface | Akureyri |

### Code

\`\`\`jsx
<ReaderPage variant="article" eyebrow="Stack" title="A piece" source={markdown} toc={toc} />
\`\`\`

## Links

A link is the text's own, and \`inline code\` sits in the line.

1. First
2. Second
3. Third
`
const TOC = [...SOURCE.matchAll(/^#{2,3} (.+)$/gm)].map((m) => ({ id: headingId(m[1]), label: m[1] }))

/* the page as an app draws it: the one reading page (ReaderPage) on the `article` style, no left rail; 720 high so the
   column scrolls inside the stage (plan-2026-12-08-ds-owns-the-ui 3.4) */
export default function ArticleSet() {
  return (
    <div className="flex h-[720px] w-full bg-surface-primary">
      <ReaderPage variant="article" eyebrow="Stack" title="A piece of long reading" lede="The article text style on the reading page." toc={TOC}>
        <MarkdownBody variant="article" source={SOURCE} />
      </ReaderPage>
    </div>
  )
}
