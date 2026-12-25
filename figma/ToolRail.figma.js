// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-62721
// source=packages/shell/src/ToolRail.jsx
// component=ToolRail
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from ToolRailKolbox.figma.js (its retired set 2323:12910): ToolRail variant="kolbox" (kolbox's ToolDock): its ToolRailSlot cells become `tools`. (F4, 2026-11-19)

const instance = figma.selectedInstance
const vertical = instance.getEnum('vertical', { "false": '', "true": ' orientation="vertical"' })
const labels = instance.getEnum('labels', { "false": '', "true": ' variant="labels" onClose={close}' })

export default {
  example: figma.code`<ToolRail tools={tools} value={tool} onChange={setTool}${vertical}${labels} />`,
  imports: ["import { ToolRail } from \"@kolkrabbi/kol-shell\""],
  id: 'ToolRail',
}
