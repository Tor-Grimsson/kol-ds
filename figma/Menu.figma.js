// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=739-25532
// source=packages/component/src/molecules/Menu.jsx
// component=Menu
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from MenuKolbox.figma.js (its retired set 2323:12387): Menu variant="kolbox": its MenuRow kolbox rows become one group. (F4, 2026-11-19)
// folded 2026-12-06 from MenuRowKolbox.figma.js (its retired set 2323:12407): One row of Menu variant="kolbox": a row is an entry of a group, a label is the group's title, a divider is the line between groups. (F4, 2026-11-19)

// the master draws its trigger and, with `open`, the panel: open is state, and the rows are `items`

export default {
  example: figma.code`<Menu items={items} trigger={({ open, props }) => <Button {...props}>Menu</Button>} />`,
  imports: ["import { Menu, Button } from \"@kolkrabbi/kol-component\""],
  id: 'Menu',
}
