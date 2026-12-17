import { MarkdownBody } from '@kolkrabbi/kol-framework'

export const title = 'Lists'
export const text = 'A list with points, a numbered list and a list of tasks.'
export const height = 384

const SOURCE = `- 40 by 50, in a white frame
- Shipped flat
  - in a box of its own

1. Choose a print
2. Choose a size
3. Pay

- [x] Printed
- [ ] Shipped`

export default function RichTextLists() {
  return <MarkdownBody variant="article" source={SOURCE} className="w-full max-w-md" />
}
