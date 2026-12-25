// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-17489
// source=packages/component/src/molecules/ControlGroup.jsx
// component=ControlGroup
import figma from 'figma'

const instance = figma.selectedInstance
// `input below` is not read: where the field falls when a knob or an upright slider is stacked, from the control
// `label` is not read: a slot in the master, the `label` words in code
const stacked = instance.getEnum('stacked', { "false": '', "true": ' direction="stacked"' })
const input = instance.getBoolean('input') ? '' : ' input="none"'
const value = instance.getBoolean('range') ? '[low, high]' : 'value'
const content = instance.getSlot('content')

export default {
  example: figma.code`<ControlGroup label="Size"${stacked}${input} value={${value}} onChange={setValue}>${content}</ControlGroup>`,
  imports: ["import { ControlGroup } from \"@kolkrabbi/kol-component\""],
  id: 'ControlGroup',
}
