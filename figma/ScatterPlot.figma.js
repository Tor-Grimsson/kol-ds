// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-67485
// source=packages/dashboards/src/charts/ScatterPlot.jsx
// component=ScatterPlot
import figma from 'figma'

export default {
  example: figma.code`<ScatterPlot data={data} maxX={200} maxY={3000} xLabels={xLabels} yLabels={yLabels} />`,
  imports: ["import { ScatterPlot } from \"@kolkrabbi/kol-dashboards\""],
  id: 'ScatterPlot',
}
