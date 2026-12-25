// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=26-1749
// source=packages/component/src/atoms/ButtonBase.jsx
// component=ButtonBase
import figma from 'figma'

const instance = figma.selectedInstance
const glyph = (name, fallback) => {
  const swap = instance.getInstanceSwap(name)
  return (swap && typeof swap.codeConnectId === 'function' && swap.codeConnectId()) || fallback
}
// `focus` is not read: state
const icon = instance.getBoolean('icon') ? ` icon="${glyph('icon glyph', 'search')}"` : ''
const label = instance.getString('label')

export default {
  example: figma.code`<ButtonBase${icon} onClick={onClick}>${label}</ButtonBase>`,
  imports: ["import { ButtonBase } from \"@kolkrabbi/kol-component\""],
  id: 'ButtonBase',
}
