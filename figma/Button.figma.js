// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=3700-5959
// source=packages/component/src/atoms/Button.jsx
// component=Button
import figma from 'figma'

// Size and corner are variable modes on the instance, which Code Connect cannot read: set `size` and `radius` by hand.
const instance = figma.selectedInstance
// The set in Figma still has the old names: its primary is the code's inverse, its secondary the code's primary (plan W6 6.5).
const variant = instance.getEnum('variant', { primary: 'inverse', accent: 'accent', secondary: 'primary', outline: 'outline', ghost: 'ghost', danger: 'danger', text: 'text' })
const disabled = instance.getEnum('state', { rest: '', hover: '', disabled: ' disabled' })
const glyph = (name, fallback) => {
  const swap = instance.getInstanceSwap(name)
  return (swap && typeof swap.codeConnectId === 'function' && swap.codeConnectId()) || fallback
}
const only = glyph('iconOnly glyph', 'search')
const left = instance.getBoolean('chevron') ? ' iconLeft="chevron-down"' : instance.getBoolean('iconLeft') ? ` iconLeft="${glyph('iconLeft glyph', 'search')}"` : ''
const right = instance.getBoolean('iconRight') ? ` iconRight="${glyph('iconRight glyph', 'arrow-right')}"` : ''

export default {
  example: instance.getBoolean('iconOnly')
    ? figma.code`<Button variant="${variant}" iconOnly="${only}" aria-label="${only}"${disabled} />`
    : figma.code`<Button variant="${variant}"${left}${right}${disabled}>${instance.getString('label')}</Button>`,
  imports: ["import { Button } from \"@kolkrabbi/kol-component\""],
  id: 'Button',
}
