// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-29606
// source=packages/component/src/molecules/SortControls.jsx
// component=SortControls
import figma from 'figma'

// `options` is not read: a slot of SortHeaders, the `options` list in code

export default {
  example: figma.code`<SortControls options={options} sortBy={sort.by} sortDir={sort.dir} onSort={onSort} />`,
  imports: ["import { SortControls } from \"@kolkrabbi/kol-component\""],
  id: 'SortControls',
}
