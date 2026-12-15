// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=3130-34791
// source=packages/component/src/molecules/RailHeader.jsx
// component=RailHeader
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from RailHeaderKolbox.figma.js (its retired set 2403:21270): RailHeader variant="kolbox"; document=true is size="sm", the document header. (F4, 2026-11-19)
const instance = figma.selectedInstance
const title = instance.getString('title')
// title node (2026-12-06, FigmaLibraryGapsSecondPass item 11): `title` is a ReactNode; the slot holds it (a ButtonSplit in kolbox)
const titleNode = instance.getSlot('title node')
const docked = instance.getEnum('docked', { "false": '', "true": ' docked' })
const sm = instance.getEnum('sm', { "false": '', "true": ' size="sm"' })
const sub = instance.getBoolean('showSubtitle') ? ` subtitle="${instance.getString('subtitle')}"` : ''

export default {
  example: titleNode
    ? figma.code`<RailHeader${docked}${sm} title={${titleNode}}${sub} />`
    : figma.code`<RailHeader${docked}${sm} title="${title}"${sub} />`,
  imports: ["import { RailHeader } from \"@kolkrabbi/kol-component\""],
  id: 'RailHeader',
}
