// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=26-2153
// source=packages/component/src/atoms/Divider.jsx
// component=Divider
import figma from 'figma'

const instance = figma.selectedInstance
const variant = instance.getEnum('vertical', { "false": "horizontal", "true": "vertical" })

export default {
  example: figma.code`<Divider variant="${variant}" />`,
  imports: ["import { Divider } from \"@kolkrabbi/kol-component\""],
  id: 'Divider',
}
