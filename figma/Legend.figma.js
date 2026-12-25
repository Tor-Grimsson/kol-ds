// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=614-3492
// source=packages/dashboards/src/charts/Legend.jsx
// component=Legend
import figma from 'figma'

const instance = figma.selectedInstance
const dots = instance.getEnum('dots', { "false": "line", "true": "dots" })

export default {
  example: dots === 'dots'
    ? figma.code`<Legend variant="dots" items={[{ label: 'This month', color }, { label: 'Last month', color }]} />`
    : figma.code`<Legend items={[{ label: 'This period' }, { label: 'Previous period', dashed: true }]} interval="Daily" />`,
  imports: ["import { Legend } from \"@kolkrabbi/kol-dashboards\""],
  id: 'Legend',
}
