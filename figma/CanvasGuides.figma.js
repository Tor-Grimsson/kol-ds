// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-25922
// source=packages/component/src/organisms/Canvas.jsx
// component=CanvasGuides
import figma from 'figma'

// `guides` is not read: a slot of lines, the `guides` positions in code

export default {
  example: figma.code`<CanvasGuides containerRef={box} guides={guides} setGuides={setGuides} interactive />`,
  imports: ["import { CanvasGuides } from \"@kolkrabbi/kol-component\""],
  id: 'CanvasGuides',
}
