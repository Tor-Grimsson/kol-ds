// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-25924
// source=packages/component/src/molecules/ZoomBar.jsx
// component=ZoomBar
import figma from 'figma'

const instance = figma.selectedInstance
// `value` in code is a number, 1 for 100%; the master's text is the drawn percent
const actions = instance.getBoolean('showActions') ? figma.code` actions={<>${instance.getSlot('actions')}</>}` : ''
const children = instance.getBoolean('showChildren') ? instance.getSlot('children') : undefined

export default {
  example: children
    ? figma.code`<ZoomBar value={zoom} onChange={setZoom}${actions}>${children}</ZoomBar>`
    : figma.code`<ZoomBar value={zoom} onChange={setZoom}${actions} />`,
  imports: ["import { ZoomBar } from \"@kolkrabbi/kol-component\""],
  id: 'ZoomBar',
}
