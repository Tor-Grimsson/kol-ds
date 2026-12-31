// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-18118
// source=packages/dashboards/src/cards/ChartHead.jsx
// component=ChartHead
import figma from 'figma'

export default {
  example: figma.code`<ChartHead title={title} view={view} views={views} onView={setView} seriesOptions={series} picked={picked} onPicked={setPicked} />`,
  imports: ["import { ChartHead } from \"@kolkrabbi/kol-dashboards\""],
  id: 'ChartHead',
}
