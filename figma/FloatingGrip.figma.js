// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=792-8466
// source=packages/component/src/atoms/FloatingGrip.jsx
// component=FloatingGrip
import figma from 'figma'

const instance = figma.selectedInstance
const variant = instance.getEnum('variant', { "boxed": '', "bare": ' variant="bare"', "corner": ' variant="corner"' })

export default {
  example: figma.code`<FloatingGrip onResize={resize}${variant} />`,
  imports: ["import { FloatingGrip } from \"@kolkrabbi/kol-component\""],
  id: 'FloatingGrip',
}
