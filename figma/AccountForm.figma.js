// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=582-6464
// source=packages/shell/src/AccountForm.jsx
// component=AccountForm
import figma from 'figma'

const instance = figma.selectedInstance
const title = instance.getString('title')
const footerText = instance.getString('footerText')
const footerLink = instance.getString('footerLink')
// `error` has no prop: it is the message of a throw from onSubmit. `fields` holds one Input per field; the placeholder is the field's name.
const done = instance.getBoolean('done') ? ` done="${instance.getString('doneText')}"` : ''

export default {
  example: figma.code`<AccountForm title="${title}" fields={fields} okLabel={okLabel} footer={{ text: "${footerText}", link: "${footerLink}", onPress }} onSubmit={onSubmit}${done} />`,
  imports: ["import { AccountForm } from \"@kolkrabbi/kol-shell\""],
  id: 'AccountForm',
}
