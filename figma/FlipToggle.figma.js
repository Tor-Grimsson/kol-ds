// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=26-2458
// source=packages/hardware/src/switches/FlipToggle.jsx
// component=FlipToggle
import figma from 'figma'

const instance = figma.selectedInstance
const three = instance.getEnum('three', { "false": false, "true": true })
const at = instance.getEnum('value', { "0": '0', "1": '1', "2": '2' })
const positions = three ? ' positions={3}' : ''
// value is state: a number with three positions, a boolean with two
const value = three ? at : 'on'
const variant = instance.getEnum('horizontal', { "false": '', "true": ' variant="horizontal"' })
const labels = instance.getBoolean('showLabels')
  ? ` labelA="${instance.getString('labelA')}"${three ? ` labelB="${instance.getString('labelB')}" labelC="${instance.getString('labelC')}"` : ` labelB="${instance.getString('labelB')}"`}`
  : ''

export default {
  example: figma.code`<FlipToggle${variant}${positions} value={${value}} onChange={setValue}${labels} />`,
  imports: ["import { FlipToggle } from \"@kolkrabbi/kol-hardware\""],
  id: 'FlipToggle',
}
