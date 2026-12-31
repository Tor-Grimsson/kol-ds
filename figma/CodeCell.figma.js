// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=738-5841
// source=packages/component/src/atoms/CodeCell.jsx
// component=CodeCell
import figma from 'figma'

const instance = figma.selectedInstance
const size = instance.getEnum('sm', { "false": '', "true": ' size="sm"' })

export default {
  example: figma.code`<CodeCell${size} value={sql} onChange={setSql} onRun={run} />`,
  imports: ["import { CodeCell } from \"@kolkrabbi/kol-component\""],
  id: 'CodeCell',
}
