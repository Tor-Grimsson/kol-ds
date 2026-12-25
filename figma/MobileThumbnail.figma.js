// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=618-33427
// source=packages/component/src/atoms/MobileThumbnail.jsx
// component=MobileThumbnail
import figma from 'figma'

const instance = figma.selectedInstance
const glyph = (name, fallback) => {
  const swap = instance.getInstanceSwap(name)
  return (swap && typeof swap.codeConnectId === 'function' && swap.codeConnectId()) || fallback
}
const wide = instance.getEnum('wide', { "false": '', "true": ' wide' })
const folder = instance.getEnum('folder', { "false": "file", "true": "folder" })
const icon = glyph('icon glyph', 'file')

export default {
  example: folder === 'folder'
    ? figma.code`<MobileThumbnail folder${wide} />`
    : figma.code`<MobileThumbnail src={src} glyph="${icon}"${wide} />`,
  imports: ["import { MobileThumbnail } from \"@kolkrabbi/kol-component\""],
  id: 'MobileThumbnail',
}
