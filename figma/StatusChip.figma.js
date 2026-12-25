// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=620-61558
// source=packages/component/src/molecules/FieldRow.jsx
// component=StatusChip
import figma from 'figma'

const instance = figma.selectedInstance
const label = instance.getString('label')

export default {
  example: figma.code`<StatusChip value="${label}" options={options} onChange={setStatus} />`,
  imports: ["import { StatusChip } from \"@kolkrabbi/kol-component\""],
  id: 'StatusChip',
}
