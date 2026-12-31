// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=744-17401
// source=packages/component/src/utilities/ChassisEditor.jsx
// component=ChassisEditor
import figma from 'figma'

export default {
  example: figma.code`<ChassisEditor topbar={topbar} left={left} right={right} toolbar={toolbar}>{canvas}</ChassisEditor>`,
  imports: ["import { ChassisEditor } from \"@kolkrabbi/kol-component\""],
  id: 'ChassisEditor',
}
