// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=355-1188
// source=packages/hardware/src/indicators/LabeledJack.jsx
// component=LabeledJack
import figma from 'figma'

const instance = figma.selectedInstance
const glyph = (name, fallback) => {
  const swap = instance.getInstanceSwap(name)
  return (swap && typeof swap.codeConnectId === 'function' && swap.codeConnectId()) || fallback
}
const position = instance.getEnum('labelPosition', { "bottom": '', "top": ' labelPosition="top"', "left": ' labelPosition="left"', "right": ' labelPosition="right"' })
const label = instance.getBoolean('showLabel') ? ` label="${instance.getString('label')}"` : ''
const icon = instance.getBoolean('showIcon') ? ` icon="${glyph('icon', 'plug')}"` : ''

export default {
  example: figma.code`<LabeledJack type="in"${label}${icon}${position} />`,
  imports: ["import { LabeledJack } from \"@kolkrabbi/kol-hardware\""],
  id: 'LabeledJack',
}
