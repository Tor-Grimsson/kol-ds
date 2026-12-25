// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=26-2163
// source=packages/component/src/atoms/Badge.jsx
// component=Badge
import figma from 'figma'

const instance = figma.selectedInstance
const glyph = (name, fallback) => {
  const swap = instance.getInstanceSwap(name)
  return (swap && typeof swap.codeConnectId === 'function' && swap.codeConnectId()) || fallback
}
// The look is a variable mode on the instance, which Code Connect cannot read: set `variant` by hand.
const size = instance.getEnum('size', { "xs": "xs", "sm": "sm", "md": "md", "lg": "lg" })
const label = instance.getString('label')
const xs = size === 'md' ? '' : ` size="${size}"`
const xi = instance.getBoolean('icon') ? ` icon="${glyph('icon glyph', 'check')}"` : ''

export default {
  example: figma.code`<Badge${xs}${xi}>${label}</Badge>`,
  imports: ["import { Badge } from \"@kolkrabbi/kol-component\""],
  id: 'Badge',
}
