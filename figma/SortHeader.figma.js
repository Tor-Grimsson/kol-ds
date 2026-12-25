// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-30159
// source=packages/component/src/atoms/SortHeader.jsx
// component=SortHeader
import figma from 'figma'

const instance = figma.selectedInstance
const label = instance.getString('label')

export default {
  example: figma.code`<SortHeader label="${label}" active={active} dir={dir} onClick={toggleSort} />`,
  imports: ["import { SortHeader } from \"@kolkrabbi/kol-component\""],
  id: 'SortHeader',
}
