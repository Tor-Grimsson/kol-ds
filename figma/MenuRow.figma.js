// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=739-25550
// source=packages/component/src/molecules/MenuItem.jsx
// component=MenuRow
import figma from 'figma'

const instance = figma.selectedInstance
const glyph = (name, fallback) => {
  const swap = instance.getInstanceSwap(name)
  return (swap && typeof swap.codeConnectId === 'function' && swap.codeConnectId()) || fallback
}
// in a Menu a row is an entry of `items`; alone it is this
const label = instance.getString('label')
const icon = instance.getBoolean('iconLeft') ? ` iconLeft={<IconLoader name="${glyph('iconLeft glyph', 'file')}" size={16} />}` : ''
const tag = instance.getBoolean('tag') ? ` tag="${instance.getString('tag text')}"` : ''
const kbd = instance.getBoolean('kbd') ? ' kbd="⌘K"' : ''
const check = instance.getBoolean('check') ? ` lead check={${instance.getBoolean('checked')}}` : ''
const flyout = instance.getBoolean('flyout') ? ' flyout' : ''

export default {
  example: figma.code`<MenuRow${icon}${tag}${kbd}${check}${flyout} onClick={onClick}>${label}</MenuRow>`,
  imports: ["import { MenuRow } from \"@kolkrabbi/kol-component\"", "import { IconLoader } from \"@kolkrabbi/kol-icons\""],
  id: 'MenuRow',
}
