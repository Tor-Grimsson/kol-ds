// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-39991
// source=packages/shell/src/PhoneHoldButton.jsx
// component=PhoneHoldButton
import figma from 'figma'

const instance = figma.selectedInstance
const glyph = (name, fallback) => {
  const swap = instance.getInstanceSwap(name)
  return (swap && typeof swap.codeConnectId === 'function' && swap.codeConnectId()) || fallback
}
const label = instance.getString('label')
const icon = instance.getBoolean('show icon') ? ` icon="${glyph('icon', 'dices')}"` : ''

export default {
  example: figma.code`<PhoneHoldButton label="${label}"${icon} rows={rows} />`,
  imports: ["import { PhoneHoldButton } from \"@kolkrabbi/kol-shell\""],
  id: 'PhoneHoldButton',
}
