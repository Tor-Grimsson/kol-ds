// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=621-56975
// source=packages/component/src/molecules/MenuItem.jsx
// component=MenuFlyout
import figma from 'figma'

const instance = figma.selectedInstance
const glyph = (name, fallback) => {
  const swap = instance.getInstanceSwap(name)
  return (swap && typeof swap.codeConnectId === 'function' && swap.codeConnectId()) || fallback
}
const label = instance.getString('label')
const icon = glyph('icon glyph', 'settings-sliders')
// `open` is not read: state

export default {
  example: figma.code`<MenuFlyout iconLeft={<IconLoader name="${icon}" size={16} />} label="${label}">{items}</MenuFlyout>`,
  imports: ["import { MenuFlyout } from \"@kolkrabbi/kol-component\"", "import { IconLoader } from \"@kolkrabbi/kol-icons\""],
  id: 'MenuFlyout',
}
