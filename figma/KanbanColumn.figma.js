// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=621-67010
// source=packages/dashboards/src/cards/KanbanColumn.jsx
// component=KanbanColumn
import figma from 'figma'

const instance = figma.selectedInstance
const title = instance.getString('title')
const count = instance.getString('count')
const children = instance.getSlot('children')

export default {
  example: figma.code`<KanbanColumn title="${title}" count={${count}}>${children}</KanbanColumn>`,
  imports: ["import { KanbanColumn } from \"@kolkrabbi/kol-dashboards\""],
  id: 'KanbanColumn',
}
