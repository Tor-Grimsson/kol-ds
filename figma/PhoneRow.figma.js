// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=669-1820
// source=packages/shell/src/PhonePage.jsx
// component=PhoneRow
import figma from 'figma'

const instance = figma.selectedInstance
const lead = instance.getBoolean('show lead') ? ' lead={lead}' : ''
const sub = instance.getBoolean('show sub') ? ` sub="${instance.getString('sub')}"` : ''
const end = instance.getBoolean('show end') ? ' end={end}' : ''
const lit = instance.getEnum('lit', { "false": '', "true": ' lit' })

export default {
  example: figma.code`<PhoneRow${lead} title="${instance.getString('title')}"${sub}${end}${lit} onClick={onClick} />`,
  imports: ["import { PhoneRow } from \"@kolkrabbi/kol-shell\""],
  id: 'PhoneRow',
}
