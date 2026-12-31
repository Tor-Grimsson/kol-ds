// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=792-8766
// source=packages/component/src/utilities/OverlayShapeHandles.jsx
// component=OverlayShapeHandles
import figma from 'figma'

const instance = figma.selectedInstance
const lines = instance.getEnum('lines', { "false": '', "true": ' lines' })

export default {
  example: figma.code`<OverlayShapeHandles dots={dots} scale={scale} onDotDown={down}${lines} />`,
  imports: ["import { OverlayShapeHandles } from \"@kolkrabbi/kol-component\""],
  id: 'OverlayShapeHandles',
}
