// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=739-25526
// source=packages/component/src/molecules/FolderCount.jsx
// component=FolderCount
import figma from 'figma'

const instance = figma.selectedInstance
// `scope` is not read: written from the `scope` numbers
// `count` is not read: written from `folders`, `files` and `bytes`
const scope = instance.getBoolean('showScope') ? ' scope={{ label, files: total, bytes: totalBytes }}' : ''

export default {
  example: figma.code`<FolderCount folders={folders} files={files} bytes={bytes}${scope} />`,
  imports: ["import { FolderCount } from \"@kolkrabbi/kol-component\""],
  id: 'FolderCount',
}
