// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=672-25364
// source=packages/component/src/molecules/NavGroup.jsx
// component=NavGroup
import figma from 'figma'

const instance = figma.selectedInstance
// the label, icon and count are set on the exposed NavRow inside
const size = instance.getEnum('size', { "sm": '', "xs": ' size="xs"', "md": ' size="md"' })
const open = instance.getEnum('open', { "true": '', "false": ' defaultOpen={false}' })

export default {
  example: figma.code`<NavGroup label={label}${size}${open}>${instance.getSlot('rows')}</NavGroup>`,
  imports: ["import { NavGroup } from \"@kolkrabbi/kol-component\""],
  id: 'NavGroup',
}
