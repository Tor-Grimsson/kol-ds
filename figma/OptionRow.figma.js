// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-63333
// source=packages/component/src/molecules/OptionRow.jsx
// component=OptionRow
import figma from 'figma'

const instance = figma.selectedInstance
// the icon stands in the `leading` slot, so the slot is written while `icon` shows it
const size = instance.getEnum('size', { "xs": ' size="xs"', "sm": ' size="sm"', "md": '', "lg": ' size="lg"' })
const leading = instance.getBoolean('icon') ? figma.code` leading={<>${instance.getSlot('leading')}</>}` : ''
const state = instance.getEnum('state', { "rest": '', "active": ' active', "selected": ' selected', "trail": ' trail', "muted": ' muted', "disabled": ' disabled' })
const label = instance.getString('label')
const hint = instance.getBoolean('hint') ? ` hint="${instance.getString('hintText')}"` : ''
const description = instance.getBoolean('description') ? ` description="${instance.getString('descriptionText')}"` : ''
const trailing = instance.getBoolean('showTrailing') ? figma.code` trailing={<>${instance.getSlot('trailing')}</>}` : ''

export default {
  example: figma.code`<OptionRow${size}${leading} label="${label}"${hint}${description}${trailing}${state} onClick={onClick} />`,
  imports: ["import { OptionRow } from \"@kolkrabbi/kol-component\""],
  id: 'OptionRow',
}
