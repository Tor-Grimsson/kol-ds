// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-18116
// source=packages/dashboards/src/charts/LineChart.jsx
// component=LineChart
import figma from 'figma'

// float is a theme (a kol-color mode) since 2026-12-02, no longer a property
const variant = "default"

export default {
  example: variant === 'float'
    ? figma.code`<LineChart variant="float" series={series} tabs={tabs} tab={tab} onTab={setTab} legend={legend} interval="Daily" yLabels={yLabels} xLabels={xLabels} peak={18} />`
    : figma.code`<LineChart series={series} height={220} showArea xLabels={xLabels} yLabels={yLabels} />`,
  imports: ["import { LineChart } from \"@kolkrabbi/kol-dashboards\""],
  id: 'LineChart',
}
