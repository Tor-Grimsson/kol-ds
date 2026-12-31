// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=789-3220
// source=packages/shell/src/MobileFiles.jsx
// component=MobileFiles
import figma from 'figma'

export default {
  example: figma.code`<MobileFiles title="Files" tabs={tabs} value={tab} onChange={setTab} onOpen={open} />`,
  imports: ["import { MobileFiles } from \"@kolkrabbi/kol-shell\""],
  id: 'MobileFiles',
}
