// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=2927-14211
// source=packages/component/src/molecules/TreeRow.jsx
// component=TreeRow
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from TreeRowKolbox.figma.js (its retired set 2323:12151): TreeRow variant="kolbox": the layer and list row (xs, md) and the search modal's result (lg). (F4, 2026-11-19)
const instance = figma.selectedInstance
// the set is the list build (`list`): xs=true the 24 row (the code's default size), false the 40 search result (lg); `tree` the 32 layer row
const xs = instance.getEnum('xs', { "false": false, "true": true })
const tree = instance.getEnum('tree', { "false": false, "true": true })
const expanded = instance.getEnum('expanded', { "false": false, "true": true })
const active = instance.getEnum('active', { "false": false, "true": true })
const disabled = instance.getEnum('disabled', { "false": false, "true": true })
const label = instance.getString('label')
const icon = instance.getBoolean('icon') ? ' icon="layers"' : ''
const xt = tree ? ` tree expanded={${expanded}} onToggle={toggle}` : ''
const xa = (active ? ' active' : '') + (disabled ? ' disabled' : '')

export default {
  example: figma.code`<TreeRow list${xs ? '' : ' size="lg"'}${icon} label="${label}"${xt}${xa} onClick={select} />`,
  imports: ["import { TreeRow } from \"@kolkrabbi/kol-component\""],
  id: 'TreeRow',
}
