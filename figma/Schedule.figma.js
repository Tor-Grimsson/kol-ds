// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-68196
// source=packages/component/src/organisms/Schedule.jsx
// component=Schedule
import figma from 'figma'

const instance = figma.selectedInstance
// `weeks` is not read: drawn from `events`
// `meta` is not read: an event's own `meta`
// `empty` is not read: there when the period has no events
// `emptyText` is not read: the part's own words
const at = instance.getEnum('view', { "day": 'day', "week": 'week', "month": 'month', "timeline": 'timeline' })
// one view has no bar over it
const views = instance.getBoolean('bar') ? ` view="${at}" onView={setView}` : ` views={['${at}']}`

export default {
  example: figma.code`<Schedule${views} events={events} />`,
  imports: ["import { Schedule } from \"@kolkrabbi/kol-component\""],
  id: 'Schedule',
}
