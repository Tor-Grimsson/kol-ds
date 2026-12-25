// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=621-67105
// source=packages/component/src/organisms/Kanban.jsx
// component=Kanban
import figma from 'figma'

export default {
  example: figma.code`<Kanban columns={columns} cards={cards} onMove={move} />`,
  imports: ["import { Kanban } from \"@kolkrabbi/kol-component\""],
  id: 'Kanban',
}
