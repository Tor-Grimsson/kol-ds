// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=789-3648
// source=packages/shell/src/MobileBrowse.jsx
// component=MobileBrowse
import figma from 'figma'

const instance = figma.selectedInstance
const list = instance.getEnum('list', { "false": '', "true": ' list={list}' })
const row = instance.getSlot('row')
const children = instance.getSlot('children')

export default {
  example: figma.code`<MobileBrowse title={title} search={search}${list} row={<>${row}</>}>${children}</MobileBrowse>`,
  imports: ["import { MobileBrowse } from \"@kolkrabbi/kol-shell\""],
  id: 'MobileBrowse',
}
