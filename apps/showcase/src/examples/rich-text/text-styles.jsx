import { MarkdownBody } from '@kolkrabbi/kol-framework'

export const title = 'Text styles'
export const text = 'Headings, a paragraph, and words in bold or italic, written in markdown.'
export const height = 480

const SOURCE = `# Heading one
## Heading two
### Heading three
#### Heading four

A paragraph of body text, with words in **bold** and in *italic*, and [a link](#text-styles) to another page.`

export default function RichTextStyles() {
  return <MarkdownBody variant="article" source={SOURCE} className="w-full max-w-md" />
}
