// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=621-75970
// source=packages/workshop/src/docs/DocKit.jsx
// component=DocSection
import figma from 'figma'

const instance = figma.selectedInstance
const title = instance.getString('title')
const lede = instance.getString('lede')
const children = instance.getSlot('children')

export default {
  example: figma.code`<DocSection id={id} title="${title}" lede="${lede}">${children}</DocSection>`,
  imports: ["import { DocSection } from \"@kolkrabbi/kol-workshop\""],
  id: 'DocSection',
}
