// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-17542
// source=packages/component/src/molecules/ControlSliderGroup.jsx
// component=ControlSliderGroup
import figma from 'figma'

const instance = figma.selectedInstance
// `dots` is not read: the marks when `led` is off, the default `type`
const stops = instance.getEnum('stops', { "false": false, "true": true })
const scale = stops ? 'stops' : 'lines'
const numbers = !stops && instance.getBoolean('numbers') ? ' numbers' : ''
const type = stops && instance.getBoolean('led') ? ' type="led"' : ''
const side = stops && instance.getBoolean('side both') ? ' side="both"' : ''
const cap = instance.getBoolean('valueOnCap') ? ' valueOnCap' : ''

export default {
  example: figma.code`<ControlSliderGroup scale="${scale}"${numbers}${type}${side}${cap} value={value} onChange={setValue} />`,
  imports: ["import { ControlSliderGroup } from \"@kolkrabbi/kol-component\""],
  id: 'ControlSliderGroup',
}
