// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=669-1797
// source=packages/shell/src/PhoneScreen.jsx
// component=PhonePress
import figma from 'figma'

const instance = figma.selectedInstance
const glyph = (name, fallback) => {
  const swap = instance.getInstanceSwap(name)
  return (swap && typeof swap.codeConnectId === 'function' && swap.codeConnectId()) || fallback
}
const icon = instance.getBoolean('icon') ? ` icon="${glyph('icon glyph', 'clock')}"` : ''
const tone = instance.getEnum('accent', { "false": '', "true": ' tone="accent"' })
const field = instance.getBoolean('field') ? ' field' : ''

export default {
  example: figma.code`<PhonePress${icon}${tone}${field} onClick={onClick}>${instance.getString('label')}</PhonePress>`,
  imports: ["import { PhonePress } from \"@kolkrabbi/kol-shell\""],
  id: 'PhonePress',
}
