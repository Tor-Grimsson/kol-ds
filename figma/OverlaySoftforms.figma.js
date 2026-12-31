// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=792-8807
// source=packages/component/src/utilities/OverlaySoftforms.jsx
// component=OverlaySoftforms
import figma from 'figma'

const instance = figma.selectedInstance
const frame = instance.getEnum('frame', { "false": '', "true": ' frame' })

export default {
  example: figma.code`<OverlaySoftforms box={box}${frame} onPointerDown={down} onPointerMove={move} onPointerUp={up} />`,
  imports: ["import { OverlaySoftforms } from \"@kolkrabbi/kol-component\""],
  id: 'OverlaySoftforms',
}
