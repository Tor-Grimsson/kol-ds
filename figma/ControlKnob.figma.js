// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-20894
// source=packages/hardware/src/value/ControlKnob.jsx
// component=ControlKnob
import figma from 'figma'

const instance = figma.selectedInstance
const look = instance.getEnum('variant', { "flat": 'flat', "cap": 'cap', "scalloped": 'scalloped', "bar": 'bar', "chickenhead": 'chickenhead', "wheel": 'wheel' })
const variant = look === 'flat' ? '' : ` variant="${look}"`
const size = instance.getEnum('size', { "md": '', "xs": ' size="xs"', "lg": ' size="lg"' })
const finish = instance.getEnum('outline', { "false": '', "true": ' finish="outline"' })
// `cap` has no glow, and the dot is flat's
const glow = look !== 'cap' && instance.getBoolean('glow') ? ' glow' : ''
const pointer = look === 'flat' && instance.getBoolean('pointer dot') ? ' pointer="dot"' : ''

export default {
  example: figma.code`<ControlKnob${variant}${size}${finish}${pointer}${glow} value={value} onChange={setValue} />`,
  imports: ["import { ControlKnob } from \"@kolkrabbi/kol-hardware\""],
  id: 'ControlKnob',
}
