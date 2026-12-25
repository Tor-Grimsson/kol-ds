// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-62644
// source=packages/component/src/molecules/AlignmentGrid.jsx
// component=AlignmentGrid
import figma from 'figma'

const instance = figma.selectedInstance
// `trailing` stands after the strips, so it is read on `strips` alone
const strips = instance.getEnum('strips', { "false": '', "true": ' layout="strips"' })
const trailing = strips ? figma.code` trailing={<>${instance.getSlot('trailing')}</>}` : ''

export default {
  example: figma.code`<AlignmentGrid${strips}${trailing} onAlign={align} />`,
  imports: ["import { AlignmentGrid } from \"@kolkrabbi/kol-component\""],
  id: 'AlignmentGrid',
}
