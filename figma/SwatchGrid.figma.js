// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-30047
// source=packages/component/src/molecules/SwatchGrid.jsx
// component=SwatchGrid
import figma from 'figma'

// SwatchGrid (new with kolbox). (F4, 2026-11-19)
const example = figma.code`<SwatchGrid colors={colors} />`

export default {
  example,
  imports: ["import { SwatchGrid } from \"@kolkrabbi/kol-component\""],
  id: 'SwatchGrid',
  metadata: { nestable: true },
}
