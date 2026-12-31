// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=739-25564
// source=packages/component/src/molecules/FieldSet.jsx
// component=FieldSet
import figma from 'figma'

const instance = figma.selectedInstance
const children = instance.getSlot('children')

export default {
  example: figma.code`<FieldSet>${children}</FieldSet>`,
  imports: ["import { FieldSet } from \"@kolkrabbi/kol-component\""],
  id: 'FieldSet',
}
