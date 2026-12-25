// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-63192
// source=packages/dashboards/src/cards/StatTiles.jsx
// component=StatTiles
import figma from 'figma'

const instance = figma.selectedInstance
const metric = instance.getEnum('metric', { "false": "plain", "true": "metric" })
const size = instance.getEnum('lg', { "false": "sm", "true": "lg" })

export default {
  example: metric === 'metric'
    ? figma.code`<StatTiles variant="metric" items={items} selected={selected} onSelect={setSelected} />`
    : figma.code`<StatTiles size="${size}" items={items} />`,
  imports: ["import { StatTiles } from \"@kolkrabbi/kol-dashboards\""],
  id: 'StatTiles',
}
