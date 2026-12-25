// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=583-6755
// source=packages/shell/src/SettingsShortcuts.jsx
// component=SettingsShortcuts
import figma from 'figma'

export default {
  example: figma.code`<SettingsShortcuts sections={[{ section, items: [{ id, label, combo }] }]} />`,
  imports: ["import { SettingsShortcuts } from \"@kolkrabbi/kol-shell\""],
  id: 'SettingsShortcuts',
}
