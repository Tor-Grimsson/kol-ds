// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-40003
// source=packages/shell/src/PhoneScreen.jsx
// component=PhoneHero
import figma from 'figma'

const instance = figma.selectedInstance
const glyph = (name, fallback) => {
  const swap = instance.getInstanceSwap(name)
  return (swap && typeof swap.codeConnectId === 'function' && swap.codeConnectId()) || fallback
}
export default {
  example: figma.code`<PhoneHero icon="${glyph('icon', 'clock')}" />`,
  imports: ["import { PhoneHero } from \"@kolkrabbi/kol-shell\""],
  id: 'PhoneHero',
}
