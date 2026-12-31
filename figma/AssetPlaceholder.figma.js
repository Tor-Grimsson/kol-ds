// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=739-25558
// source=packages/component/src/utilities/AssetPlaceholder.jsx
// component=AssetPlaceholder
import figma from 'figma'

const instance = figma.selectedInstance
const note = instance.getString('note')
// `label text` is the code's `category, name` line
const name = instance.getBoolean('label') ? ` name="${instance.getString('label text')}"` : ''

export default {
  example: figma.code`<AssetPlaceholder${name} aspectRatio="16 / 9" note="${note}" />`,
  imports: ["import { AssetPlaceholder } from \"@kolkrabbi/kol-component\""],
  id: 'AssetPlaceholder',
}
