// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=48-867
// source=packages/component/src/molecules/ControlSlider.jsx
// component=ControlSlider
import figma from 'figma'

const instance = figma.selectedInstance
// `value` is not read: the number drawn on `panel`, from `value`
const look = instance.getEnum('variant', { "simple": 'simple', "fader": 'fader', "scrub": 'scrub', "panel": 'panel' })
const variant = look === 'simple' ? '' : ` variant="${look}"`
const label = look === 'panel' ? ` label="${instance.getString('label')}"` : ''
const size = instance.getEnum('lg', { "false": '', "true": ' size="lg"' })
const direction = instance.getEnum('vertical', { "false": '', "true": ' direction="vertical"' })
// one knob takes `stops`, two take `playhead`
const two = instance.getEnum('twoKnobs', { "false": false, "true": true })
const knobs = two ? ' knobs={2}' : ''
const stops = !two && instance.getBoolean('stops') ? ' stops={stops}' : ''
const playhead = two && instance.getBoolean('playhead') ? ' playhead={playhead}' : ''
const value = two ? '[low, high]' : 'value'

export default {
  example: figma.code`<ControlSlider${variant}${label}${size}${direction}${knobs}${stops}${playhead} value={${value}} onChange={setValue} />`,
  imports: ["import { ControlSlider } from \"@kolkrabbi/kol-component\""],
  id: 'ControlSlider',
}
