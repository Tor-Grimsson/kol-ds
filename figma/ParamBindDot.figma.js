// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=488-9304
// source=packages/component/src/molecules/ParamBindDot.jsx
// component=ParamBindDot
import figma from 'figma'

const instance = figma.selectedInstance
const bound = instance.getEnum('bound', { "false": '', "true": ' bound mode="LFO"' })

export default {
  example: figma.code`<ParamBindDot label="Opacity"${bound} items={items} />`,
  imports: ["import { ParamBindDot } from \"@kolkrabbi/kol-component\""],
  id: 'ParamBindDot',
}
