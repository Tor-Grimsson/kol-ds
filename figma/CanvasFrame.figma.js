// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-25923
// source=packages/component/src/organisms/Canvas.jsx
// component=CanvasFrame
import figma from 'figma'

const instance = figma.selectedInstance
const aspect = instance.getString('aspect')
const children = instance.getSlot('children')

export default {
  example: figma.code`<CanvasFrame aspect="${aspect}">${children}</CanvasFrame>`,
  imports: ["import { CanvasFrame } from \"@kolkrabbi/kol-component\""],
  id: 'CanvasFrame',
}
