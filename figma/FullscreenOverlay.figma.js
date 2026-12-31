// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-20846
// source=packages/component/src/molecules/FullscreenOverlay.jsx
// component=FullscreenOverlay
import figma from 'figma'

const instance = figma.selectedInstance
const noClose = instance.getBoolean("closeButton") ? "" : " closeButton={false}"
const content = instance.getSlot('content')

export default {
  example: figma.code`<FullscreenOverlay open={open} onClose={close}${noClose}>${content}</FullscreenOverlay>`,
  imports: ["import { FullscreenOverlay } from \"@kolkrabbi/kol-component\""],
  id: 'FullscreenOverlay',
}
