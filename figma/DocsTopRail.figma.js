// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=621-76469
// source=packages/shell/src/DocsSite.jsx
// component=DocsTopRail
import figma from 'figma'

const instance = figma.selectedInstance
const name = instance.getString('name')
// `phone` is not read: under 1024 the component draws its own phone row

export default {
  example: figma.code`<DocsTopRail markSvg={markSvg} name="${name}" sections={sections} current={current} onGo={go} onSearch={onSearch} menuOpen={menuOpen} onMenu={onMenu} back={back} />`,
  imports: ["import { DocsTopRail } from \"@kolkrabbi/kol-shell\""],
  id: 'DocsTopRail',
}
