// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=624-43685
// source=packages/dashboards/src/cards/DashStackedBarCard.jsx
// component=DashStackedBarCard
import figma from 'figma'

const instance = figma.selectedInstance
const title = instance.getString('title')
const value = instance.getString('value')
const footerLeft = instance.getString('footerLeft')
const footerRight = instance.getString('footerRight')
// `icon` true is the compact card: an icon at the right, a word and a trend beside the value
const icon = instance.getEnum('icon', { "false": '', "true": ' icon={icon} label={label} trend="up"' })

export default {
  example: figma.code`<DashStackedBarCard title="${title}" value="${value}"${icon} data={data} footerLeft="${footerLeft}" footerRight="${footerRight}" />`,
  imports: ["import { DashStackedBarCard } from \"@kolkrabbi/kol-dashboards\""],
  id: 'DashStackedBarCard',
}
