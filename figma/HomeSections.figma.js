// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=717-4977
// source=packages/shell/src/HomeSections.jsx
// component=HomeSections
import figma from 'figma'

const instance = figma.selectedInstance
const phone = instance.getEnum('phone', { "false": '', "true": ' phone' })

export default {
  example: figma.code`<HomeSections sections={sections}${phone} />`,
  imports: ["import { HomeSections } from \"@kolkrabbi/kol-shell\""],
  id: 'HomeSections',
}
