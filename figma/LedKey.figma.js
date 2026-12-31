// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-34579
// source=packages/hardware/src/switches/LedKey.jsx
// component=LedKey
import figma from 'figma'

const instance = figma.selectedInstance
const glyph = (name, fallback) => {
  const swap = instance.getInstanceSwap(name)
  return (swap && typeof swap.codeConnectId === 'function' && swap.codeConnectId()) || fallback
}
const icon = glyph('icon', 'repeat')

export default {
  example: figma.code`<LedKey icon="${icon}" title="${icon}" active={on} onClick={toggle} />`,
  imports: ["import { LedKey } from \"@kolkrabbi/kol-hardware\""],
  id: 'LedKey',
}
