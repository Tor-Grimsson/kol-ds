// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-17448
// source=packages/component/src/molecules/Collapsible.jsx
// component=Collapsible
import figma from 'figma'

const instance = figma.selectedInstance
const label = instance.getString('label')
const note = instance.getBoolean('showNote') ? ` note="${instance.getString('note')}"` : ''
const summary = instance.getBoolean('showSummary') ? figma.code` summary={<>${instance.getSlot('summary')}</>}` : ''
const open = instance.getEnum('open', { "false": '', "true": ' defaultOpen' })
const size = instance.getEnum('sm', { "false": '', "true": ' size="sm"' })
const children = instance.getSlot('children')

export default {
  example: figma.code`<Collapsible label="${label}"${size}${note}${summary}${open}>${children}</Collapsible>`,
  imports: ["import { Collapsible } from \"@kolkrabbi/kol-component\""],
  id: 'Collapsible',
}
