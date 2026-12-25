// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=26-2308
// source=packages/component/src/atoms/FunctionPlot.jsx
// component=FunctionPlot
import figma from 'figma'

const instance = figma.selectedInstance
// `drawing` is not read: drawn from `fn` or `samples`
// `min` is not read: written from `fn`, or the `min` you set
// `max` is not read: written from `fn`, or the `max` you set
const labels = instance.getBoolean('labels') ? '' : ' labels={false}'
const cursor = instance.getEnum('cursor', { "false": '', "true": ' cursor={u}' })

export default {
  example: figma.code`<FunctionPlot fn={(x) => Math.sin(x * Math.PI * 2)}${cursor}${labels} />`,
  imports: ["import { FunctionPlot } from \"@kolkrabbi/kol-component\""],
  id: 'FunctionPlot',
}
