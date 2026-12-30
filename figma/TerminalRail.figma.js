// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=717-5142
// source=packages/terminal/src/TerminalRail.jsx
// component=TerminalRail
import figma from 'figma'

const instance = figma.selectedInstance
const variant = instance.getEnum('variant', { "side": '', "wide": ' variant="wide"', "slide-in": ' variant="slide-in"', "full": ' variant="full"' })

export default {
  example: figma.code`<TerminalRail${variant} programs={programs} />`,
  imports: ["import { TerminalRail } from \"@kolkrabbi/kol-terminal\""],
  id: 'TerminalRail',
}
