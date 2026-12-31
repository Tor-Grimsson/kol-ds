// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=743-12120
// source=packages/component/src/organisms/RailSections.jsx
// component=RailPosition
import figma from 'figma'

export default {
  example: figma.code`<RailPosition x={x} y={y} rotation={rotation} onX={setX} onY={setY} onRotation={setRotation} onAlign={align} />`,
  imports: ["import { RailPosition } from \"@kolkrabbi/kol-component\""],
  id: 'RailPosition',
}
