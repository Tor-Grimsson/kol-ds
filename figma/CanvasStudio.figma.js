// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-49040
// source=packages/component/src/organisms/CanvasStudio.jsx
// component=CanvasStudio
import figma from 'figma'

const instance = figma.selectedInstance
// `fps` is not read: state, the F key shows it
const content = instance.getSlot('content')

export default {
  example: figma.code`<CanvasStudio view={view} onViewChange={setView}>${content}</CanvasStudio>`,
  imports: ["import { CanvasStudio } from \"@kolkrabbi/kol-component\""],
  id: 'CanvasStudio',
}
