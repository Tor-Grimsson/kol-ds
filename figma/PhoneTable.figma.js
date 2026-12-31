// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-39999
// source=packages/shell/src/PhoneScreen.jsx
// component=PhoneTable
import figma from 'figma'

// the head and the rows are drawn; in code they come from `columns` and `rows`

export default {
  example: figma.code`<PhoneTable columns={columns} rows={rows} onRow={open} />`,
  imports: ["import { PhoneTable } from \"@kolkrabbi/kol-shell\""],
  id: 'PhoneTable',
}
