// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-20841
// source=packages/component/src/molecules/FileRow.jsx
// component=FileRow
import figma from 'figma'

const instance = figma.selectedInstance
const menu = instance.getBoolean('menu') ? ' onContextMenu={openMenu}' : ''

export default {
  example: figma.code`<FileRow name={name} columns={columns} onClick={select} onDoubleClick={open}${menu} />`,
  imports: ["import { FileRow } from \"@kolkrabbi/kol-component\""],
  id: 'FileRow',
}
