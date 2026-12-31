// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=739-25563
// source=packages/component/src/molecules/FieldSet.jsx
// component=FieldGroup
import figma from 'figma'

const instance = figma.selectedInstance
const children = instance.getSlot('children')

export default {
  example: figma.code`<FieldGroup>${children}</FieldGroup>`,
  imports: ["import { FieldGroup } from \"@kolkrabbi/kol-component\""],
  id: 'FieldGroup',
}
