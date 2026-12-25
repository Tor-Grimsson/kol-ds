// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=618-33532
// source=packages/component/src/molecules/MobileLargeTitle.jsx
// component=MobileLargeTitle
import figma from 'figma'

const instance = figma.selectedInstance
const children = instance.getString('children')
const muted = instance.getEnum('muted', { "false": '', "true": ' muted' })

export default {
  example: figma.code`<MobileLargeTitle${muted}>${children}</MobileLargeTitle>`,
  imports: ["import { MobileLargeTitle } from \"@kolkrabbi/kol-component\""],
  id: 'MobileLargeTitle',
}
