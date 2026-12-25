// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-66495
// source=packages/component/src/utilities/ProsePreview.jsx
// component=ProsePreview
import figma from 'figma'

const instance = figma.selectedInstance
const collection = instance.getEnum('doc', { "false": "prose", "true": "doc" })

export default {
  example: collection === 'doc'
    ? figma.code`<ProsePreview collection="doc" h1="Page title" paragraph={paragraph} code={code} pullout={pullout} />`
    : figma.code`<ProsePreview h1="Page title" paragraph={paragraph} code={code} pullout={pullout} />`,
  imports: ["import { ProsePreview } from \"@kolkrabbi/kol-component\""],
  id: 'ProsePreview',
}
