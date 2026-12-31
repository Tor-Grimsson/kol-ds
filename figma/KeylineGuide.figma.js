// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=792-8537
// source=packages/component/src/atoms/IconPlate.jsx
// component=KeylineGuide
import figma from 'figma'

const instance = figma.selectedInstance
const light = instance.getEnum('light', { "true": '', "false": ' light={false}' })

export default {
  example: figma.code`<KeylineGuide${light} />`,
  imports: ["import { KeylineGuide } from \"@kolkrabbi/kol-component\""],
  id: 'KeylineGuide',
}
