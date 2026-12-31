// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=792-8844
// source=packages/component/src/organisms/SpectrumControls.jsx
// component=WheelTriangle
import figma from 'figma'

export default {
  example: figma.code`<WheelTriangle hue={hue} sat={sat} val={val} onChangeHue={setHue} onChangeSV={setSV} />`,
  imports: ["import { WheelTriangle } from \"@kolkrabbi/kol-component\""],
  id: 'WheelTriangle',
}
