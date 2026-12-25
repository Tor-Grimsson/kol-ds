// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-17295
// source=packages/component/src/molecules/ButtonExpand.jsx
// component=ButtonExpand
import figma from 'figma'

const instance = figma.selectedInstance
// icon, label and variant are props the master draws fixed: set them by hand
const children = instance.getSlot('children')
const open = instance.getEnum('open', { "false": '', "true": ' open onOpenChange={setOpen}' })

export default {
  example: figma.code`<ButtonExpand icon="search" label="Search"${open}>${children}</ButtonExpand>`,
  imports: ["import { ButtonExpand } from \"@kolkrabbi/kol-component\""],
  id: 'ButtonExpand',
}
