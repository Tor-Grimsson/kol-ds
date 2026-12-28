// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=665-1250
// source=packages/shell/src/PhoneScreen.jsx
// component=PhoneFootBar
import figma from 'figma'

const instance = figma.selectedInstance
// the items slot holds the drawn presses; in code each is an entry in `items`
const labels = instance.getEnum('labels', { "true": '', "false": ' labels={false}' })

export default {
  example: figma.code`<PhoneFootBar items={items}${labels} />`,
  imports: ["import { PhoneFootBar } from \"@kolkrabbi/kol-shell\""],
  id: 'PhoneFootBar',
}
