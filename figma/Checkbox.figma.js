// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=26-2092
// source=packages/component/src/atoms/Checkbox.jsx
// component=Checkbox
import figma from 'figma'

const instance = figma.selectedInstance
const checked = instance.getEnum('checked', { "false": '', "true": ' checked' })

export default {
  example: figma.code`<Checkbox${checked} onChange={setChecked} aria-label={label} />`,
  imports: ["import { Checkbox } from \"@kolkrabbi/kol-component\""],
  id: 'Checkbox',
}
