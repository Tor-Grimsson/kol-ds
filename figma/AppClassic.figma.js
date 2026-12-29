// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-64708
// source=packages/shell/src/AppClassic.jsx
// component=AppClassic
import figma from 'figma'

export default {
  example: figma.code`<AppClassic appName={appName} items={items} currentPath={pathname} onNavigate={navigate}>{page}</AppClassic>`,
  imports: ["import { AppClassic } from \"@kolkrabbi/kol-shell\""],
  id: 'AppClassic',
}
