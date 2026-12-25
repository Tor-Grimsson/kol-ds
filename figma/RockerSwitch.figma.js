// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=355-985
// source=packages/hardware/src/switches/RockerSwitch.jsx
// component=RockerSwitch
import figma from 'figma'

const instance = figma.selectedInstance
const on = instance.getEnum('on', { "false": '', "true": ' on' })

export default {
  example: figma.code`<RockerSwitch${on} onToggle={toggle} />`,
  imports: ["import { RockerSwitch } from \"@kolkrabbi/kol-hardware\""],
  id: 'RockerSwitch',
}
