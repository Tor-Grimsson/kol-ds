// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=792-8393
// source=packages/component/src/atoms/ConstructionForm.jsx
// component=ConstructionUnitBlock
import figma from 'figma'

const instance = figma.selectedInstance
const gap = instance.getEnum('gap', { "false": '', "true": ' gap' })

export default {
  example: figma.code`<ConstructionUnitBlock x={x} y={y} w={w} h={h} n={n}${gap} />`,
  imports: ["import { ConstructionUnitBlock } from \"@kolkrabbi/kol-component\""],
  id: 'ConstructionUnitBlock',
}
