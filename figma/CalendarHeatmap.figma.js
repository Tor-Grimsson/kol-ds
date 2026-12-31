// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-18120
// source=packages/dashboards/src/charts/Heatmap.jsx
// component=CalendarHeatmap
import figma from 'figma'

export default {
  example: figma.code`<CalendarHeatmap days={days} end={end} weeks={26} label="deploys" />`,
  imports: ["import { CalendarHeatmap } from \"@kolkrabbi/kol-dashboards\""],
  id: 'CalendarHeatmap',
}
