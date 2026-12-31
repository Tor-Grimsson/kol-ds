// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=789-3964
// source=packages/shell/src/MobileWork.jsx
// component=MobileWork
import figma from 'figma'

const instance = figma.selectedInstance
const tools = instance.getEnum('tools', { "false": false, "true": true })
const children = instance.getSlot('children')

export default {
  example: tools
    ? figma.code`<MobileWork title={title} sub={sub} onBack={back} more={more} tools={tools}>${children}</MobileWork>`
    : figma.code`<MobileWork title={title} sub={sub} onBack={back} onStep={step} more={more} rail={rail}>${children}</MobileWork>`,
  imports: ["import { MobileWork } from \"@kolkrabbi/kol-shell\""],
  id: 'MobileWork',
}
