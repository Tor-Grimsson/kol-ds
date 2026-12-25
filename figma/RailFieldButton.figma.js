// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=620-37008
// source=packages/component/src/atoms/RailFieldButton.jsx
// component=RailFieldButton
import figma from 'figma'

const instance = figma.selectedInstance
const label = instance.getString('label')
const pressed = instance.getEnum('pressed', { "false": '', "true": ' pressed' })
const muted = instance.getEnum('muted', { "false": '', "true": ' muted' })

export default {
  example: figma.code`<RailFieldButton icon="plus"${pressed}${muted} onClick={open}>${label}</RailFieldButton>`,
  imports: ["import { RailFieldButton } from \"@kolkrabbi/kol-component\""],
  id: 'RailFieldButton',
}
