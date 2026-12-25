// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-65008
// source=packages/shell/src/FloatActionMenu.jsx
// component=FloatActionMenu
import figma from 'figma'

const instance = figma.selectedInstance
const icon = instance.getEnum('more', { "true": '', "false": ' icon="plus"' })

export default {
  example: figma.code`<FloatActionMenu actions={actions}${icon} />`,
  imports: ["import { FloatActionMenu } from \"@kolkrabbi/kol-shell\""],
  id: 'FloatActionMenu',
}
