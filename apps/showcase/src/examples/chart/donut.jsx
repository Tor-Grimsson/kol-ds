import { DonutChart } from '@kolkrabbi/kol-dashboards'

export const title = 'Donut'
export const text = 'DonutChart: parts of one whole, with its total in the middle.'

const SEGMENTS = [
  { label: 'Prints', value: 52, color: 'var(--kol-palette-blue)' },
  { label: 'Books', value: 28, color: 'var(--kol-palette-yellow)' },
  { label: 'Cards', value: 20, color: 'var(--kol-fg-48)' },
]

export default function ChartDonut() {
  return <DonutChart segments={SEGMENTS} size={160} thickness={24} centerLabel="100" showLegend />
}
