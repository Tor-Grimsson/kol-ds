// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=618-33503
// source=packages/component/src/atoms/MobileTitlePill.jsx
// component=MobileTitlePill
import figma from 'figma'

const instance = figma.selectedInstance
const name = instance.getString('name')
const page = instance.getString('page')

export default {
  example: figma.code`<MobileTitlePill name="${name}" page="${page}" onClick={openPages} />`,
  imports: ["import { MobileTitlePill } from \"@kolkrabbi/kol-component\""],
  id: 'MobileTitlePill',
}
