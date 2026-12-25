// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=624-43573
// source=packages/dashboards/src/cards/DashChartCard.jsx
// component=DashChartCard
import figma from 'figma'

const instance = figma.selectedInstance
const glyph = (name, fallback) => {
  const swap = instance.getInstanceSwap(name)
  return (swap && typeof swap.codeConnectId === 'function' && swap.codeConnectId()) || fallback
}
const title = instance.getString('title')
const subtitle = instance.getString('subtitle')
const footer = instance.getString('footer')
const icon = glyph('icon glyph', 'grid')
const children = instance.getSlot('children')
// `chart` and `metric` are the card around a chart; the rows are `items` in the code's three variants
const variant = instance.getEnum('variant', { "chart": "chart", "metric": "metric", "text": "text", "meter": "meter", "ratings": "ratings" })

export default {
  example: variant === 'chart'
    ? figma.code`<DashChartCard icon="${icon}" title="${title}" subtitle="${subtitle}" badge={badge} currentValue={value} legends={legends} footer="${footer}">${children}</DashChartCard>`
    : variant === 'metric'
      ? figma.code`<DashChartCard icon="${icon}" title="${title}" subtitle="${subtitle}" badge={badge} metricLabel={label} currentValue={value} legends={legends} footer="${footer}">${children}</DashChartCard>`
      : figma.code`<DashChartCard variant="${variant}" title="${title}" items={items} />`,
  imports: ["import { DashChartCard } from \"@kolkrabbi/kol-dashboards\""],
  id: 'DashChartCard',
}
