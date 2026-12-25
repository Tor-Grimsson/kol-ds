// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=620-62112
// source=packages/component/src/atoms/CodeCell.jsx
// component=CodeCell
import figma from 'figma'

export default {
  example: figma.code`<CodeCell value={sql} onChange={setSql} onRun={run} />`,
  imports: ["import { CodeCell } from \"@kolkrabbi/kol-component\""],
  id: 'CodeCell',
}
