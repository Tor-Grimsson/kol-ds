// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-29617
// source=packages/component/src/molecules/RailHeader.jsx
// component=RailHeader
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from RailHeaderKolbox.figma.js (its retired set 2403:21270): RailHeader variant="kolbox"; document=true is size="sm", the document header. (F4, 2026-11-19)

const instance = figma.selectedInstance
const title = instance.getString('title')
const docked = instance.getEnum('docked', { "false": '', "true": ' docked' })
const sm = instance.getEnum('sm', { "false": '', "true": ' size="sm"' })
const sub = instance.getBoolean('showSubtitle') ? ` subtitle="${instance.getString('subtitle')}"` : ''
const leading = instance.getBoolean('showLeading') ? figma.code` leading={<>${instance.getSlot('leading')}</>}` : ''
const actions = instance.getBoolean('showActions') ? figma.code` actions={<>${instance.getSlot('actions')}</>}` : ''

export default {
  example: figma.code`<RailHeader${docked}${sm}${leading} title="${title}"${sub}${actions} />`,
  imports: ["import { RailHeader } from \"@kolkrabbi/kol-component\""],
  id: 'RailHeader',
}
