// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=672-25366
// source=packages/shell/src/OutputFrame.jsx
// component=OutputFrame
import figma from 'figma'

// the picture in the canvas slot is what the code paints into `canvasRef`

export default {
  example: figma.code`<OutputFrame label={label} onGo={go} canvasRef={canvas} />`,
  imports: ["import { OutputFrame } from \"@kolkrabbi/kol-shell\""],
  id: 'OutputFrame',
}
