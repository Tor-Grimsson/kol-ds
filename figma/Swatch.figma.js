// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-30040
// source=packages/component/src/molecules/Swatch.jsx
// component=Swatch
import figma from 'figma'

const instance = figma.selectedInstance
const none = instance.getBoolean('showTransparent') ? ' showTransparent' : ''

export default {
  example: figma.code`<Swatch hex={hex}${none} selected={selected} onClick={onClick} title={hex} />`,
  imports: ["import { Swatch } from \"@kolkrabbi/kol-component\""],
  id: 'Swatch',
}
