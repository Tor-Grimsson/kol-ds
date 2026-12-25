// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=620-61279
// source=packages/component/src/molecules/FieldPair.jsx
// component=FieldPair
import figma from 'figma'

const instance = figma.selectedInstance
const first = instance.getSlot('first')
// `span` true is a row of one field over both columns
const span = instance.getEnum('span', { "false": "pair", "true": "span" })
const trailing = instance.getBoolean('showTrailing') ? figma.code` trailing={<>${instance.getSlot('trailing')}</>}` : ''

export default {
  example: span === 'span'
    ? figma.code`<FieldPair span first={<>${first}</>}${trailing} />`
    : figma.code`<FieldPair first={<>${first}</>} second={<>${instance.getSlot('second')}</>}${trailing} />`,
  imports: ["import { FieldPair } from \"@kolkrabbi/kol-component\""],
  id: 'FieldPair',
}
