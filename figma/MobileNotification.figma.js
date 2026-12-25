// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=618-33560
// source=packages/component/src/molecules/MobileNotification.jsx
// component=MobileNotification
import figma from 'figma'

const instance = figma.selectedInstance
const who = instance.getString('who')
const when = instance.getString('when')
const what = instance.getString('what')

export default {
  example: figma.code`<MobileNotification initial={initial} who="${who}" when="${when}" what="${what}" />`,
  imports: ["import { MobileNotification } from \"@kolkrabbi/kol-component\""],
  id: 'MobileNotification',
}
