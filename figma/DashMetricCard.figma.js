// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=620-78034
// source=packages/dashboards/src/cards/DashMetricCard.jsx
// component=DashMetricCard
import figma from 'figma'

const instance = figma.selectedInstance
const label = instance.getString('label')
const value = instance.getString('value')
const delta = instance.getString('delta')
const metrics = instance.getEnum('metrics', { "false": "one", "true": "many" })
const sparkline = instance.getBoolean('showSparkline') ? figma.code` sparkline={<>${instance.getSlot('sparkline')}</>}` : ''

export default {
  example: metrics === 'many'
    ? figma.code`<DashMetricCard metrics={metrics} />`
    : figma.code`<DashMetricCard label="${label}" value="${value}" delta="${delta}"${sparkline} />`,
  imports: ["import { DashMetricCard } from \"@kolkrabbi/kol-dashboards\""],
  id: 'DashMetricCard',
}
