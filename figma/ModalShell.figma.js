// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=614-42099
// source=packages/component/src/molecules/ModalShell.jsx
// component=ModalShell
import figma from 'figma'

const instance = figma.selectedInstance
// header, body and footer are slots; padding and gap are the caller's className
const header = instance.getBoolean('showHeader') ? figma.code` header={<>${instance.getSlot('header')}</>}` : ''
const footer = instance.getBoolean('showFooter') ? figma.code` footer={<>${instance.getSlot('footer')}</>}` : ''
const body = instance.getSlot('body')
// `title` true is the small shell with its own header: the title and the close
const title = instance.getEnum('title', { "false": "own", "true": "title" })

export default {
  example: title === 'title'
    ? figma.code`<ModalShell title={title} onClose={close}${footer}>${body}</ModalShell>`
    : figma.code`<ModalShell${header}${footer} className="gap-4 p-5">${body}</ModalShell>`,
  imports: ["import { ModalShell } from \"@kolkrabbi/kol-component\""],
  id: 'ModalShell',
}
