// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-64708
// source=packages/shell/src/AppShell.jsx
// component=AppShell
import figma from 'figma'

export default {
  example: figma.code`<AppShell appName={appName} items={items} currentPath={pathname} onNavigate={navigate}>{page}</AppShell>`,
  imports: ["import { AppShell } from \"@kolkrabbi/kol-shell\""],
  id: 'AppShell',
}
