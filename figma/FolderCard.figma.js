// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=620-71575
// source=packages/component/src/molecules/FolderCard.jsx
// component=FolderCard
import figma from 'figma'

const instance = figma.selectedInstance
const name = instance.getString('name')

export default {
  example: figma.code`<FolderCard folder={{ id, name: '${name}', modified, covers }} onOpen={open} onStar={star} />`,
  imports: ["import { FolderCard } from \"@kolkrabbi/kol-component\""],
  id: 'FolderCard',
}
