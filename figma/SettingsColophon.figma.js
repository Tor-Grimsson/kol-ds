// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=583-7218
// source=packages/shell/src/SettingsLinks.jsx
// component=SettingsColophon
import figma from 'figma'

const instance = figma.selectedInstance
const name = instance.getString('name')
const year = instance.getString('year')

export default {
  example: figma.code`<SettingsColophon name="${name}" year="${year}" />`,
  imports: ["import { SettingsColophon } from \"@kolkrabbi/kol-shell\""],
  id: 'SettingsColophon',
}
