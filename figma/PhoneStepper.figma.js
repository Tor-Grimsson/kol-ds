// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-40001
// source=packages/shell/src/PhoneScreen.jsx
// component=PhoneStepper
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<PhoneStepper label="${instance.getString('label')}" onPrev={prev} onNext={next} />`,
  imports: ["import { PhoneStepper } from \"@kolkrabbi/kol-shell\""],
  id: 'PhoneStepper',
}
