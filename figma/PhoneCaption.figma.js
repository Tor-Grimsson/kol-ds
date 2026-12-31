// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-40002
// source=packages/shell/src/PhoneScreen.jsx
// component=PhoneCaption
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<PhoneCaption>${instance.getString('label')}</PhoneCaption>`,
  imports: ["import { PhoneCaption } from \"@kolkrabbi/kol-shell\""],
  id: 'PhoneCaption',
}
