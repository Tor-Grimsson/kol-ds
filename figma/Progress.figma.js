// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=738-5837
// source=packages/component/src/atoms/Progress.jsx
// component=Progress
import figma from 'figma'

const instance = figma.selectedInstance
const caption = instance.getBoolean('caption') ? ' caption' : ''

export default {
  example: figma.code`<Progress value={value}${caption} ariaLabel="Upload" />`,
  imports: ["import { Progress } from \"@kolkrabbi/kol-component\""],
  id: 'Progress',
}
