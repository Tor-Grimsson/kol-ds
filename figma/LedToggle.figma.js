// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=356-1340
// source=packages/hardware/src/switches/LedToggle.jsx
// component=LedToggle
import figma from 'figma'

const instance = figma.selectedInstance
const label = instance.getBoolean('showLabel') ? ` label="${instance.getString('label')}"` : ''
const horizontal = instance.getEnum('horizontal', { "false": '', "true": ' horizontal' })
const size = instance.getEnum('sm', { "false": '', "true": ' size="sm"' })

export default {
  example: figma.code`<LedToggle${label}${horizontal}${size} value={on} onChange={setOn} />`,
  imports: ["import { LedToggle } from \"@kolkrabbi/kol-hardware\""],
  id: 'LedToggle',
}
