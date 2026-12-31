// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=792-8359
// source=packages/component/src/atoms/ConstructionForm.jsx
// component=ConstructionAnchor
import figma from 'figma'

const instance = figma.selectedInstance
const corner = instance.getEnum('corner', { "false": '', "true": ' corner' })

export default {
  example: figma.code`<ConstructionAnchor x={x} y={y}${corner} />`,
  imports: ["import { ConstructionAnchor } from \"@kolkrabbi/kol-component\""],
  id: 'ConstructionAnchor',
}
