// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-22189
// source=packages/component/src/molecules/ModalHeader.jsx
// component=ModalHeader
import figma from 'figma'

const instance = figma.selectedInstance
const glyph = (name, fallback) => {
  const swap = instance.getInstanceSwap(name)
  return (swap && typeof swap.codeConnectId === 'function' && swap.codeConnectId()) || fallback
}
// window=false is the avatar or glyph row; window=true the window row (nav, title, meta, close)
const row = instance.getEnum('window', { "false": "menu", "true": "window" })
const settings = instance.getEnum('settings', { "false": "no", "true": "settings" })
const title = instance.getString('title')
const lead = instance.getBoolean('avatar') ? ' avatar="TG"' : instance.getBoolean('icon') ? ` icon="${glyph('icon glyph', 'search')}"` : ''
const actions = instance.getBoolean('actions') ? figma.code` actions={<>${instance.getSlot('actions slot')}</>}` : ''
const nav = instance.getBoolean('nav') ? ' nav={{ index, total, onPrev, onNext }}' : ''
const close = instance.getBoolean('close') ? ' onClose={close}' : ''

export default {
  example: settings === 'settings'
    ? figma.code`<ModalHeader variant="settings" title="${title}" kind="${instance.getString('kind')}"${actions}${close} />`
    : row === 'window'
    ? figma.code`<ModalHeader title="${title}" meta="${instance.getString('meta')}"${nav}${close} />`
    : figma.code`<ModalHeader${lead} title="${title}"${actions} />`,
  imports: ["import { ModalHeader } from \"@kolkrabbi/kol-component\""],
  id: 'ModalHeader',
}
