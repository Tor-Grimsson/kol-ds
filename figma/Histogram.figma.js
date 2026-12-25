// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=614-3549
// source=packages/dashboards/src/charts/Histogram.jsx
// component=Histogram
import figma from 'figma'

const instance = figma.selectedInstance
const current = instance.getEnum('current', { "false": '', "true": ' current={range}' })

export default {
  example: figma.code`<Histogram data={data}${current} />`,
  imports: ["import { Histogram } from \"@kolkrabbi/kol-dashboards\""],
  id: 'Histogram',
}
