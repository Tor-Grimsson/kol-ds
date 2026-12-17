import { Heatmap } from '@kolkrabbi/kol-dashboards'

export const title = 'Heat map'
export const text = 'Heatmap: a value for each pair of row and column, its color the size. Hover a cell for its number.'

const ROWS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const COLS = ['00', '03', '06', '09', '12', '15', '18', '21']
const DATA = ROWS.map((_, r) => COLS.map((_, c) => Math.max(2, Math.round(20 + 18 * Math.sin((c + 1) * 0.8) * (r < 5 ? 1.4 : 0.6) + r * 2))))

export default function ChartHeatmap() {
  return <div className="w-full"><Heatmap data={DATA} rows={ROWS} cols={COLS} cellSize={24} /></div>
}
