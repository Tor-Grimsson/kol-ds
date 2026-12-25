// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=26-13070
// source=packages/icons/src/IconLoader.jsx
// component=IconLoader
import figma from 'figma'

const instance = figma.selectedInstance
const glyph = (name, fallback) => {
  const swap = instance.getInstanceSwap(name)
  return (swap && typeof swap.codeConnectId === 'function' && swap.codeConnectId()) || fallback
}
// The glyph is an instance swap whose own Code Connect id is its code name; a solid one swaps `glyph solid`.
// Size is a variable mode on the instance, which Code Connect cannot read: set `size` by hand (16 is the default).
const solid = instance.getEnum('solid', { "false": false, "true": true })
const name = solid ? glyph('glyph solid', 'search') : glyph('glyph', 'search')
const xv = solid ? ' variant="solid"' : ''

export default {
  example: figma.code`<IconLoader name="${name}"${xv} />`,
  imports: ["import { IconLoader } from \"@kolkrabbi/kol-icons\""],
  id: 'IconLoader',
}
