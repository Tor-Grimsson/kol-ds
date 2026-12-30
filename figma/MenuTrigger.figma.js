// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=692-161
// source=packages/component/src/molecules/Menu.jsx
// component=MenuTrigger
import figma from 'figma'
// kolbox: the `kolbox dark` and `kolbox light` modes of the library's kol-color collection on this set; in code the kolbox theme (`data-theme-variant="kolbox"`). Code Connect cannot read a mode, so one example serves both themes.

const instance = figma.selectedInstance
const leading = instance.getBoolean('showLeading') ? figma.code` leading={<>${instance.getSlot('leading')}</>}` : ''

const chevron = instance.getEnum('chevron', { "false": '', "true": ' chevron' })

export default {
  example: figma.code`<MenuTrigger${chevron}${leading}>{label}</MenuTrigger>`,
  imports: ["import { MenuTrigger } from \"@kolkrabbi/kol-component\""],
  id: 'MenuTrigger',
}
