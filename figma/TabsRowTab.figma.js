// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-64183
// source=packages/component/src/molecules/TabsRow.jsx
// component=TabsRow
import figma from 'figma'

// TabsRowTab is a part of TabsRow: in code a tab is one entry in `tabs`, not a component of its own

const instance = figma.selectedInstance
const label = instance.getString('label')

export default {
  example: figma.code`<TabsRow tabs={[{ value: 'one', label: '${label}' }]} value={tab} onChange={setTab} />`,
  imports: ["import { TabsRow } from \"@kolkrabbi/kol-component\""],
  id: 'TabsRowTab',
}
