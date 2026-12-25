// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-17419
// source=packages/component/src/molecules/CodeBlock.jsx
// component=CodeBlock
import figma from 'figma'

const instance = figma.selectedInstance
const size = instance.getEnum('sm', { "false": '', "true": ' size="sm"' })
// the header shows when there is a `filename`; the name itself is on the nested header, not on this set
const filename = instance.getEnum('showHeader', { "true": ' filename={filename}', "false": '' })
const copy = instance.getBoolean('copy') ? '' : ' copy={false}'
const actions = instance.getBoolean('actions') ? '' : ' actions={false}'

export default {
  example: figma.code`<CodeBlock${filename} language="css"${size}${copy}${actions} code={css} />`,
  imports: ["import { CodeBlock } from \"@kolkrabbi/kol-component\""],
  id: 'CodeBlock',
}
