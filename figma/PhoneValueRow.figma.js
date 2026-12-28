// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=668-1474
// source=packages/shell/src/PhoneScreen.jsx
// component=PhoneValueRow
import figma from 'figma'

const instance = figma.selectedInstance
const press = instance.getBoolean('chevron') ? ' onClick={open}' : ''

export default {
  example: figma.code`<PhoneValueRow label="${instance.getString('label')}" value="${instance.getString('value')}"${press} />`,
  imports: ["import { PhoneValueRow } from \"@kolkrabbi/kol-shell\""],
  id: 'PhoneValueRow',
}
