// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=454-24977
// source=packages/component/src/molecules/MenuItem.jsx
// component=MenuItem
import figma from 'figma'

const instance = figma.selectedInstance
const label = instance.getString('label')
const caret = instance.getBoolean('caret') ? '' : ' caret={false}'
const open = instance.getEnum('open', { "false": '', "true": ' defaultOpen' })

export default {
  example: figma.code`<MenuItem label="${label}"${caret}${open}>
  <MenuRow onClick={onClick}>Text</MenuRow>
</MenuItem>`,
  imports: ["import { MenuItem, MenuRow } from \"@kolkrabbi/kol-component\""],
  id: 'MenuItem',
}
