// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=26-2243
// source=packages/component/src/atoms/FileIcon.jsx
// component=FileIcon
import figma from 'figma'

const instance = figma.selectedInstance
// FileIcon: the page, its fold, the kind's glyph (a nested IconLoader at 40) and the extension under it.
const ext = instance.getEnum('ext', { "true": true, "false": false })
const glyphOn = instance.getBoolean('glyph')
// layers keep their component's name (LAW 18): the page's one IconLoader is the glyph, and `glyph` is a swap on it
const loader = instance.findInstance('IconLoader')
const swap = loader && loader.type === 'INSTANCE' ? loader.getInstanceSwap('glyph') : null
const name = (swap && typeof swap.codeConnectId === 'function' && swap.codeConnectId()) || 'music-note'
const xe = ext ? ` ext="${instance.getString('label').toLowerCase()}"` : ''
const xg = glyphOn ? ` glyph="${name}"` : ''

export default {
  example: figma.code`<FileIcon${xe}${xg} />`,
  imports: ["import { FileIcon } from \"@kolkrabbi/kol-component\""],
  id: 'FileIcon',
}
