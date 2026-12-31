// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=739-25566
// source=packages/component/src/molecules/FieldSet.jsx
// component=FieldSeparator
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: instance.getBoolean('children')
    ? figma.code`<FieldSeparator>${instance.getString('words')}</FieldSeparator>`
    : figma.code`<FieldSeparator />`,
  imports: ["import { FieldSeparator } from \"@kolkrabbi/kol-component\""],
  id: 'FieldSeparator',
}
