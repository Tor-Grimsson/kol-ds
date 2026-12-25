// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=621-76154
// source=packages/shell/src/DocsSite.jsx
// component=DocsHome
import figma from 'figma'

const instance = figma.selectedInstance
const title = instance.getString('title')
const line = instance.getString('line')

export default {
  example: figma.code`<DocsHome title="${title}" line="${line}" onSearch={onSearch} sections={sections} />`,
  imports: ["import { DocsHome } from \"@kolkrabbi/kol-shell\""],
  id: 'DocsHome',
}
