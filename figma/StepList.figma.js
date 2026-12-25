// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-18329
// source=packages/component/src/molecules/StepList.jsx
// component=StepList
import figma from 'figma'

const instance = figma.selectedInstance
// `items` is not read: a slot of rows, the `items` list in code
const variant = instance.getEnum('rail', { "false": '', "true": ' variant="rail"' })
const add = instance.getBoolean('add') ? ' onAdd={add}' : ''

export default {
  example: figma.code`<StepList${variant} items={steps} activeIndex={open} onSelect={setOpen} onMove={move} onRemove={remove}${add} />`,
  imports: ["import { StepList } from \"@kolkrabbi/kol-component\""],
  id: 'StepList',
}
