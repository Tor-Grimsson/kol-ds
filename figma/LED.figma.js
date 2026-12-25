// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=26-2392
// source=packages/hardware/src/indicators/LED.jsx
// component=LED
import figma from 'figma'

const instance = figma.selectedInstance
const size = instance.getEnum('md', { "false": '', "true": ' size="md"' })

export default {
  example: figma.code`<LED${size} active={on} />`,
  imports: ["import { LED } from \"@kolkrabbi/kol-hardware\""],
  id: 'LED',
}
