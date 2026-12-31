// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=739-25527
// source=packages/component/src/molecules/ContextMenu.jsx
// component=ContextMenu
import figma from 'figma'

const instance = figma.selectedInstance
const items = instance.getSlot('items')

export default {
  example: figma.code`<ContextMenu menu={menu}>${items}</ContextMenu>`,
  imports: ["import { ContextMenu, useContextMenu } from \"@kolkrabbi/kol-component\""],
  id: 'ContextMenu',
}
