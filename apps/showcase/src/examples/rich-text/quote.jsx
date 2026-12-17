import { MarkdownBody } from '@kolkrabbi/kol-framework'

export const title = 'Quote'
export const text = 'A quote has a line beside it. Start it with `[!NOTE]`, `[!TIP]` or `[!WARNING]` and it becomes a note in a box.'
export const height = 384

const SOURCE = `> Each one is printed when it is ordered, so no two boxes leave the same week.

> [!NOTE]
> Prints ordered after the 18th leave in January.`

export default function RichTextQuote() {
  return <MarkdownBody variant="article" source={SOURCE} className="w-full max-w-md" />
}
