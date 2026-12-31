// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-39990
// source=packages/shell/src/PhoneCatalog.jsx
// component=PhoneCatalog
import figma from 'figma'

const instance = figma.selectedInstance
// `rows` is not read: a slot, the `rows` list in code
// `back` is not read: state, inside a section
const title = instance.getString('title')
const close = instance.getBoolean('onClose') ? ` onClose={close} closeLabel="${instance.getString('closeLabel')}"` : ''

export default {
  example: figma.code`<PhoneCatalog rows={rows} title="${title}" onPicked={onPicked}${close} />`,
  imports: ["import { PhoneCatalog } from \"@kolkrabbi/kol-shell\""],
  id: 'PhoneCatalog',
}
