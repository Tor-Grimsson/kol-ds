// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=739-25545
// source=packages/component/src/utilities/Popover.jsx
// component=Tooltip
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from TooltipKolbox.figma.js (its retired set 2323:14305): Tooltip variant="kolbox". (F4, 2026-11-19)

const instance = figma.selectedInstance
const label = instance.getString('label')
const shortcut = instance.getBoolean('shortcut') ? ` shortcut="${instance.getString('shortcut text')}"` : ''

export default {
  example: figma.code`<Tooltip label="${label}"${shortcut}>{trigger}</Tooltip>`,
  imports: ["import { Tooltip } from \"@kolkrabbi/kol-component\""],
  id: 'Tooltip',
}
