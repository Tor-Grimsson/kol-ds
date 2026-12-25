// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=583-31593
// source=packages/component/src/molecules/SpecList.jsx
// component=SpecList
import figma from 'figma'

const instance = figma.selectedInstance
// SpecList/row is a part of SpecList: in code it is one entry in `items`; the line between rows is the list's own
const label = instance.getString('label')
const value = instance.getString('value')

export default {
  example: figma.code`<SpecList items={[{ label: '${label}', value: '${value}' }]} />`,
  imports: ["import { SpecList } from \"@kolkrabbi/kol-component\""],
  id: 'SpecListRow',
}
