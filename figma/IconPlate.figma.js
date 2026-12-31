// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=792-8589
// source=packages/component/src/atoms/IconPlate.jsx
// component=IconPlate
import figma from 'figma'

const instance = figma.selectedInstance
const ground = instance.getEnum('dark', { "false": '', "true": ' ground="dark"' })
const guide = instance.getEnum('guide', { "false": '', "true": ' guide' })

export default {
  example: figma.code`<IconPlate${ground}${guide}>{icon}</IconPlate>`,
  imports: ["import { IconPlate } from \"@kolkrabbi/kol-component\""],
  id: 'IconPlate',
}
