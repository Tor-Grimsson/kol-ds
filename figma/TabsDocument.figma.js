// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-62689
// source=packages/component/src/molecules/TabsDocument.jsx
// component=TabsDocument
import figma from 'figma'

const instance = figma.selectedInstance
// `tabs` is not read: a slot, the `tabs` list in code
const shrink = instance.getEnum('shrink', { "false": '', "true": ' shrink' })
const add = instance.getBoolean('onNew') ? ' onNew={add}' : ''
const split = instance.getBoolean('onCloseSplit') ? ' paired={paired} onCloseSplit={closeSplit}' : ''
const trailing = instance.getBoolean('show trailing') ? figma.code` trailing={<>${instance.getSlot('trailing')}</>}` : ''

export default {
  example: figma.code`<TabsDocument${shrink} tabs={tabs} value={tab} onChange={setTab} onClose={close}${add}${split}${trailing} />`,
  imports: ["import { TabsDocument } from \"@kolkrabbi/kol-component\""],
  id: 'TabsDocument',
}
