import { MarkdownBody } from '@kolkrabbi/kol-framework'

export const title = 'Inline code'
export const text = 'A name, a command or a value inside a sentence, between backticks.'

const SOURCE = 'Set the look with `tone` and the height with `size`, then run `pnpm dev` to see it.'

export default function RichTextInlineCode() {
  return <MarkdownBody variant="article" source={SOURCE} className="w-full max-w-md" />
}
