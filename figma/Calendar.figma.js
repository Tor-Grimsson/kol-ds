// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-29003
// source=packages/component/src/molecules/Calendar.jsx
// component=Calendar
import figma from 'figma'

// `title` is not read: the month shown, from `value` or `defaultMonth`

export default {
  example: figma.code`<Calendar value={date} onChange={setDate} />`,
  imports: ["import { Calendar } from \"@kolkrabbi/kol-component\""],
  id: 'Calendar',
}
