// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=665-1270
// source=packages/shell/src/PhoneScreen.jsx
// component=PhoneTabs
import figma from 'figma'

const instance = figma.selectedInstance
// the tabs slot holds the drawn tabs; in code each is an entry in `tabs`
const scroll = instance.getEnum('scroll', { "false": '', "true": ' scroll' })

export default {
  example: figma.code`<PhoneTabs tabs={tabs} value={tab} onChange={setTab}${scroll} />`,
  imports: ["import { PhoneTabs } from \"@kolkrabbi/kol-shell\""],
  id: 'PhoneTabs',
}
