// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-18191
// source=packages/component/src/molecules/InputGroup.jsx
// component=InputGroup
import figma from 'figma'

const instance = figma.selectedInstance
const variant = instance.getEnum('linked', { "false": '', "true": ' variant="linked"' })
const inputs = instance.getSlot('inputs')

export default {
  example: figma.code`<InputGroup${variant}>${inputs}</InputGroup>`,
  imports: ["import { InputGroup } from \"@kolkrabbi/kol-component\""],
  id: 'InputGroup',
}
