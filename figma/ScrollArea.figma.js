// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-19196
// source=packages/component/src/molecules/ScrollArea.jsx
// component=ScrollArea
import figma from 'figma'

const instance = figma.selectedInstance
const horizontal = instance.getEnum('horizontal', { "false": '', "true": ' horizontal' })
const fade = instance.getBoolean('fade') ? '' : ' fade={false}'
const children = instance.getSlot('children')

export default {
  example: figma.code`<ScrollArea${horizontal}${fade} className="h-72 w-48">${children}</ScrollArea>`,
  imports: ["import { ScrollArea } from \"@kolkrabbi/kol-component\""],
  id: 'ScrollArea',
}
