// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-48044
// source=packages/component/src/organisms/Canvas.jsx
// component=CanvasRuler
import figma from 'figma'

const instance = figma.selectedInstance
// `top` is not read: drawn from the frame's size
// `left` is not read: drawn from the frame's size
const axes = instance.getBoolean('axes both') ? '' : ' axes="h"'
const plain = instance.getEnum('plain', { "false": '', "true": ' variant="plain"' })

export default {
  example: figma.code`<CanvasRuler containerRef={box}${axes}${plain} />`,
  imports: ["import { CanvasRuler } from \"@kolkrabbi/kol-component\""],
  id: 'CanvasRuler',
}
