// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-8662
// source=packages/component/src/organisms/RailKit.jsx
// component=RailHint
import figma from 'figma'

const instance = figma.selectedInstance
const text = instance.getString('children')

export default {
  example: figma.code`<RailHint>${text}</RailHint>`,
  imports: ["import { RailHint } from \"@kolkrabbi/kol-component\""],
  id: 'RailHint',
}
