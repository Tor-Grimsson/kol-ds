// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-39997
// source=packages/shell/src/PhoneScreen.jsx
// component=PhoneTitleBar
import figma from 'figma'

const instance = figma.selectedInstance
const glyph = (name, fallback) => {
  const swap = instance.getInstanceSwap(name)
  return (swap && typeof swap.codeConnectId === 'function' && swap.codeConnectId()) || fallback
}
// the close cross is the start glyph swapped to `multiply`
const start = instance.getBoolean('start') ? ` start="${glyph('start glyph', 'arrow-left') === 'multiply' ? 'close' : 'back'}" onStart={onStart}` : ''
const end = instance.getBoolean('show end') ? ' end={end}' : ''
const more = instance.getBoolean('more') ? ' more={groups}' : ''

export default {
  example: figma.code`<PhoneTitleBar title="${instance.getString('title')}"${start}${end}${more} />`,
  imports: ["import { PhoneTitleBar } from \"@kolkrabbi/kol-shell\""],
  id: 'PhoneTitleBar',
}
