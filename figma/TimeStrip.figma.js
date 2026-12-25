// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=374-319
// source=packages/hardware/src/panel/TimeStrip.jsx
// component=TimeStrip
import figma from 'figma'

const instance = figma.selectedInstance
const close = instance.getBoolean('onClose') ? ' onClose={close}' : ''
const gutter = instance.getEnum('gutter', { "false": '', "true": ' gutter={gutter}' })

export default {
  example: instance.getBoolean('show children')
    ? figma.code`<TimeStrip transport={clock}${close}${gutter}>${instance.getSlot('children')}</TimeStrip>`
    : figma.code`<TimeStrip transport={clock}${close}${gutter} />`,
  imports: ["import { TimeStrip } from \"@kolkrabbi/kol-hardware\""],
  id: 'TimeStrip',
}
