// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=792-8430
// source=packages/component/src/utilities/CropOverlay.jsx
// component=CropOverlay
import figma from 'figma'

export default {
  example: figma.code`<CropOverlay layer={layer} toVirtual={toVirtual} updateLayer={updateLayer} beginTransaction={begin} commitTransaction={commit} onExit={exit} />`,
  imports: ["import { CropOverlay } from \"@kolkrabbi/kol-component\""],
  id: 'CropOverlay',
}
