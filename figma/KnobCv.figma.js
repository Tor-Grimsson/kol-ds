// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=355-1506
// source=packages/hardware/src/value/KnobCv.jsx
// component=KnobCv
import figma from 'figma'

const instance = figma.selectedInstance
const label = instance.getString('label')
const direction = instance.getEnum('vertical', { "false": '', "true": ' direction="vertical"' })
const slider = instance.getEnum('slider', { "false": '', "true": ' control="slider"' })

export default {
  example: figma.code`<KnobCv${slider}${direction} label="${label}" value={value} onChange={setValue} active={active} />`,
  imports: ["import { KnobCv } from \"@kolkrabbi/kol-hardware\""],
  id: 'KnobCv',
}
