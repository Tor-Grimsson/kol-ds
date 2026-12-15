// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=99-1236
// source=packages/shell/src/AppFloatNav.jsx
// component=AppFloatNav
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from AppFloatNavKolboxTransport.figma.js (its retired set 2323:12547): AppFloatNav variant="kolbox" transport (kolbox's ToolbarTransport). (F4, 2026-11-19)

const instance = figma.selectedInstance
const variant = instance.getEnum('variant', { "mobile": "mobile", "dock": "dock", "panel": "panel", "transport": "transport" })
const labels = instance.getEnum('labels', { "true": "true", "false": "false" })
const shape = instance.getEnum('bar', { "true": "bar", "false": "pill" })
const inline = instance.getEnum('inline', { "true": "true", "false": "false" })
// collapse-h (W11): the inline capsule collapses to play/pause + timecode (+ Loop while on)
const collapsedH = instance.getEnum('collapse-h', { "true": true, "false": false })
const lb = labels === 'true' ? ' labels' : ''

export default {
  example: variant === 'transport'
    ? inline === 'true'
      ? figma.code`<AppFloatNav variant="transport" inline collapsibleH${collapsedH ? ' defaultCollapsedH' : ' defaultCollapsedH={false}'} onCollapseH={setCollapsedH} items={transportItems} timecode={{ current, total }} />`
      : figma.code`<AppFloatNav variant="transport" items={transportItems} />`
    : figma.code`<AppFloatNav variant="${variant}" shape="${shape}"${lb} items={items} sheetItems={moreItems} currentPath={path} onNavigate={navigate} />`,
  imports: ["import { AppFloatNav } from \"@kolkrabbi/kol-shell\""],
  id: 'AppFloatNav',
}
