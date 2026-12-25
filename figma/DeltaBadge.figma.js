// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-63250
// source=packages/dashboards/src/cards/DeltaBadge.jsx
// component=DeltaBadge
import figma from 'figma'

const instance = figma.selectedInstance
const variant = instance.getEnum('canvas', { "false": "", "true": ' variant="canvas"' })
export default {
  example: figma.code`<DeltaBadge${variant} now={now} then={then} />`,
  imports: ["import { DeltaBadge } from \"@kolkrabbi/kol-dashboards\""],
  id: 'DeltaBadge',
}
