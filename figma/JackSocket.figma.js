// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=26-2428
// source=packages/hardware/src/indicators/JackSocket.jsx
// component=JackSocket
import figma from 'figma'

const instance = figma.selectedInstance
const label = instance.getBoolean('showLabel') ? ` label="${instance.getString('label')}"` : ''
const size = instance.getEnum('sm', { "false": '', "true": ' size="sm"' })

export default {
  example: figma.code`<JackSocket type="in"${size}${label} active={active} onPointerDown={start} />`,
  imports: ["import { JackSocket } from \"@kolkrabbi/kol-hardware\""],
  id: 'JackSocket',
}
