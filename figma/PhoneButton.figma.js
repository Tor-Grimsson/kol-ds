// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-39989
// source=packages/shell/src/PhoneTopBar.jsx
// component=PhoneButton
import figma from 'figma'

const instance = figma.selectedInstance
const glyph = (name, fallback) => {
  const swap = instance.getInstanceSwap(name)
  return (swap && typeof swap.codeConnectId === 'function' && swap.codeConnectId()) || fallback
}
const icon = glyph('icon', 'undo')
const ground = instance.getBoolean('ground') ? ' ground' : ''

export default {
  example: figma.code`<PhoneButton icon="${icon}" label="${icon}"${ground} onClick={onClick} />`,
  imports: ["import { PhoneButton } from \"@kolkrabbi/kol-shell\""],
  id: 'PhoneButton',
}
