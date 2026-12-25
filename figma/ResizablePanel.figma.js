// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=240-12244
// source=packages/component/src/molecules/Resizable.jsx
// component=ResizablePanel
import figma from 'figma'

const instance = figma.selectedInstance
const children = instance.getSlot('children')

export default {
  example: figma.code`<ResizablePanel defaultSize={50}>${children}</ResizablePanel>`,
  imports: ["import { ResizablePanel } from \"@kolkrabbi/kol-component\""],
  id: 'ResizablePanel',
}
