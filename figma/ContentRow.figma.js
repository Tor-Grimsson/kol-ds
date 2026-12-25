// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-63895
// source=packages/component/src/molecules/ContentRow.jsx
// component=ContentRow
import figma from 'figma'

const instance = figma.selectedInstance
const variant = instance.getEnum('variant', { "showcase": "showcase", "article": "article", "app": "app", "catalog": "catalog", "slide": "slide", "showcaseCanvas": "showcaseCanvas", "roster": "roster", "file": "file" })
const actions = instance.getBoolean('showActions') ? ' actions={actions}' : ''

export default {
  example: variant === 'showcase'
    ? figma.code`<ContentRow variant="showcase" media={media} title={title} tags={tags} meta={meta} date={date} body={body} href={href}${actions} />`
    : figma.code`<ContentRow variant="${variant}" media={media} title={title} date={date} size={size} href={href}${actions} />`,
  imports: ["import { ContentRow } from \"@kolkrabbi/kol-component\""],
  id: 'ContentRow',
}
