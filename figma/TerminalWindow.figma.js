// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=717-5363
// source=packages/terminal/src/TerminalWindow.jsx
// component=TerminalWindow
import figma from 'figma'

const instance = figma.selectedInstance
const size = instance.getEnum('size', { "s": ' size="s"', "m": '', "l": ' size="l"' })
// `ring`, `held` and `status` are not props: the window reads its own keyboard focus and its program

export default {
  example: figma.code`<TerminalWindow program={program}${size} />`,
  imports: ["import { TerminalWindow } from \"@kolkrabbi/kol-terminal\""],
  id: 'TerminalWindow',
}
