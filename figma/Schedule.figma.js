// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-68196
// source=packages/component/src/organisms/Schedule.jsx
// component=Schedule
import figma from 'figma'

const instance = figma.selectedInstance
// `weeks` is not read: drawn from `events`
const at = instance.getEnum('view', { "day": 'day', "week": 'week', "month": 'month', "timeline": 'timeline' })
// one view has no bar over it
const views = instance.getBoolean('bar') ? ` view="${at}" onView={setView}` : ` views={['${at}']}`
const now = instance.getBoolean('now') ? ' now="11:20"' : ''

export default {
  example: figma.code`<Schedule${views} events={events}${now} />`,
  imports: ["import { Schedule } from \"@kolkrabbi/kol-component\""],
  id: 'Schedule',
}
