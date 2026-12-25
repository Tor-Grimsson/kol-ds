// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=621-66979
// source=packages/dashboards/src/cards/TaskCard.jsx
// component=TaskCard
import figma from 'figma'

const instance = figma.selectedInstance
const title = instance.getString('title')
const group = instance.getString('group')
const date = instance.getBoolean('showDate') ? ' date={date}' : ''
const chip = instance.getBoolean('showChip') ? ' chip={chip}' : ''
const sm = instance.getEnum('sm', { "false": '', "true": ' size="sm"' })
const selected = instance.getEnum('selected', { "false": '', "true": ' selected' })

export default {
  example: figma.code`<TaskCard${sm} title="${title}" group="${group}"${date}${chip}${selected} done={done} onToggle={setDone} />`,
  imports: ["import { TaskCard } from \"@kolkrabbi/kol-dashboards\""],
  id: 'TaskCard',
}
