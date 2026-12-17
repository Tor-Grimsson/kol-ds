import { ScatterPlot } from '@kolkrabbi/kol-dashboards'

export const title = 'Scatter'
export const text = 'ScatterPlot: one dot for each pair of values. Hover a dot for its numbers.'
export const height = 384

const DATA = Array.from({ length: 24 }, (_, i) => ({ id: `Print ${i + 1}`, x: 10 + ((i * 37) % 180), y: 300 + ((i * 53) % 24) * 100 }))

export default function ChartScatter() {
  return <div className="w-full"><ScatterPlot data={DATA} maxX={200} maxY={3000} xLabels={[50, 100, 150, 200]} yLabels={[0, 1000, 2000, 3000]} height={240} /></div>
}
