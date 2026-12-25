// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-63106
// source=packages/component/src/molecules/VariablePlayer.jsx
// component=VariablePlayer
import figma from 'figma'

const instance = figma.selectedInstance
const italic = instance.getEnum('italic', { "false": '', "true": ' italic' })

export default {
  example: figma.code`<VariablePlayer fontFamily="TG Rot" text="Variable"${italic} />`,
  imports: ["import { VariablePlayer } from \"@kolkrabbi/kol-component\""],
  id: 'VariablePlayer',
}
