// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-48807
// source=packages/shell/src/PhoneTopBar.jsx
// component=PhoneTopBar
import figma from 'figma'

const instance = figma.selectedInstance
const title = instance.getString('title')
const sub = instance.getBoolean('show sub') ? ` sub="${instance.getString('sub')}"` : ''
const step = instance.getBoolean('onStep') ? ' onStep={step}' : ''
const primary = instance.getBoolean('show primary') ? ` primary={{ label: '${instance.getString('primary')}', onPress }}` : ''

export default {
  example: figma.code`<PhoneTopBar title="${title}"${sub} onName={openCatalog}${step}${primary} more={more} />`,
  imports: ["import { PhoneTopBar } from \"@kolkrabbi/kol-shell\""],
  id: 'PhoneTopBar',
}
