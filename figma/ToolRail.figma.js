// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=569-19820
// source=packages/shell/src/ToolRail.jsx
// component=ToolRail
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from ToolRailKolbox.figma.js (its retired set 2323:12910): ToolRail variant="kolbox" (kolbox's ToolDock): its ToolRailSlot cells become `tools`. (F4, 2026-11-19)

const instance = figma.selectedInstance
const orientation = instance.getEnum('vertical', { "true": "vertical", "false": "horizontal" })
const more = instance.getEnum('more', { "true": "true", "false": "false" })
const extra = orientation === 'horizontal' ? ` orientation="horizontal" end={dockEnd} search={{ onPress: openSearch, kbd: '⌘K' }}` : more === 'true' ? ' more={moreTools}' : ''
export default {
  example: figma.code`<ToolRail tools={tools} value={tool} onChange={setTool}${extra} />`,
  imports: ["import { ToolRail } from \"@kolkrabbi/kol-shell\""],
  id: 'ToolRail',
}
