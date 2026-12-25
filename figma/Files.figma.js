// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-67856
// source=packages/component/src/organisms/Files.jsx
// component=Files
import figma from 'figma'

const instance = figma.selectedInstance
const view = instance.getEnum('view', { "rows": '', "columns": ' view="columns"', "grid": ' view="grid"' })

export default {
  example: figma.code`<Files${view} objects={objects} onOpen={open} />`,
  imports: ["import { Files } from \"@kolkrabbi/kol-component\""],
  id: 'Files',
}
