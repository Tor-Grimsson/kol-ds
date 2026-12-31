// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=739-25560
// source=packages/component/src/utilities/Popover.jsx
// component=PopoverLayer
import figma from 'figma'

const instance = figma.selectedInstance
const content = instance.getSlot('content')

export default {
  example: figma.code`<PopoverLayer anchor={anchor} open={open} onClose={close}>${content}</PopoverLayer>`,
  imports: ["import { PopoverLayer } from \"@kolkrabbi/kol-component\""],
  id: 'PopoverLayer',
}
