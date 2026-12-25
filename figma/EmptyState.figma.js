// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=625-57033
// source=packages/component/src/molecules/EmptyState.jsx
// component=EmptyState
import figma from 'figma'

const instance = figma.selectedInstance
const size = instance.getEnum('size', { "default": '', "phone": ' size="phone"', "phone-sm": ' size="phone-sm"' })
const glyph = (name, fallback) => {
  const swap = instance.getInstanceSwap(name)
  return (swap && typeof swap.codeConnectId === 'function' && swap.codeConnectId()) || fallback
}
const icon = instance.getBoolean('icon') ? ` icon="${glyph('icon glyph', 'search')}"` : ''
const eyebrow = instance.getBoolean('eyebrow') ? ` eyebrow="${instance.getString('eyebrow text')}"` : ''
const description = instance.getBoolean('description') ? ` description="${instance.getString('description text')}"` : ''
const footer = instance.getBoolean('show footer') ? figma.code` footer={<>${instance.getSlot('footer')}</>}` : ''
const actions = instance.getBoolean('show actions') ? instance.getSlot('actions') : undefined

export default {
  example: actions
    ? figma.code`<EmptyState${size}${icon}${eyebrow} title="${instance.getString('title')}"${description}${footer}>${actions}</EmptyState>`
    : figma.code`<EmptyState${size}${icon}${eyebrow} title="${instance.getString('title')}"${description}${footer} />`,
  imports: ["import { EmptyState } from \"@kolkrabbi/kol-component\""],
  id: 'EmptyState',
}
