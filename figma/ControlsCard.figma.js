// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-17610
// source=packages/component/src/molecules/ControlsCard.jsx
// component=ControlsCard
import figma from 'figma'

const instance = figma.selectedInstance
const preview = instance.getSlot('preview')
const menu = instance.getBoolean('menu') ? ' label="Shape" options={options} value={option} onChange={setOption}' : ''
const stacked = instance.getEnum('stacked', { "false": '', "true": ' stacked' })
const children = instance.getSlot('children')

export default {
  example: figma.code`<ControlsCard${stacked}${menu} preview={<>${preview}</>}>${children}</ControlsCard>`,
  imports: ["import { ControlsCard } from \"@kolkrabbi/kol-component\""],
  id: 'ControlsCard',
}
