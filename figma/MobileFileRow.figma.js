// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=618-33677
// source=packages/component/src/molecules/MobileFileRow.jsx
// component=MobileFileRow
import figma from 'figma'

const instance = figma.selectedInstance
const name = instance.getString('name')
const sub = instance.getBoolean('showSub') ? ` sub="${instance.getString('sub')}"` : ''
const starred = instance.getBoolean('starred') ? ' starred' : ''
const card = instance.getEnum('card', { "false": '', "true": ' variant="card"' })

export default {
  example: figma.code`<MobileFileRow${card} src={src} glyph={glyph} name="${name}"${sub}${starred} onClick={open} onLongPress={openMenu} />`,
  imports: ["import { MobileFileRow } from \"@kolkrabbi/kol-component\""],
  id: 'MobileFileRow',
}
