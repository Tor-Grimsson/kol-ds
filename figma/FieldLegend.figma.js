// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=739-25565
// source=packages/component/src/molecules/FieldSet.jsx
// component=FieldLegend
import figma from 'figma'

const instance = figma.selectedInstance
const label = instance.getString('label')

export default {
  example: figma.code`<FieldLegend>${label}</FieldLegend>`,
  imports: ["import { FieldLegend } from \"@kolkrabbi/kol-component\""],
  id: 'FieldLegend',
}
