// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-39987
// source=packages/component/src/organisms/PhoneRail.jsx
// component=PhoneRail
import figma from 'figma'

const instance = figma.selectedInstance
const head = instance.getSlot('head')
const tabs = instance.getBoolean('show tabs') ? figma.code` tabs={<>${instance.getSlot('tabs')}</>}` : ''
const children = instance.getSlot('children')

export default {
  example: figma.code`<PhoneRail rest={rest} onRest={setRest} head={<>${head}</>}${tabs}>${children}</PhoneRail>`,
  imports: ["import { PhoneRail } from \"@kolkrabbi/kol-shell\""],
  id: 'PhoneRail',
}
