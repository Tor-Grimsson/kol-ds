// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-19339
// source=packages/component/src/molecules/TabsRow.jsx
// component=TabsRow
import figma from 'figma'

const instance = figma.selectedInstance
const variant = instance.getEnum('variant', { "underline": ' variant="underline"', "chip": ' variant="chip"', "text": ' variant="text"', "track": ' variant="track"', "cell": ' variant="cell"' })

export default {
  example: figma.code`<TabsRow${variant} tabs={tabs} value={tab} onChange={setTab} />`,
  imports: ["import { TabsRow } from \"@kolkrabbi/kol-component\""],
  id: 'TabsRow',
}
