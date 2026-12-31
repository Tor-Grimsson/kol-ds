// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-34578
// source=packages/hardware/src/indicators/PatchCableOverlay.jsx
// component=PatchCableOverlay
import figma from 'figma'

const instance = figma.selectedInstance
const pending = instance.getBoolean('pending') ? ' pending={pending}' : ''

export default {
  example: figma.code`<PatchCableOverlay cables={cables}${pending} />`,
  imports: ["import { PatchCableOverlay } from \"@kolkrabbi/kol-hardware\""],
  id: 'PatchCableOverlay',
}
