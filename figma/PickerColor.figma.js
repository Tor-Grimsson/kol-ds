// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-48863
// source=packages/component/src/organisms/PickerColor.jsx
// component=PickerColor
import figma from 'figma'

const instance = figma.selectedInstance
// `channels` is not read: the sliders `mode` draws
// `format menu` is not read: there while `mode` is unset
const format = instance.getEnum('format', { "hex": '', "rgb": ' format="rgb"', "css": ' format="css"' })
const alpha = instance.getBoolean('alpha') ? '' : ' alpha={false}'
const mode = instance.getBoolean('mode') ? ' mode={mode}' : ''

export default {
  example: figma.code`<PickerColor color={color} opacity={opacity} onChange={setColor}${format}${alpha}${mode} />`,
  imports: ["import { PickerColor } from \"@kolkrabbi/kol-component\""],
  id: 'PickerColor',
}
