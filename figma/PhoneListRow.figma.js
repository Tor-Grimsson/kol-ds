// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=669-1807
// source=packages/shell/src/PhoneListRow.jsx
// component=PhoneListRow
import figma from 'figma'

const instance = figma.selectedInstance
const glyph = (name, fallback) => {
  const swap = instance.getInstanceSwap(name)
  return (swap && typeof swap.codeConnectId === 'function' && swap.codeConnectId()) || fallback
}
const icon = instance.getBoolean('icon') ? ` icon="${glyph('icon glyph', 'clock')}"` : ''
const value = instance.getBoolean('show value') ? ` value="${instance.getString('value')}"` : ''
const lit = instance.getEnum('lit', { "false": '', "true": ' lit' })

export default {
  example: figma.code`<PhoneListRow${icon} label="${instance.getString('label')}"${value}${lit} onClick={onClick} />`,
  imports: ["import { PhoneListRow } from \"@kolkrabbi/kol-shell\""],
  id: 'PhoneListRow',
}
