// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-63576
// source=packages/component/src/molecules/ContentText.jsx
// component=ContentText
import figma from 'figma'

const instance = figma.selectedInstance
const variant = instance.getEnum('variant', { "article": "article", "file": "file", "slide": "slide", "catalog": "catalog", "showcase": "showcase", "showcaseCanvas": "showcaseCanvas", "roster": "roster" })
const form = instance.getEnum('form', { "card": "card", "row": "row", "hero": "hero" })
const title = instance.getString('title')

export default {
  example: figma.code`<ContentText variant="${variant}" form="${form}" title="${title}" eyebrow={eyebrow} body={body} date={date} size={size} meta={meta} tags={tags} />`,
  imports: ["import { ContentText } from \"@kolkrabbi/kol-component\""],
  id: 'ContentText',
}
