// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=26-2124
// source=packages/component/src/atoms/Switch.jsx
// component=Switch
import figma from 'figma'

const instance = figma.selectedInstance
const variant = instance.getEnum('primary', { "false": '', "true": ' variant="primary"' })
const checked = instance.getEnum('checked', { "false": '', "true": ' checked' })

export default {
  example: figma.code`<Switch${variant}${checked} onChange={setOn} aria-label={label} />`,
  imports: ["import { Switch } from \"@kolkrabbi/kol-component\""],
  id: 'Switch',
}
