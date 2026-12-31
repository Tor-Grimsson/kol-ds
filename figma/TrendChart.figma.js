// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-18117
// source=packages/dashboards/src/charts/TrendChart.jsx
// component=TrendChart
import figma from 'figma'

export default {
  example: figma.code`<TrendChart metric={metric} series={series} unit="day" period={period} onPick={onPick} />`,
  imports: ["import { TrendChart } from \"@kolkrabbi/kol-dashboards\""],
  id: 'TrendChart',
}
