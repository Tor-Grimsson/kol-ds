// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=26-1766
// source=packages/component/src/atoms/Button.jsx
// component=Button
import figma from 'figma'

const instance = figma.selectedInstance
const glyph = (name, fallback) => {
  const swap = instance.getInstanceSwap(name)
  return (swap && typeof swap.codeConnectId === 'function' && swap.codeConnectId()) || fallback
}
// Size and corner are variable modes on the instance, which Code Connect cannot read: set `size` and `radius` by hand.
const variant = instance.getEnum('variant', { primary: 'primary', accent: 'accent', secondary: 'secondary', outline: 'outline', ghost: 'ghost', danger: 'danger', text: 'text', inverse: 'inverse' })
const only = glyph('iconOnly glyph', 'search')
const lead = instance.getBoolean('showLeading') ? figma.code`<>${instance.getSlot('leading')}</> ` : ''
const trail = instance.getBoolean('showTrailing') ? figma.code` <>${instance.getSlot('trailing')}</>` : ''
const left = instance.getBoolean('iconLeft') ? ` iconLeft="${glyph('iconLeft glyph', 'search')}"` : instance.getBoolean('chevronLeft') ? ` iconLeft="${glyph('chevronLeft glyph', 'chevron-left')}"` : ''
const right = instance.getBoolean('iconRight') ? ` iconRight="${glyph('iconRight glyph', 'arrow-right')}"` : instance.getBoolean('chevron') ? ` iconRight="${glyph('chevron glyph', 'chevron-down')}"` : ''

export default {
  example: instance.getBoolean('iconOnly')
    ? figma.code`<Button variant="${variant}" iconOnly="${only}" aria-label="${only}" />`
    : figma.code`<Button variant="${variant}"${left}${right}>${lead}${instance.getString('label')}${trail}</Button>`,
  imports: ["import { Button } from \"@kolkrabbi/kol-component\""],
  id: 'Button',
}
