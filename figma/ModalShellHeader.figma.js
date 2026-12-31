// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-8664
// source=packages/component/src/molecules/ModalShell.jsx
// component=ModalShell
import figma from 'figma'

// ModalShellHeader is a part of ModalShell: in code the shell draws it from `title`, `leading`, `actions` and `onClose`

const instance = figma.selectedInstance
const title = instance.getString('title')
const leading = instance.getBoolean('showLeading') ? figma.code` leading={<>${instance.getSlot('leading')}</>}` : ''
const actions = instance.getBoolean('showActions') ? figma.code` actions={<>${instance.getSlot('actions')}</>}` : ''
const close = instance.getBoolean('showClose') ? ' onClose={close}' : ''

export default {
  example: figma.code`<ModalShell title="${title}"${leading}${actions}${close}>{children}</ModalShell>`,
  imports: ["import { ModalShell } from \"@kolkrabbi/kol-component\""],
  id: 'ModalShellHeader',
}
