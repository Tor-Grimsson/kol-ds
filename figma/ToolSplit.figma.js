// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-17247
// source=packages/component/src/molecules/ToolSplit.jsx
// component=ToolSplit
import figma from 'figma'

const instance = figma.selectedInstance
const size = instance.getEnum('xs', { "false": '', "true": ' size="xs"' })
const lit = instance.getEnum('lit', { "false": '', "true": ' lit' })
const filled = instance.getEnum('filled', { "false": '', "true": ' filled' })
const items = instance.getBoolean('menu') ? ' items={items}' : ''

export default {
  example: figma.code`<ToolSplit${size} icon="rectangle" label="Rectangle"${filled}${lit} pressed={on} onClick={onClick}${items} />`,
  imports: ["import { ToolSplit } from \"@kolkrabbi/kol-component\""],
  id: 'ToolSplit',
}
