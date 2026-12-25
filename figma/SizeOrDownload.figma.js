// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=620-37040
// source=packages/component/src/atoms/SizeOrDownload.jsx
// component=SizeOrDownload
import figma from 'figma'

const instance = figma.selectedInstance
const children = instance.getString('children')

export default {
  example: figma.code`<SizeOrDownload href={href}>${children}</SizeOrDownload>`,
  imports: ["import { SizeOrDownload } from \"@kolkrabbi/kol-component\""],
  id: 'SizeOrDownload',
}
