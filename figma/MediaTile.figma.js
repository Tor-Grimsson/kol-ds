// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-67979
// source=packages/component/src/molecules/MediaTile.jsx
// component=MediaTile
import figma from 'figma'

const instance = figma.selectedInstance
const name = instance.getString('name')
const pick = instance.getEnum('pick', { "false": '', "true": ' variant="pick"' })
const preview = instance.getSlot('preview')
// `menu` is the button a touch screen gets; in code it opens from onContextMenu
const menu = instance.getBoolean('menu') ? ' onContextMenu={openMenu}' : ''

export default {
  example: figma.code`<MediaTile${pick} name="${name}" preview={<>${preview}</>} onClick={select}${menu} />`,
  imports: ["import { MediaTile } from \"@kolkrabbi/kol-component\""],
  id: 'MediaTile',
}
