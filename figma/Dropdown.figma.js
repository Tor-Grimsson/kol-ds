// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=739-25528
// source=packages/component/src/molecules/MenuDropdown.jsx
// component=MenuDropdown
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from DropdownKolbox.figma.js (its retired set 2323:11884): MenuDropdown variant="kolbox"; outlined=false is tone="grey". (F4, 2026-11-19)

// The master has no properties: size and look are variable modes on the instance, so set `size` and `variant` by hand.

export default {
  example: figma.code`<MenuDropdown options={options} value={value} onChange={setValue} />`,
  imports: ["import { MenuDropdown } from \"@kolkrabbi/kol-component\""],
  id: 'MenuDropdown',
}
