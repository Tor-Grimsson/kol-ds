// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=26-13141
// source=packages/component/src/atoms/IconFrame.jsx
// component=IconFrame
import figma from 'figma'

const instance = figma.selectedInstance
// The look, the color and round are set on the instance, which Code Connect cannot read: set `variant` and `radius` by hand.
const size = instance.getEnum('size', { "3xs": "3xs", "xs": "xs", "sm": "sm", "md": "md", "lg": "lg" })
const loader = instance.findInstance('IconLoader')
const swap = loader && loader.type === 'INSTANCE' ? loader.getInstanceSwap('glyph') : null
const name = (swap && typeof swap.codeConnectId === 'function' && swap.codeConnectId()) || 'search'
const xs = size === 'sm' ? '' : ` size="${size}"`

export default {
  example: figma.code`<IconFrame name="${name}"${xs} />`,
  imports: ["import { IconFrame } from \"@kolkrabbi/kol-component\""],
  id: 'IconFrame',
}
