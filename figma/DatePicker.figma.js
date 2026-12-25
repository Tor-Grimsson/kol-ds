// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-28988
// source=packages/component/src/organisms/DatePicker.jsx
// component=DatePicker
import figma from 'figma'

// `open` is not read: state
// `panel` is not read: drawn from `groups` and `date`

export default {
  example: figma.code`<DatePicker date={date} onDate={setDate} />`,
  imports: ["import { DatePicker } from \"@kolkrabbi/kol-component\""],
  id: 'DatePicker',
}
