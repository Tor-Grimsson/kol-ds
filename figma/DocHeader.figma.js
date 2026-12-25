// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=621-75947
// source=packages/workshop/src/docs/DocKit.jsx
// component=DocHeader
import figma from 'figma'

const instance = figma.selectedInstance
const eyebrow = instance.getString('eyebrow')
const title = instance.getString('title')
const lede = instance.getString('lede')

export default {
  example: figma.code`<DocHeader eyebrow="${eyebrow}" title="${title}" lede="${lede}" />`,
  imports: ["import { DocHeader } from \"@kolkrabbi/kol-workshop\""],
  id: 'DocHeader',
}
