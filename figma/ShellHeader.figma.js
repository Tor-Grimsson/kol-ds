// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=571-4381
// source=packages/framework/src/ShellHeader.jsx
// component=ShellHeader
import figma from 'figma'

export default {
  example: figma.code`<ShellHeader brand={brand} nav={navItems} isActive={isActive} onNavigate={handleNavigate} actions={actions} onNavToggle={toggleNav} onTocToggle={toggleToc} />`,
  imports: ["import { ShellHeader } from \"@kolkrabbi/kol-framework\""],
  id: 'ShellHeader',
}
