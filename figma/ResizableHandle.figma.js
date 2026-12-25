// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-19084
// source=packages/component/src/molecules/Resizable.jsx
// component=ResizableHandle
import figma from 'figma'

const instance = figma.selectedInstance
const grip = instance.getBoolean('withHandle') ? ' withHandle' : ''
// vertical is the group's direction, not a prop of the handle
const direction = instance.getEnum('vertical', { "false": '', "true": ' direction="vertical"' })

export default {
  example: figma.code`<ResizableGroup${direction}>
  <ResizablePanel>{first}</ResizablePanel>
  <ResizableHandle${grip} />
  <ResizablePanel>{second}</ResizablePanel>
</ResizableGroup>`,
  imports: ["import { ResizableHandle, ResizableGroup, ResizablePanel } from \"@kolkrabbi/kol-component\""],
  id: 'ResizableHandle',
}
