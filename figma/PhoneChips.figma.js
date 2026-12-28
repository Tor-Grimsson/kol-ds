// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=668-1613
// source=packages/shell/src/PhoneScreen.jsx
// component=PhoneChips
import figma from 'figma'

const instance = figma.selectedInstance
// the actions and chips slots hold the drawn presses; in code they are arrays
const actions = instance.getBoolean('show actions') ? ' actions={actions}' : ''
const flush = instance.getEnum('flush', { "false": '', "true": ' flush' })

export default {
  example: figma.code`<PhoneChips${actions} chips={chips} value={value} onChange={setValue}${flush} />`,
  imports: ["import { PhoneChips } from \"@kolkrabbi/kol-shell\""],
  id: 'PhoneChips',
}
