// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-19468
// source=packages/component/src/molecules/TreeRow.jsx
// component=TreeRow
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from TreeRowKolbox.figma.js (its retired set 2323:12151): TreeRow variant="kolbox": the layer and list row (xs, md) and the search modal's result (lg). (F4, 2026-11-19)

const instance = figma.selectedInstance
const tree = instance.getEnum('tree', { "false": '', "true": ' tree' })
const label = instance.getString('label')
const count = instance.getBoolean('count') ? ` count={${instance.getString('countText')}}` : ''
// toggle: the arrow, drawn when the row has children
const toggle = instance.getBoolean('toggle') ? instance.getEnum('expanded', { "false": ' expanded={false} onToggle={toggle}', "true": ' expanded onToggle={toggle}' }) : ''
const leading = instance.getEnum('lead', { "false": false, "true": true }) ? figma.code` leading={<>${instance.getSlot('leading')}</>}` : ''
const active = instance.getEnum('active', { "false": '', "true": ' active' })
const trailing = instance.getBoolean('showTrailing') ? figma.code` trailing={<>${instance.getSlot('trailing')}</>}` : ''

export default {
  example: figma.code`<TreeRow${leading} label="${label}"${count}${tree}${toggle}${active}${trailing} onClick={select} />`,
  imports: ["import { TreeRow } from \"@kolkrabbi/kol-component\""],
  id: 'TreeRow',
}
