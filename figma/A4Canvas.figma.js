// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=792-8298
// source=packages/component/src/organisms/A4Canvas.jsx
// component=A4Canvas
import figma from 'figma'

const instance = figma.selectedInstance
const children = instance.getSlot('children')

export default {
  example: figma.code`<A4Canvas>${children}</A4Canvas>`,
  imports: ["import { A4Canvas } from \"@kolkrabbi/kol-component\""],
  id: 'A4Canvas',
}
