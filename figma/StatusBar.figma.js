// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=620-69188
// source=packages/component/src/organisms/StatusBar.jsx
// component=StatusBar
import figma from 'figma'

const instance = figma.selectedInstance
const left = instance.getString('left')
const children = instance.getSlot('children')
const page = instance.getEnum('page', { "false": '', "true": ' variant="page"' })

export default {
  example: figma.code`<StatusBar${page} left="${left}">${children}</StatusBar>`,
  imports: ["import { StatusBar } from \"@kolkrabbi/kol-component\""],
  id: 'StatusBar',
}
