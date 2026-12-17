import { Sparkline } from '@kolkrabbi/kol-dashboards'

export const title = 'Sparkline'
export const text = 'Sparkline: one trend in a line, no axes, sized to its row.'

const ROWS = [
  { label: 'Visitors', data: [38, 42, 51, 47, 58, 61, 55, 66, 72, 64, 78, 81, 76, 90], color: 'var(--kol-palette-green)', fill: true },
  { label: 'Bounces', data: [90, 84, 88, 79, 72, 74, 66, 60, 63, 55, 49, 52, 44, 40], color: 'var(--kol-palette-red)', fill: true },
  { label: 'Sessions', data: [50, 54, 48, 52, 49, 55, 51, 47, 53, 50, 56, 49, 52, 51], color: 'var(--kol-palette-blue)' },
]

export default function ChartSparkline() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      {ROWS.map((r) => (
        <div key={r.label} className="flex items-center gap-4">
          <span className="kol-dash-text kol-dash-text--sm w-20 shrink-0 text-fg-64">{r.label}</span>
          <div className="min-w-0 flex-1"><Sparkline data={r.data} height={32} fill={r.fill} color={r.color} /></div>
        </div>
      ))}
    </div>
  )
}
