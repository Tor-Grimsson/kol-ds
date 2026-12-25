// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-66804
// source=packages/dashboards/src/charts/Heatmap.jsx
// component=Heatmap
import figma from 'figma'

const instance = figma.selectedInstance
const variant = instance.getEnum('dots', { "false": '', "true": ' variant="dots"' })

export default {
  example: figma.code`<Heatmap${variant} data={data} rows={rows} cols={cols} />`,
  imports: ["import { Heatmap } from \"@kolkrabbi/kol-dashboards\""],
  id: 'Heatmap',
}
