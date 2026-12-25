// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-18262
// source=packages/component/src/molecules/Item.jsx
// component=Item
import figma from 'figma'

const instance = figma.selectedInstance
const glyph = (name, fallback) => {
  const swap = instance.getInstanceSwap(name)
  return (swap && typeof swap.codeConnectId === 'function' && swap.codeConnectId()) || fallback
}
const title = instance.getString('title')
const description = instance.getBoolean('description') ? ` description="${instance.getString('description text')}"` : ''
const media = instance.getBoolean('showMedia')
  ? figma.code` media={<>${instance.getSlot('media')}</>}`
  : instance.getBoolean('icon') ? ` icon="${glyph('icon glyph', 'file')}"` : ''
const actions = instance.getBoolean('showActions') ? figma.code` actions={<>${instance.getSlot('actions')}</>}` : ''
const open = instance.getEnum('open', { "false": '', "true": ' defaultOpen' })

export default {
  example: instance.getEnum('opens', { "false": false, "true": true })
    ? figma.code`<Item${media} title="${title}"${description}${actions}${open}>${instance.getSlot('children')}</Item>`
    : figma.code`<Item${media} title="${title}"${description}${actions} />`,
  imports: ["import { Item } from \"@kolkrabbi/kol-component\""],
  id: 'Item',
}
