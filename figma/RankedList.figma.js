// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=621-71196
// source=packages/dashboards/src/cards/RankedList.jsx
// component=RankedList
import figma from 'figma'

const instance = figma.selectedInstance
// `trend` is not read: the arrow comes from each row's `prev`
const columns = instance.getEnum('columns', { "false": '', "true": ' columns={columns}' })
// `empty` is a list with no rows
const rows = instance.getEnum('empty', { "false": 'rows', "true": '[]' })

export default {
  example: figma.code`<RankedList rows={${rows}} column={column}${columns} />`,
  imports: ["import { RankedList } from \"@kolkrabbi/kol-dashboards\""],
  id: 'RankedList',
}
