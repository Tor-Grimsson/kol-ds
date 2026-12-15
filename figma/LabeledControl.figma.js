// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=22-34
// source=packages/component/src/molecules/LabeledControl.jsx
// component=LabeledControl
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`) (`variant="kolbox"` left in kol-component 0.442.0). Code Connect cannot read a mode, so one example serves both themes.
// folded 2026-12-06 from LabeledControlKolbox.figma.js (its retired set 2323:12093): LabeledControl variant="kolbox": label and control slots. (F4, 2026-11-19)
// two slots, nothing baked (plan-2026-11-12-float-rails-figma W7): `label` (default: the label text, any node fits) and `control`
const instance = figma.selectedInstance
const variant = instance.getEnum('variant', { "default": "default", "panel": "panel", "settings": "settings" })
const horizontal = instance.getEnum('horizontal', { "true": true, "false": false })
const labelWidth = instance.getEnum('labelWidth', { "48": "48", "74": "74", "160": "160", "auto": "auto" })
const label = instance.getSlot('label')
const control = instance.getSlot('control')
const v = variant === 'default' ? '' : ` variant="${variant}"`
// float's column is --kol-float-label-w (110) by default; default's is 48
const defaultW = variant === 'float' ? '110' : variant === 'settings' ? 'auto' : '48'
const w = !horizontal || labelWidth === defaultW ? '' : labelWidth === 'auto' ? ' labelWidth="auto"' : ` labelWidth={${labelWidth}}`

export default {
  example: figma.code`<LabeledControl${v}${horizontal ? ' horizontal' : ''} label={${label}}${w}>
  ${control}
</LabeledControl>`,
  imports: ["import { LabeledControl } from \"@kolkrabbi/kol-component\""],
  id: 'LabeledControl',
}
