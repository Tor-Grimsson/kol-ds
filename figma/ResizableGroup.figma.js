// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-19094
// source=packages/component/src/molecules/Resizable.jsx
// component=ResizableGroup
import figma from 'figma'

const instance = figma.selectedInstance
const direction = instance.getEnum('vertical', { "false": '', "true": ' direction="vertical"' })
const children = instance.getSlot('children')

export default {
  example: figma.code`<ResizableGroup${direction}>${children}</ResizableGroup>`,
  imports: ["import { ResizableGroup } from \"@kolkrabbi/kol-component\""],
  id: 'ResizableGroup',
}
