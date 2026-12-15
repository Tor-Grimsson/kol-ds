// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=78-250
// source=packages/component/src/atoms/Kbd.jsx
// component=Kbd
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from KbdKolbox.figma.js (its retired set 2323:11527): Kbd variant="kolbox"; onAccent on a lit accent row. (F4, 2026-11-19)

const instance = figma.selectedInstance
// size is the `kbd` variable mode on the instance (md · sm), which Code Connect cannot read; md is the default (2026-11-12)
const size = 'md'
const icon = instance.getEnum('icon', { "true": "true", "false": "false" })

export default {
  example: icon === 'true'
    ? figma.code`<Kbd size="${size}" icon="command">K</Kbd>`
    : figma.code`<Kbd size="${size}">K</Kbd>`,
  imports: ["import { Kbd } from \"@kolkrabbi/kol-component\""],
  id: 'Kbd',
}
