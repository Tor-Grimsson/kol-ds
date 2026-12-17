import { MarkdownBody } from '@kolkrabbi/kol-framework'

export const height = 480

const SOURCE = `## The prints

Seven photographs from the small room, printed on **cotton paper** and signed. Run \`pnpm export\` to make the web copies.

> Each one is printed when it is ordered, so no two boxes leave the same week.

- 40 by 50, in a white frame
- Shipped flat, in a box of its own

\`\`\`bash
pnpm export --sizes sm,md,lg
\`\`\``

export default function RichTextArticle() {
  return (
    <div className="max-h-104 w-full max-w-md overflow-y-auto">
      <MarkdownBody variant="article" source={SOURCE} />
    </div>
  )
}
