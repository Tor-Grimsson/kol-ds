// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=739-25525
// source=packages/component/src/molecules/Alert.jsx
// component=Alert
import figma from 'figma'

const instance = figma.selectedInstance
const title = instance.getString('title')
const description = instance.getBoolean('showDescription') ? ` description="${instance.getString('description')}"` : ''
const icon = instance.getBoolean('icon') ? '' : ' icon={null}'
const action = instance.getBoolean('showAction') ? figma.code` action={<>${instance.getSlot('action')}</>}` : ''
const close = instance.getBoolean('onClose') ? ' onClose={close}' : ''

export default {
  example: figma.code`<Alert${icon} title="${title}"${description}${action}${close} />`,
  imports: ["import { Alert } from \"@kolkrabbi/kol-component\""],
  id: 'Alert',
}
