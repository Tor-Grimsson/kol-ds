// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=26-2532
// source=packages/component/src/atoms/ConstructionForm.jsx
// component=ConstructionDimension
import figma from 'figma'

const instance = figma.selectedInstance
// `upright` is not a prop: the line stands when its two points do
const n = instance.getString('n')
const to = instance.getEnum('upright', { "false": 'x2={x + length} y2={y}', "true": 'x2={x} y2={y + length}' })

export default {
  example: figma.code`<ConstructionDimension x1={x} y1={y} ${to} n="${n}" />`,
  imports: ["import { ConstructionDimension } from \"@kolkrabbi/kol-component\""],
  id: 'ConstructionDimension',
}
