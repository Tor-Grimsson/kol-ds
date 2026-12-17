import { WorldMap } from '@kolkrabbi/kol-dashboards'

export const title = 'World map'
export const text = 'WorldMap: where they come from, each country as deep as its share. Hover a country for its number.'
export const height = 384

const ROWS = [
  { key: 'IS', label: 'Iceland', value: 1840 },
  { key: 'US', label: 'United States', value: 960 },
  { key: 'GB', label: 'United Kingdom', value: 520 },
  { key: 'DE', label: 'Germany', value: 310 },
  { key: 'JP', label: 'Japan', value: 90 },
]

export default function ChartWorldMap() {
  return <div className="flex w-full"><WorldMap rows={ROWS} /></div>
}
