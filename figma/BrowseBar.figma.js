// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=621-75919
// source=packages/shell/src/BrowseControls.jsx
// component=BrowseBar
import figma from 'figma'

const instance = figma.selectedInstance
const count = instance.getString('count')
const lead = instance.getEnum('lead', { "false": undefined, "true": "lead" })
// the filters, the order and the switch are BrowseControls' data
const left = lead ? figma.code` lead={<>${instance.getSlot('lead content')}</>}` : figma.code` count="${count}"`

export default {
  example: figma.code`<BrowseBar${left} filters={filters} sort={sort} view={view} onView={setView} />`,
  imports: ["import { BrowseBar } from \"@kolkrabbi/kol-shell\""],
  id: 'BrowseBar',
}
