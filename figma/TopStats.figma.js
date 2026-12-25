// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-66560
// source=packages/dashboards/src/cards/TopStats.jsx
// component=TopStats
import figma from 'figma'

const instance = figma.selectedInstance
const variant = instance.getEnum('variant', { "realtime": ' variant="realtime"', "colour": ' variant="colour"', "plausible": '' })
const children = instance.getSlot('children')

export default {
  example: figma.code`<TopStats${variant} items={items} selected={selected} onSelect={setSelected}>${children}</TopStats>`,
  imports: ["import { TopStats } from \"@kolkrabbi/kol-dashboards\""],
  id: 'TopStats',
}
