// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=26-1975
// source=packages/component/src/atoms/Toggle.jsx
// component=Toggle
import figma from 'figma'

const instance = figma.selectedInstance
const glyph = (name, fallback) => {
  const swap = instance.getInstanceSwap(name)
  return (swap && typeof swap.codeConnectId === 'function' && swap.codeConnectId()) || fallback
}
// Size and corner are variable modes on the instance, which Code Connect cannot read: set `size` by hand.
const icon = glyph('icon glyph', 'bookmark')
const variant = instance.getEnum('variant', { "ghost": '', "primary": ' variant="primary"', "plain": ' variant="plain"' })
const alone = instance.getEnum('iconOnly', { "false": false, "true": true })
const beside = !alone && instance.getBoolean('icon') ? ` icon="${icon}"` : ''

export default {
  example: alone
    ? figma.code`<Toggle${variant} icon="${icon}" label="${icon}" pressed={on} onChange={setOn} />`
    : figma.code`<Toggle${variant}${beside} pressed={on} onChange={setOn}>${instance.getString('label')}</Toggle>`,
  imports: ["import { Toggle } from \"@kolkrabbi/kol-component\""],
  id: 'Toggle',
}
