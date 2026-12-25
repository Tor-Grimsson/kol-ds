// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=620-77794
// source=packages/dashboards/src/cards/Card.jsx
// component=DashboardsCard
import figma from 'figma'

// Named apart from kol-component's Card, which has its own file
const instance = figma.selectedInstance
const children = instance.getSlot('children')
const footer = instance.getSlot('footer')

export default {
  example: figma.code`<Card tabs={tabs} tab={tab} onTab={setTab} controls={controls} onExpand={expand} footLeft={<>${footer}</>}>${children}</Card>`,
  imports: ["import { Card } from \"@kolkrabbi/kol-dashboards\""],
  id: 'DashboardsCard',
}
