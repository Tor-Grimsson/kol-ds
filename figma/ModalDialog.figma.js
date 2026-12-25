// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=625-67732
// source=packages/component/src/molecules/Modal.jsx
// component=ModalDialog
import figma from 'figma'

const instance = figma.selectedInstance
const settings = instance.getEnum('settings', { "false": "dialog", "true": "settings" })

export default {
  example: settings === 'settings'
    ? figma.code`<ModalDialog variant="settings" open={open} onClose={close} title={title} sections={sections} section={section} onSection={setSection}>{children}</ModalDialog>`
    : figma.code`<ModalDialog open={open} onClose={close} title={title} footer={footer}>{children}</ModalDialog>`,
  imports: ["import { ModalDialog } from \"@kolkrabbi/kol-component\""],
  id: 'ModalDialog',
}
