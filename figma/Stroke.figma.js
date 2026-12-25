// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-48648
// source=packages/component/src/organisms/Stroke.jsx
// component=Stroke
import figma from 'figma'

const instance = figma.selectedInstance
const variant = instance.getEnum('variant', { "rail": '', "settings": ' variant="settings" anchor={anchor} open={open} onClose={close}', "nib": ' variant="nib"' })

export default {
  example: figma.code`<Stroke${variant} value={stroke} onChange={onChange} />`,
  imports: ["import { Stroke } from \"@kolkrabbi/kol-component\""],
  id: 'Stroke',
}
