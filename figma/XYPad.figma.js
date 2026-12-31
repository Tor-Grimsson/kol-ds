// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-34580
// source=packages/component/src/atoms/XYPad.jsx
// component=XYPad
import figma from 'figma'

const instance = figma.selectedInstance
// `pad` is not read: drawn from `xValue` and `yValue`
const xl = instance.getString('xLabel')
const yl = instance.getString('yLabel')

export default {
  example: figma.code`<XYPad xLabel="${xl}" yLabel="${yl}" xValue={x} yValue={y} onChange={setPoint} />`,
  imports: ["import { XYPad } from \"@kolkrabbi/kol-component\""],
  id: 'XYPad',
}
