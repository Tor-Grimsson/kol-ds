// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=668-1674
// source=packages/shell/src/PhoneScreen.jsx
// component=PhoneCard
import figma from 'figma'

const instance = figma.selectedInstance
const title = instance.getBoolean('show title') ? ` title="${instance.getString('title')}"` : ''
const end = instance.getBoolean('show end') ? ' end={end}' : ''
const flush = instance.getEnum('flush', { "false": '', "true": ' flush' })

export default {
  example: figma.code`<PhoneCard${title}${end}${flush}>${instance.getSlot('body')}</PhoneCard>`,
  imports: ["import { PhoneCard } from \"@kolkrabbi/kol-shell\""],
  id: 'PhoneCard',
}
