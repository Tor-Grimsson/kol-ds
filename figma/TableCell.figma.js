// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-29919
// source=packages/component/src/organisms/Table.jsx
// component=Table
import figma from 'figma'

// TableCell is a part of Table: in code a column is one entry in `columns`, not a component of its own
export default {
  example: figma.code`<Table
  columns={[
    { accessor: 'name', header: 'Name' },
    { accessor: 'kind', header: 'Kind' },
    { accessor: 'uses', header: 'Uses' },
  ]}
  rows={rows}
/>`,
  imports: ["import { Table } from \"@kolkrabbi/kol-component\""],
  id: 'TableCell',
}
