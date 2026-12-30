// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=717-4672
// source=packages/dashboards/src/layout/DashboardBar.jsx
// component=DashboardBar
import figma from 'figma'

const instance = figma.selectedInstance
// `phone` is not a prop: the bar reads the screen itself

export default {
  example: figma.code`<DashboardBar lead={${instance.getSlot('lead')}}>${instance.getSlot('children')}</DashboardBar>`,
  imports: ["import { DashboardBar } from \"@kolkrabbi/kol-dashboards\""],
  id: 'DashboardBar',
}
