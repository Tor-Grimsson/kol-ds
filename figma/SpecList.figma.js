// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=583-31598
// source=packages/component/src/molecules/SpecList.jsx
// component=SpecList
import figma from 'figma'

// the rows are SpecList/row (SpecListRow.figma.js), an entry each in `items`

export default {
  example: figma.code`<SpecList items={items} />`,
  imports: ["import { SpecList } from \"@kolkrabbi/kol-component\""],
  id: 'SpecList',
}
