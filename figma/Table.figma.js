// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-29557
// source=packages/component/src/organisms/Table.jsx
// component=Table
import figma from 'figma'

const instance = figma.selectedInstance
const variant = instance.getEnum('list', { "false": '', "true": ' variant="list"' })
const simple = instance.getEnum('simple', { "false": '', "true": ' variant="simple"' })
const compact = instance.getEnum('compact', { "true": ' compact', "false": '' })
const footer = instance.getBoolean('showFooter') ? ' footer={footer}' : ''
const caption = instance.getBoolean('showCaption') ? ` caption="${instance.getString('caption')}" captionSide="bottom"` : ''

export default {
  example: figma.code`<Table${simple || variant}${compact} columns={columns} rows={rows}${footer}${caption} />`,
  imports: ["import { Table } from \"@kolkrabbi/kol-component\""],
  id: 'Table',
}
