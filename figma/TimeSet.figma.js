// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=624-45430
// source=packages/component/src/organisms/TimeSet.jsx
// component=TimeSet
import figma from 'figma'

const instance = figma.selectedInstance
const view = instance.getEnum('view', { "timeline": "timeline", "month": "month", "week": "week", "day": "day" })

export default {
  example: figma.code`<TimeSet milestones={milestones} view="${view}" />`,
  imports: ["import { TimeSet } from \"@kolkrabbi/kol-component\""],
  id: 'TimeSet',
}
