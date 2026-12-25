// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-18346
// source=packages/component/src/molecules/LabeledControl.jsx
// component=LabeledControl
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from LabeledControlKolbox.figma.js (its retired set 2323:12093): LabeledControl variant="kolbox": label and control slots. (F4, 2026-11-19)

const instance = figma.selectedInstance
// two slots, nothing baked: `label` (default: the label text, any node fits) and `control`
const horizontal = instance.getEnum('horizontal', { "false": '', "true": ' horizontal' })
const size = instance.getEnum('md', { "false": '', "true": ' size="md"' })
const first = instance.getEnum('controlFirst', { "false": '', "true": ' controlFirst' })
const variant = instance.getEnum('panel', { "false": '', "true": ' variant="panel"' })
const description = instance.getBoolean('showDescription') ? ` description="${instance.getString('description')}"` : ''
const error = instance.getBoolean('error') ? ' error={error}' : ''
const label = instance.getSlot('label')
const control = instance.getSlot('control')

export default {
  example: figma.code`<LabeledControl${variant}${size}${horizontal}${first} label={<>${label}</>}${description}${error}>
  ${control}
</LabeledControl>`,
  imports: ["import { LabeledControl } from \"@kolkrabbi/kol-component\""],
  id: 'LabeledControl',
}
