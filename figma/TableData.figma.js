// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=703-7738
// source=packages/component/src/organisms/Table.jsx
// component=Table
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<Table size="md" columns={columns} rows={rows} selection={picked} onSelection={setPicked}
  toolbar={<>${instance.getSlot('toolbar')}</>}
  foot={<>${instance.getSlot('foot')}</>}
/>`,
  imports: ["import { Table } from \"@kolkrabbi/kol-component\""],
  id: 'TableData',
}
