import { FunnelChart } from '@kolkrabbi/kol-dashboards'

export const title = 'Funnel'
export const text = 'FunnelChart: how many go on from each step to the next.'
export const height = 480

const STEPS = [
  { label: 'Visited the shop', visitors: 4200 },
  { label: 'Opened a print', visitors: 1900 },
  { label: 'Paid', visitors: 310 },
]

export default function ChartFunnel() {
  return <div className="w-full"><FunnelChart title="Prints sold" steps={STEPS} /></div>
}
