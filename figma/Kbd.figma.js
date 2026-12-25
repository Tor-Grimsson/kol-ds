// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=26-2051
// source=packages/component/src/atoms/Kbd.jsx
// component=Kbd
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from KbdKolbox.figma.js (its retired set 2323:11527): Kbd variant="kolbox"; onAccent on a lit accent row. (F4, 2026-11-19)

const instance = figma.selectedInstance
// Size is a variable mode on the instance, which Code Connect cannot read: set `size` by hand (md is the default).
const accent = instance.getEnum('onAccent', { "false": '', "true": ' onAccent' })

export default {
  example: figma.code`<Kbd${accent}>K</Kbd>`,
  imports: ["import { Kbd } from \"@kolkrabbi/kol-component\""],
  id: 'Kbd',
}
