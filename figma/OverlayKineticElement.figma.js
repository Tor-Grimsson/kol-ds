// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=792-8650
// source=packages/component/src/utilities/OverlayKineticElement.jsx
// component=OverlayKineticElement
import figma from 'figma'

export default {
  example: figma.code`<OverlayKineticElement box={box} frameRef={frameRef} moving={moving} onSurfaceDown={move} onCornerDown={resize} />`,
  imports: ["import { OverlayKineticElement } from \"@kolkrabbi/kol-component\""],
  id: 'OverlayKineticElement',
}
