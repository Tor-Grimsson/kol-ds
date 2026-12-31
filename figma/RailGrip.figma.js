// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=736-8653
// source=packages/terminal/src/grip.jsx
// component=RailGrip
import figma from 'figma'

// `getWidth`, `onWidth`, `onSettle` and `onClose` are not read: the drag, which the master does not draw

export default {
  example: figma.code`<RailGrip getWidth={getWidth} onWidth={setWidth} onSettle={settle} onClose={close} />`,
  imports: ["import { RailGrip } from \"@kolkrabbi/kol-terminal\""],
  id: 'RailGrip',
}
