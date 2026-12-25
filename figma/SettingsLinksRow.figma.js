// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=583-7169
// source=packages/shell/src/SettingsLinks.jsx
// component=SettingsLinks
import figma from 'figma'

const instance = figma.selectedInstance
// SettingsLinks/row is a part of SettingsLinks: in code it is one entry in `links`
const label = instance.getString('label')
const link = instance.getString('link')

export default {
  example: figma.code`<SettingsLinks links={[{ label: '${label}', url, text: '${link}' }]} />`,
  imports: ["import { SettingsLinks } from \"@kolkrabbi/kol-shell\""],
  id: 'SettingsLinksRow',
}
