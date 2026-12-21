// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=9-63
// source=packages/component/src/molecules/MenuDropdown.jsx
// component=MenuDropdown
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from DropdownKolbox.figma.js (its retired set 2323:11884): MenuDropdown variant="kolbox"; outlined=false is tone="grey". (F4, 2026-11-19)

const instance = figma.selectedInstance
// variant=raised retired 2026-10-31 → the TONE collection's faint mode (tone="faint" on a wrapper)
const variant = instance.getEnum('outline', { "false": "filled", "true": "outline" })
const size = instance.getEnum('size', { "xs": "xs", "sm": "sm", "md": "md", "lg": "lg" })
// open=true (2026-11-07) shows the Menu it renders: MenuPanel's rows under the trigger — state, not a prop

export default {
  example: figma.code`<MenuDropdown variant="${variant}" size="${size}" options={options} value={value} onChange={setValue} />`,
  imports: ["import { MenuDropdown } from \"@kolkrabbi/kol-component\""],
  id: 'MenuDropdown',
}
