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

// data=true is the Table with `toolbar` and `foot` (the master Table/data until 2026-12-30)
const data = instance.getEnum('data', { "true": true, "false": false })

export default {
  example: data
    ? figma.code`<Table size="md" columns={columns} rows={rows} selection={picked} onSelection={setPicked}
  toolbar={<>${instance.getSlot('toolbar')}</>}
  foot={<>${instance.getSlot('foot')}</>}
/>`
    : figma.code`<Table${simple || variant}${compact} columns={columns} rows={rows}${footer}${caption} />`,
  imports: ["import { Table } from \"@kolkrabbi/kol-component\""],
  id: 'Table',
}
