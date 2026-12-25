// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=26-13314
// source=packages/component/src/molecules/DocsToc.jsx
// component=DocsToc
import figma from 'figma'
const instance = figma.selectedInstance
const variant = instance.getEnum('rail', { "false": "list", "true": "rail" })
export default {
  example: variant === 'list' ? figma.code`<DocsToc toc={toc} />` : figma.code`<DocsToc variant="${variant}" toc={toc} />`,
  imports: ["import { DocsToc } from \"@kolkrabbi/kol-component\""],
  id: 'DocsToc',
}
