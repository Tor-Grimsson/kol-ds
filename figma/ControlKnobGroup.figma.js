// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-21484
// source=packages/hardware/src/value/ControlKnobGroup.jsx
// component=ControlKnobGroup
import figma from 'figma'

const instance = figma.selectedInstance
// each prop belongs to one scale or look, so it is written there alone
const look = instance.getEnum('variant', { "flat": 'flat', "cap": 'cap', "scalloped": 'scalloped', "bar": 'bar', "wheel": 'wheel', "chickenhead": 'chickenhead' })
const variant = look === 'flat' ? '' : ` variant="${look}"`
const scale = instance.getEnum('scale', { "ticks": 'ticks', "led": 'led', "numbers": 'numbers' })
const marks = scale === 'ticks' ? instance.getEnum('marks', { "own": '', "even": ' marks="even"', "dots": ' marks="dots"' }) : ''
const ends = scale === 'ticks' && instance.getBoolean('ends') ? ' ends' : ''
const side = look === 'wheel' ? instance.getEnum('side', { "one": '', "both": ' side="both"', "inside": ' side="inside"' }) : ''
const ring = scale === 'led' ? instance.getEnum('solid ring', { "false": '', "true": ' ring="solid"' }) : ''
const range = instance.getEnum('range', { "false": '', "true": ' range={range} onRangeChange={setRange}' })

export default {
  example: figma.code`<ControlKnobGroup${variant} scale="${scale}"${marks}${ends}${side}${ring}${range} value={value} onChange={setValue} />`,
  imports: ["import { ControlKnobGroup } from \"@kolkrabbi/kol-hardware\""],
  id: 'ControlKnobGroup',
}
