import { FunnelChart } from '@kolkrabbi/kol-dashboards'

export const stage = 'md'

export default function FunnelChartPreview() {
  return (
    <div className="w-full max-w-[900px]">
      <FunnelChart title="Home to a project" steps={[
        { label: 'Visit /', visitors: 4200 },
        { label: 'Visit /work', visitors: 1650 },
        { label: 'Visit /work/*', visitors: 720 },
      ]} />
    </div>
  )
}
