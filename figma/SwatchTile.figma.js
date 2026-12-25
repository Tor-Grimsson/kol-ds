// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=480-2487
// source=packages/component/src/molecules/SwatchTile.jsx
// component=SwatchTile
import figma from 'figma'

const instance = figma.selectedInstance
const size = instance.getEnum('grid', { "false": '', "true": ' size="grid"' })
const anchor = instance.getBoolean('anchor') ? ' anchor' : ''

export default {
  example: figma.code`<SwatchTile${size} hex={hex} name={name}${anchor} />`,
  imports: ["import { SwatchTile } from \"@kolkrabbi/kol-component\""],
  id: 'SwatchTile',
}
