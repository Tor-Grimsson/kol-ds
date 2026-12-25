// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=26-2332
// source=packages/component/src/organisms/Bezier.jsx
// component=Bezier
import figma from 'figma'

const instance = figma.selectedInstance
// `picked` is not read: state, the point pressed last
// `drawing` is not read: drawn from `value`
const closed = instance.getEnum('closed', { "false": '', "true": ' closed' })

export default {
  example: figma.code`<Bezier${closed} value={points} onChange={setPoints} />`,
  imports: ["import { Bezier } from \"@kolkrabbi/kol-component\""],
  id: 'Bezier',
}
