// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=739-25557
// source=packages/component/src/molecules/ContentMedia.jsx
// component=ContentMedia
import figma from 'figma'

const instance = figma.selectedInstance
// with no children the code draws an AssetPlaceholder
const children = instance.getSlot('children')

export default {
  example: figma.code`<ContentMedia ratio="16 / 9">${children}</ContentMedia>`,
  imports: ["import { ContentMedia } from \"@kolkrabbi/kol-component\""],
  id: 'ContentMedia',
}
