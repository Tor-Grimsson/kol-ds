// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-25921
// source=packages/component/src/organisms/Canvas.jsx
// component=CanvasEditor
import figma from 'figma'

const instance = figma.selectedInstance
const rulers = instance.getBoolean('rulers') ? '' : ' rulers={false}'
const guides = instance.getBoolean('guides') ? ' guides={guides} setGuides={setGuides}' : ''

export default {
  example: figma.code`<CanvasEditor aspect="16:9"${rulers}${guides}>{children}</CanvasEditor>`,
  imports: ["import { CanvasEditor } from \"@kolkrabbi/kol-component\""],
  id: 'CanvasEditor',
}
