// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-30042
// source=packages/component/src/organisms/SpectrumControls.jsx
// component=SBSquare
import figma from 'figma'

export default {
  example: figma.code`<SBSquare hue={hue} sat={sat} val={val} onChange={setSquare} />`,
  imports: ["import { SBSquare } from \"@kolkrabbi/kol-component\""],
  id: 'SBSquare',
}
