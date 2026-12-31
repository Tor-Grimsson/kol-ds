// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-62658
// source=packages/component/src/molecules/TabsDocument.jsx
// component=TabsDocument
import figma from 'figma'

// TabsDocumentTab is a part of TabsDocument: in code a tab is one entry in `tabs`, not a component of its own

const instance = figma.selectedInstance
const label = instance.getString('label')
const pinned = instance.getEnum('pinned', { "false": '', "true": ', pinned: true' })
const dirty = instance.getBoolean('dirty') ? ', dirty: true' : ''

export default {
  example: figma.code`<TabsDocument tabs={[{ value: 'one', label: '${label}'${pinned}${dirty} }]} value={tab} onChange={setTab} onClose={close} />`,
  imports: ["import { TabsDocument } from \"@kolkrabbi/kol-component\""],
  id: 'TabsDocumentTab',
}
