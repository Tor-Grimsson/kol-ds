// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-42694
// source=packages/component/src/molecules/Output.jsx
// component=Output
import figma from 'figma'

// the picture in the canvas slot is what the code paints into `canvasRef`

export default {
  example: figma.code`<Output floating aspect="auto" ground="black" label={label} onClick={go} canvasRef={canvas} />`,
  imports: ["import { Output } from \"@kolkrabbi/kol-component\""],
  id: 'Output',
}
