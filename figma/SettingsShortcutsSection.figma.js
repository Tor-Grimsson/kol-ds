// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=583-6657
// source=packages/shell/src/SettingsShortcuts.jsx
// component=SettingsShortcuts
import figma from 'figma'

const instance = figma.selectedInstance
// SettingsShortcuts/section is a part of SettingsShortcuts: in code it is one entry in `sections`
const section = instance.getString('section')

export default {
  example: figma.code`<SettingsShortcuts sections={[{ section: '${section}', items: [{ id, label, combo }] }]} />`,
  imports: ["import { SettingsShortcuts } from \"@kolkrabbi/kol-shell\""],
  id: 'SettingsShortcutsSection',
}
